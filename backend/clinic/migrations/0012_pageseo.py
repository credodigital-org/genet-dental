from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("clinic", "0011_blogpost_faqs"),
    ]

    operations = [
        migrations.CreateModel(
            name="PageSeo",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("page_key", models.SlugField(help_text="Internal key of the page (home, services, about...). Do not change.", max_length=50, unique=True)),
                ("label", models.CharField(help_text="Page name shown in the admin.", max_length=100)),
                ("meta_title", models.CharField(blank=True, default="", max_length=70)),
                ("meta_description", models.CharField(blank=True, default="", max_length=170)),
                ("order", models.PositiveIntegerField(default=0)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={
                "verbose_name": "Page SEO",
                "verbose_name_plural": "Page SEO",
                "ordering": ["order", "id"],
            },
        ),
    ]
