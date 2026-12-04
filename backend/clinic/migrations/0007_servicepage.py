from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("clinic", "0006_service_description"),
    ]

    operations = [
        migrations.CreateModel(
            name="ServicePage",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("slug", models.SlugField(help_text="Page URL: /<slug>. Lowercase letters, numbers and hyphens. Do not change after the page is live.", max_length=120, unique=True)),
                ("name", models.CharField(help_text="Short name used in links and breadcrumbs, e.g. Teeth Cleaning.", max_length=150)),
                ("is_published", models.BooleanField(default=True)),
                ("order", models.PositiveIntegerField(default=0)),
                ("meta_title", models.CharField(blank=True, default="", max_length=70)),
                ("meta_description", models.CharField(blank=True, default="", max_length=170)),
                ("h1", models.CharField(blank=True, default="", max_length=200)),
                ("intro", models.TextField(blank=True, default="")),
                ("image", models.ImageField(blank=True, null=True, upload_to="service-pages/")),
                ("image_alt", models.CharField(blank=True, default="", max_length=160)),
                ("overview_heading", models.CharField(blank=True, default="", max_length=200)),
                ("overview", models.TextField(blank=True, default="")),
                ("benefits", models.TextField(blank=True, default="")),
                ("steps", models.TextField(blank=True, default="")),
                ("faqs", models.JSONField(blank=True, default=list)),
                ("related_slugs", models.CharField(blank=True, default="", help_text="Optional. Comma-separated slugs of related pages. Leave empty to link the next pages automatically.", max_length=300)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={
                "verbose_name": "Service page",
                "verbose_name_plural": "Service pages",
                "ordering": ["order", "id"],
            },
        ),
    ]
