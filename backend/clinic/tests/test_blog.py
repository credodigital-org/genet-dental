from datetime import timedelta

from django.contrib.auth import get_user_model
from django.utils import timezone
from rest_framework.test import APITestCase

from clinic.models import BlogPost, ServicePage


class BlogApiTests(APITestCase):
    def setUp(self):
        today = timezone.localdate()
        BlogPost.objects.create(title="Live post", slug="live-post", published_on=today, content="Hello")
        BlogPost.objects.create(title="Draft", slug="draft", is_published=False)
        BlogPost.objects.create(
            title="Scheduled", slug="scheduled", published_on=today + timedelta(days=5)
        )

    def staff(self):
        user = get_user_model().objects.create_user(username="s", password="pw", is_staff=True)
        self.client.force_authenticate(user)

    def test_public_list_only_live_posts(self):
        response = self.client.get("/api/blog-posts/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual([p["slug"] for p in response.json()], ["live-post"])

    def test_public_by_slug(self):
        self.assertEqual(self.client.get("/api/blog-posts/by-slug/live-post/").status_code, 200)
        self.assertEqual(self.client.get("/api/blog-posts/by-slug/draft/").status_code, 404)
        self.assertEqual(self.client.get("/api/blog-posts/by-slug/scheduled/").status_code, 404)

    def test_writes_require_staff(self):
        response = self.client.post("/api/blog-posts/", {"title": "X", "slug": "x"}, format="json")
        self.assertIn(response.status_code, (401, 403))

    def test_staff_sees_everything_and_can_create(self):
        self.staff()
        self.assertEqual(len(self.client.get("/api/blog-posts/").json()), 3)
        response = self.client.post(
            "/api/blog-posts/",
            {"title": "New post", "slug": "New-Post", "content": "## Heading"},
            format="multipart",
        )
        self.assertEqual(response.status_code, 201, response.content)
        self.assertEqual(BlogPost.objects.get(title="New post").slug, "new-post")


class SitemapTests(APITestCase):
    def test_sitemap_lists_pages_and_live_posts_only(self):
        ServicePage.objects.create(slug="teeth-cleaning", name="Teeth Cleaning")
        ServicePage.objects.create(slug="hidden-page", name="Hidden", is_published=False)
        BlogPost.objects.create(title="Live", slug="live-post")
        BlogPost.objects.create(title="Draft", slug="draft", is_published=False)

        response = self.client.get("/api/sitemap.xml")
        self.assertEqual(response.status_code, 200)
        self.assertIn("application/xml", response["Content-Type"])
        body = response.content.decode()
        self.assertIn("/teeth-cleaning</loc>", body)
        self.assertIn("/blog/live-post</loc>", body)
        self.assertIn("/blog</loc>", body)
        self.assertNotIn("hidden-page", body)
        self.assertNotIn("/blog/draft", body)


class SampleBlogCommandTests(APITestCase):
    def test_sample_is_draft_by_default_and_can_be_published(self):
        from django.core.management import call_command

        call_command("seed_sample_blog")
        post = BlogPost.objects.get(slug="how-often-should-you-get-your-teeth-cleaned")
        self.assertFalse(post.is_published)
        self.assertEqual(self.client.get("/api/blog-posts/").json(), [])

        call_command("seed_sample_blog", "--publish")
        post.refresh_from_db()
        self.assertTrue(post.is_published)
        self.assertEqual(len(self.client.get("/api/blog-posts/").json()), 1)
        self.assertEqual(BlogPost.objects.count(), 1)
