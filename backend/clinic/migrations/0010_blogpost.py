import django.utils.timezone
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("clinic", "0009_link_services_to_pages"),
    ]

    operations = [
        migrations.CreateModel(
            name="BlogPost",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("title", models.CharField(max_length=200)),
                ("slug", models.SlugField(help_text="Article URL: /blog/<slug>. Lowercase letters, numbers and hyphens. Do not change after the post is live.", max_length=160, unique=True)),
                ("is_published", models.BooleanField(default=True)),
                ("published_on", models.DateField(default=django.utils.timezone.localdate, help_text="Posts dated in the future stay hidden until that day.")),
                ("category", models.CharField(blank=True, default="", max_length=80)),
                ("author", models.CharField(blank=True, default="Genet Dental Team", max_length=120)),
                ("excerpt", models.TextField(blank=True, default="", help_text="Short summary shown on the blog list (about 160 characters).")),
                ("cover_image", models.ImageField(blank=True, null=True, upload_to="blog/")),
                ("cover_alt", models.CharField(blank=True, default="", max_length=160)),
                ("content", models.TextField(blank=True, default="")),
                ("meta_title", models.CharField(blank=True, default="", max_length=70)),
                ("meta_description", models.CharField(blank=True, default="", max_length=170)),
                ("related_service_slug", models.SlugField(blank=True, default="", help_text="Optional. Slug of a service page to promote at the end of the post.", max_length=120)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={
                "verbose_name": "Blog post",
                "verbose_name_plural": "Blog posts",
                "ordering": ["-published_on", "-id"],
            },
        ),
    ]
