from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("clinic", "0007_servicepage"),
    ]

    operations = [
        migrations.AddField(
            model_name="service",
            name="page_slug",
            field=models.SlugField(
                blank=True,
                default="",
                help_text="Optional. Slug of the dedicated service page this card links to (e.g. dental-implants). Leave empty for no 'View details' button.",
                max_length=120,
            ),
        ),
    ]
