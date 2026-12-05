from django.contrib.auth import get_user_model
from django.core.management import call_command
from rest_framework.test import APITestCase

from clinic.models import ServicePage


class ServicePageApiTests(APITestCase):
    def setUp(self):
        ServicePage.objects.create(slug="teeth-cleaning", name="Teeth Cleaning", h1="Teeth Cleaning in Abu Dhabi")
        ServicePage.objects.create(slug="hidden-page", name="Hidden", is_published=False)

    def staff_client(self):
        user = get_user_model().objects.create_user(username="staff", password="pw", is_staff=True)
        self.client.force_authenticate(user)

    def test_public_list_only_shows_published_pages(self):
        response = self.client.get("/api/service-pages/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual([p["slug"] for p in response.json()], ["teeth-cleaning"])

    def test_public_can_fetch_page_by_slug(self):
        response = self.client.get("/api/service-pages/by-slug/teeth-cleaning/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["h1"], "Teeth Cleaning in Abu Dhabi")

    def test_unpublished_page_is_404_for_public(self):
        response = self.client.get("/api/service-pages/by-slug/hidden-page/")
        self.assertEqual(response.status_code, 404)

    def test_writes_require_staff(self):
        response = self.client.post("/api/service-pages/", {"slug": "x", "name": "X"})
        self.assertIn(response.status_code, (401, 403))

    def test_staff_can_edit_page_and_faqs(self):
        self.staff_client()
        page = ServicePage.objects.get(slug="teeth-cleaning")
        response = self.client.patch(
            f"/api/service-pages/{page.id}/",
            {"meta_title": "New title", "faqs": '[{"q": "Q1?", "a": "A1"}]'},
            format="multipart",
        )
        self.assertEqual(response.status_code, 200, response.content)
        page.refresh_from_db()
        self.assertEqual(page.meta_title, "New title")
        self.assertEqual(page.faqs, [{"q": "Q1?", "a": "A1"}])

    def test_faq_needs_question_and_answer(self):
        self.staff_client()
        page = ServicePage.objects.get(slug="teeth-cleaning")
        response = self.client.patch(
            f"/api/service-pages/{page.id}/",
            {"faqs": [{"q": "Only a question", "a": ""}]},
            format="json",
        )
        self.assertEqual(response.status_code, 400)

    def test_reserved_slug_rejected(self):
        self.staff_client()
        response = self.client.post(
            "/api/service-pages/", {"slug": "about", "name": "About"}, format="json"
        )
        self.assertEqual(response.status_code, 400)

    def test_seed_command_creates_pages_and_keeps_edits(self):
        ServicePage.objects.all().delete()
        call_command("seed_service_pages")
        self.assertEqual(ServicePage.objects.count(), 13)
        ServicePage.objects.filter(slug="invisalign").update(meta_title="Edited by SEO")
        call_command("seed_service_pages")
        self.assertEqual(ServicePage.objects.get(slug="invisalign").meta_title, "Edited by SEO")


class ServiceCardLinkTests(APITestCase):
    def test_service_api_exposes_page_slug(self):
        from clinic.models import Service

        Service.objects.create(name="Dental Implants", page_slug="dental-implants")
        response = self.client.get("/api/services/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()[0]["page_slug"], "dental-implants")
