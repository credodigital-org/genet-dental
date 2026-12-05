from django.db import migrations

# Existing service cards -> their dedicated page (matched by card name).
NAME_TO_PAGE = {
    "teeth cleaning": "teeth-cleaning",
    "dental implants": "dental-implants",
    "surgeries": "dental-surgery",
    "root canals": "root-canal-treatment",
    "dental fillings": "dental-fillings",
    "dental veneers": "dental-veneers",
    "invisalign": "invisalign",
    "dental crowns": "dental-crowns",
    "braces": "dental-braces",
    "dentures": "dentures",
    "extractions": "tooth-extraction",
}


def link_services(apps, schema_editor):
    Service = apps.get_model("clinic", "Service")
    for service in Service.objects.filter(page_slug=""):
        slug = NAME_TO_PAGE.get(service.name.strip().lower())
        if slug:
            service.page_slug = slug
            service.save(update_fields=["page_slug"])


class Migration(migrations.Migration):

    dependencies = [
        ("clinic", "0008_service_page_slug"),
    ]

    operations = [
        migrations.RunPython(link_services, migrations.RunPython.noop),
    ]
