/* =========================================================
   HOMEPAGE SCHEMA (JSON-LD)
   ---------------------------------------------------------
   Supplied by the SEO team. Used on the HOME PAGE ONLY
   (see HomePage.jsx). Do not add it to service, doctor or
   contact pages. Before changing business details, confirm
   them with the clinic: phone, email, address, hours,
   doctor names and titles must match what the site shows.
========================================================= */

export const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dentist",
      "@id": "https://www.genetdental.ae/#dentist",
      "name": "Genet Dental Specialized Center",
      "alternateName": "Genet Dental Center",
      "url": "https://www.genetdental.ae/",
      "description": "Genet Dental Specialized Center provides personalized, high-quality dental care in Abu Dhabi, UAE.",
      "telephone": "+97126669945",
      "email": "info@genetdental.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Junaibi Tower, 2nd Floor, Muroor Road",
        "addressLocality": "Abu Dhabi",
        "addressCountry": "AE"
      },
      "areaServed": {
        "@type": "City",
        "name": "Abu Dhabi"
      },
      "medicalSpecialty": "Dentistry",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "09:30",
          "closes": "20:30"
        }
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+97126669945",
          "contactType": "customer service"
        },
        {
          "@type": "ContactPoint",
          "telephone": "+971503469945",
          "contactType": "WhatsApp"
        }
      ],
      "knowsAbout": [
        "Dental check-ups",
        "Teeth cleaning",
        "Root canal treatment",
        "Dental implants",
        "Braces",
        "Dental surgery"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Dental Treatments",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Dental Check-up"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Teeth Cleaning"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Root Canal Treatment"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Dental Implants"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Braces and Orthodontics"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Dental Surgery"
            }
          }
        ]
      },
      "employee": [
        {
          "@type": "Person",
          "name": "Dr. Shajee Mohammed",
          "jobTitle": "GP Dentist – BDS, MDS"
        },
        {
          "@type": "Person",
          "name": "Dr. Yadnit Siddharth Bhosale",
          "jobTitle": "Specialist Prosthodontics"
        },
        {
          "@type": "Person",
          "name": "Dr. Kumar Sujeet Upendra Singh",
          "jobTitle": "Specialist Orthodontics"
        },
        {
          "@type": "Person",
          "name": "Dr. Mathew",
          "jobTitle": "Specialist Orthodontics – MDS"
        },
        {
          "@type": "Person",
          "name": "Dr. Anitab Alex",
          "jobTitle": "GP Dentist – BDS, MDS"
        },
        {
          "@type": "Person",
          "name": "Dr. Lorrain",
          "jobTitle": "General Dentist – BDS"
        },
        {
          "@type": "Person",
          "name": "Dr. Alaa",
          "jobTitle": "General Dentist"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.genetdental.ae/#website",
      "url": "https://www.genetdental.ae/",
      "name": "Genet Dental Specialized Center",
      "publisher": {
        "@id": "https://www.genetdental.ae/#dentist"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.genetdental.ae/#webpage",
      "url": "https://www.genetdental.ae/",
      "name": "Genet Dental Specialized Center – Abu Dhabi",
      "isPartOf": {
        "@id": "https://www.genetdental.ae/#website"
      },
      "about": {
        "@id": "https://www.genetdental.ae/#dentist"
      },
      "mainEntity": {
        "@id": "https://www.genetdental.ae/#dentist"
      }
    }
  ]
};
