from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("clinic", "0010_blogpost"),
    ]

    operations = [
        migrations.AddField(
            model_name="blogpost",
            name="faqs",
            field=models.JSONField(blank=True, default=list),
        ),
    ]
