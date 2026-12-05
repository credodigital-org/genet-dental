import json
from pathlib import Path

from django.core.management.base import BaseCommand

from clinic.models import ServicePage

SEED_FILE = Path(__file__).resolve().parent / "service_pages_seed.json"


class Command(BaseCommand):
    help = (
        "Creates the 13 dedicated service pages with draft placeholder copy so the "
        "SEO team can edit them in the content admin. Existing pages are left "
        "untouched unless --force is given."
    )

    def add_arguments(self, parser):
        parser.add_argument(
            "--force",
            action="store_true",
            help="Overwrite text of pages that already exist (images are kept).",
        )

    def handle(self, *args, **options):
        pages = json.loads(SEED_FILE.read_text(encoding="utf-8"))
        created = updated = skipped = 0

        for data in pages:
            slug = data["slug"]
            existing = ServicePage.objects.filter(slug=slug).first()

            if existing is None:
                ServicePage.objects.create(**data)
                created += 1
            elif options["force"]:
                for field, value in data.items():
                    setattr(existing, field, value)
                existing.save()
                updated += 1
            else:
                skipped += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Service pages: {created} created, {updated} updated, {skipped} left as is."
            )
        )
