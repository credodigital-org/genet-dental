from django.core.management.base import BaseCommand
from django.utils import timezone

from clinic.models import BlogPost

SLUG = "how-often-should-you-get-your-teeth-cleaned"

CONTENT = """Brushing and flossing at home are the foundation of a healthy mouth, but they cannot remove everything. Hardened plaque, known as tartar, can only be taken off by a dental professional. That is why regular cleanings matter, even if your teeth feel fine.

## How often should you get a cleaning?

Many dentists suggest a professional cleaning **every six months**. That is a useful starting point, but it is not right for everyone. Your dentist may recommend visiting more often if you:

- have gum disease or bleeding gums
- build up tartar quickly
- wear braces or other dental appliances
- smoke or have a dry mouth
- have a history of cavities

If your teeth and gums are very healthy, your dentist may be happy with a longer gap. The best way to know is to ask at your next checkup.

## What happens during a cleaning?

A typical visit follows a few simple steps:

1. **Examination.** The dentist checks your teeth and gums for early signs of problems.
2. **Scaling.** Plaque and tartar are removed from the teeth and along the gum line.
3. **Polishing.** The tooth surfaces are smoothed, which also lifts surface stains.
4. **Advice.** You get tips on brushing, flossing and when to come back.

You can read more about the process on our [teeth cleaning page](/teeth-cleaning).

## Looking after your teeth between visits

Professional care works best alongside good habits at home:

- Brush twice a day with fluoride toothpaste.
- Clean between your teeth once a day with floss or interdental brushes.
- Limit sugary snacks and drinks, especially between meals.
- Replace your toothbrush every three months, or sooner if the bristles are worn.

### When should you not wait for your next appointment?

Book a visit sooner if you notice ongoing tooth pain, swelling, bleeding gums, or a tooth that is sensitive to hot and cold. Small problems are usually simpler to treat when they are found early. If you already have a cavity, our [dental fillings](/dental-fillings) page explains how it is repaired, and our [tooth pain treatment](/tooth-pain-treatment) page explains what to do if you are in discomfort.

## Book your cleaning

At Genet Dental Specialized Center in Muroor, Abu Dhabi, our team can examine your teeth and recommend a cleaning schedule that suits you. Contact us by phone or WhatsApp to arrange an appointment."""


class Command(BaseCommand):
    help = (
        "Creates one SAMPLE blog post so you can see the blog working. "
        "It is created as an unpublished draft unless --publish is given. "
        "Existing posts are left as they are unless --force is given."
    )

    def add_arguments(self, parser):
        parser.add_argument("--publish", action="store_true", help="Make the sample post visible on the site.")
        parser.add_argument("--force", action="store_true", help="Overwrite the sample post if it already exists.")

    def handle(self, *args, **options):
        data = {
            "title": "How Often Should You Get Your Teeth Cleaned?",
            "category": "Dental Care",
            "author": "Genet Dental Team",
            "excerpt": (
                "Most people benefit from a professional cleaning every six months, "
                "but your ideal schedule depends on your gum health. Here is what to know."
            ),
            "cover_alt": "",
            "content": CONTENT,
            "meta_title": "How Often Should You Get Your Teeth Cleaned? | Genet Dental",
            "meta_description": (
                "Learn how often to get a professional teeth cleaning, what happens "
                "during a visit and how to look after your teeth between appointments."
            ),
            "related_service_slug": "teeth-cleaning",
            "is_published": bool(options["publish"]),
            "published_on": timezone.localdate(),
        }

        post = BlogPost.objects.filter(slug=SLUG).first()
        if post is None:
            BlogPost.objects.create(slug=SLUG, **data)
            state = "published" if data["is_published"] else "saved as a draft (not visible on the site)"
            self.stdout.write(self.style.SUCCESS(f"Sample blog post created and {state}."))
        elif options["force"]:
            for field, value in data.items():
                setattr(post, field, value)
            post.save()
            self.stdout.write(self.style.SUCCESS("Sample blog post overwritten."))
        else:
            if options["publish"] and not post.is_published:
                post.is_published = True
                post.save(update_fields=["is_published", "updated_at"])
                self.stdout.write(self.style.SUCCESS("Existing sample blog post is now published."))
            else:
                self.stdout.write("Sample blog post already exists. Nothing changed (use --force to overwrite).")
