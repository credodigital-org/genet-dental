from django.db import migrations

# One empty row per fixed page, so the SEO team sees them in the admin.
# Blank fields keep the website's built-in default until they are filled in.
PAGES = [
    ("home", "Home page"),
    ("services", "Our Services"),
    ("facilities", "Our Facilities"),
    ("doctors", "Our Doctors"),
    ("about", "About Us"),
    ("contact", "Contact"),
    ("blog", "Blog (list page)"),
]


def seed(apps, schema_editor):
    PageSeo = apps.get_model("clinic", "PageSeo")
    for order, (key, label) in enumerate(PAGES, start=1):
        PageSeo.objects.get_or_create(page_key=key, defaults={"label": label, "order": order})


class Migration(migrations.Migration):

    dependencies = [
        ("clinic", "0012_pageseo"),
    ]

    operations = [
        migrations.RunPython(seed, migrations.RunPython.noop),
    ]
