from rest_framework import serializers

from .models import (
    AboutContent,
    AppointmentRequest,
    BlogPost,
    ClinicInfo,
    ContactMessage,
    CoreValue,
    Doctor,
    Facility,
    GalleryImage,
    PageSeo,
    Service,
    ServiceIcon,
    ServicePage,
    Testimonial,
    Treatment,
)


class ClinicInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClinicInfo
        fields = "__all__"


class ServiceIconSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceIcon
        fields = ["id", "name", "icon", "order"]



# class TreatmentSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Treatment
#         fields = ["id", "name", "slug", "description", "photo", "order"]


class TreatmentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Treatment
        fields = ["id", "name", "slug", "description", "image", "order"]
# class ServiceSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Service
#         fields = ["id", "name", "slug", "description", "icon", "photo", "order"]

# class ServiceSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Service
#         fields = ["id", "name", "image", "order"]

class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = [
            "id",
            "name",
            "description",
            "image",
            "icon",
            "order",
            "page_slug",
        ]


class FacilitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Facility
        fields = ["id", "name", "description", "photo", "order"]


class DoctorSerializer(serializers.ModelSerializer):
    specialties_list = serializers.SerializerMethodField()

    class Meta:
        model = Doctor
        fields = [
            "id", "name", "specialty", "photo", "order", "is_active",
            "category", "qualification", "bio", "specialties", "specialties_list",
        ]

    def get_specialties_list(self, obj):
        return obj.specialties_list()


class CoreValueSerializer(serializers.ModelSerializer):
    class Meta:
        model = CoreValue
        fields = ["id", "title", "description", "icon_name", "order"]


class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = ["id", "caption", "photo", "order"]


class AboutContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutContent
        fields = "__all__"


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ["id", "patient_name", "role_label", "quote", "rating", "order"]


class AppointmentRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = AppointmentRequest
        fields = [
            "id", "full_name", "phone", "email", "service_needed",
            "preferred_date", "notes", "created_at", "is_handled",
        ]
        read_only_fields = ["id", "created_at"]


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "full_name", "email", "subject", "phone", "comments", "created_at", "is_handled"]
        read_only_fields = ["id", "created_at"]


# URLs that already belong to the site or the API; a service page cannot use them.
RESERVED_SERVICE_SLUGS = {
    "admin", "api", "services", "about", "contact", "doctors", "facilities",
    "media", "static", "sitemap", "robots", "login", "blog",
}


def clean_faqs(value):
    """Validates a list of {q, a} FAQ items and drops fully empty rows."""
    if not isinstance(value, list):
        raise serializers.ValidationError("FAQs must be a list of questions and answers.")
    cleaned = []
    for item in value:
        if not isinstance(item, dict):
            raise serializers.ValidationError("Each FAQ needs a question and an answer.")
        q = str(item.get("q", "")).strip()
        a = str(item.get("a", "")).strip()
        if q and a:
            cleaned.append({"q": q, "a": a})
        elif q or a:
            raise serializers.ValidationError("Each FAQ needs both a question and an answer.")
    return cleaned


class ServicePageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServicePage
        fields = [
            "id", "slug", "name", "is_published", "order",
            "meta_title", "meta_description",
            "h1", "intro", "image", "image_alt",
            "overview_heading", "overview", "benefits", "steps",
            "faqs", "related_slugs", "updated_at",
        ]
        read_only_fields = ["id", "updated_at"]

    def validate_slug(self, value):
        value = value.strip().lower()
        if value in RESERVED_SERVICE_SLUGS:
            raise serializers.ValidationError(
                "This URL is already used by the website. Choose a different slug."
            )
        return value

    def validate_faqs(self, value):
        return clean_faqs(value)


class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = [
            "id", "title", "slug", "is_published", "published_on",
            "category", "author", "excerpt",
            "cover_image", "cover_alt", "content",
            "faqs", "meta_title", "meta_description", "related_service_slug",
            "updated_at",
        ]
        read_only_fields = ["id", "updated_at"]

    def validate_slug(self, value):
        return value.strip().lower()

    def validate_faqs(self, value):
        return clean_faqs(value)


class PageSeoSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageSeo
        fields = ["id", "page_key", "label", "meta_title", "meta_description", "order", "updated_at"]
        read_only_fields = ["id", "updated_at"]

