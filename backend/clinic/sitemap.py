import os
from xml.sax.saxutils import escape

from django.http import HttpResponse
from django.utils import timezone

from .models import BlogPost, ServicePage

# Fixed pages of the public site.
STATIC_PATHS = ["/", "/services", "/facilities", "/doctors", "/about", "/contact", "/blog"]


def _site_url():
    return os.environ.get("SITE_URL", "https://www.genetdental.ae").rstrip("/")


def sitemap_xml(request):
    """Live XML sitemap: fixed pages + published service pages + published blog posts."""
    base = _site_url()
    entries = [(path, None) for path in STATIC_PATHS]

    for page in ServicePage.objects.filter(is_published=True):
        entries.append((f"/{page.slug}", page.updated_at.date().isoformat()))

    posts = BlogPost.objects.filter(is_published=True, published_on__lte=timezone.localdate())
    for post in posts:
        entries.append((f"/blog/{post.slug}", post.updated_at.date().isoformat()))

    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for path, lastmod in entries:
        loc = base if path == "/" else f"{base}{path}"
        lines.append("  <url>")
        lines.append(f"    <loc>{escape(loc)}</loc>")
        if lastmod:
            lines.append(f"    <lastmod>{lastmod}</lastmod>")
        lines.append("  </url>")
    lines.append("</urlset>")

    return HttpResponse("\n".join(lines) + "\n", content_type="application/xml")
