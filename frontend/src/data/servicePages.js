/* =========================================================
   SERVICE PAGE CONTENT
   ---------------------------------------------------------
   One entry per dedicated service page. The route is
   `/${slug}` (slugs match the URLs in the SEO keyword plan).

   ALL TEXT BELOW IS DRAFT PLACEHOLDER COPY. Replace the
   title, description, intro, sections and FAQs with the
   final content supplied by the SEO team before launch.
   Do not add prices or medical claims unless the clinic
   has approved them.
========================================================= */

export const SERVICE_PAGES = [
  {
    slug: "teeth-cleaning",
    name: "Teeth Cleaning",
    metaTitle: "Teeth Cleaning in Abu Dhabi | Genet Dental, Muroor",
    metaDescription:
      "Professional teeth cleaning and scaling at Genet Dental Specialized Center, Muroor, Abu Dhabi. Book your appointment today.",
    h1: "Teeth Cleaning in Abu Dhabi",
    intro:
      "Regular professional cleaning removes plaque and tartar that brushing at home cannot, helping keep your teeth and gums healthy.",
    overviewHeading: "Professional teeth cleaning and scaling",
    overview: [
      "A professional cleaning removes plaque and hardened tartar from your teeth and along the gum line. It is a core part of preventive dental care.",
      "At Genet Dental in Muroor, your dentist will check your teeth and gums first, then recommend how often you should return for cleaning.",
    ],
    benefits: [
      "Removes plaque and tartar buildup",
      "Helps prevent gum disease and bad breath",
      "Lifts surface stains for a fresher look",
      "Lets your dentist spot problems early",
    ],
    steps: [
      "Examination of your teeth and gums",
      "Scaling to remove plaque and tartar",
      "Polishing to smooth the tooth surface",
      "Advice on home care and your next visit",
    ],
    faqs: [
      {
        q: "How often should I get my teeth cleaned?",
        a: "Many patients visit every six months, but your dentist may suggest a different schedule based on your gum health.",
      },
      {
        q: "Is teeth cleaning the same as scaling?",
        a: "Scaling is the part of a cleaning that removes tartar from the teeth and gum line. Your dentist will explain what your visit includes.",
      },
      {
        q: "Will it affect my teeth?",
        a: "A professional cleaning removes buildup and does not wear down healthy enamel. Some people notice mild sensitivity afterwards. Tell your dentist if you do.",
      },
    ],
    related: ["teeth-whitening", "dental-fillings", "tooth-pain-treatment"],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    metaTitle: "Dental Implants in Abu Dhabi | Genet Dental, Muroor",
    metaDescription:
      "Replace missing teeth with dental implants at Genet Dental Specialized Center in Muroor, Abu Dhabi. Book a consultation.",
    h1: "Dental Implants in Abu Dhabi",
    intro:
      "Dental implants replace missing teeth with a fixed, natural-looking solution that is planned around your mouth and your goals.",
    overviewHeading: "Replacing missing teeth with implants",
    overview: [
      "A dental implant is a small post placed in the jawbone that supports a crown, bridge or denture. It replaces the tooth root as well as the visible tooth.",
      "Whether implants suit you depends on your oral health and jawbone. Your dentist will assess this at a consultation and explain the options.",
    ],
    benefits: [
      "Looks and functions like a natural tooth",
      "Supports a single tooth, several teeth or a full arch",
      "Helps you chew and speak comfortably",
      "Designed as a long-term tooth replacement",
    ],
    steps: [
      "Consultation, examination and imaging",
      "Treatment plan and cost estimate explained",
      "Implant placement by the dentist",
      "Healing, then fitting of the final crown or bridge",
    ],
    faqs: [
      {
        q: "Am I suitable for a dental implant?",
        a: "It depends on your gum health, jawbone and general health. The dentist will assess this during your consultation.",
      },
      {
        q: "How long does the treatment take?",
        a: "Timing varies from patient to patient because healing is part of the process. Your dentist will give you a timeline for your case.",
      },
      {
        q: "How much do dental implants cost in Abu Dhabi?",
        a: "The cost depends on how many teeth are being replaced and what preparation is needed. Book a consultation to receive an estimate for your treatment.",
      },
    ],
    related: ["dental-crowns", "dentures", "dental-surgery"],
  },
  {
    slug: "dental-surgery",
    name: "Dental Surgery",
    metaTitle: "Oral & Dental Surgery in Abu Dhabi | Genet Dental",
    metaDescription:
      "Oral and dental surgery by specialists at Genet Dental Specialized Center, Muroor, Abu Dhabi. Book a consultation.",
    h1: "Dental & Oral Surgery in Abu Dhabi",
    intro:
      "When a problem needs more than routine care, our specialists can assess your case and explain your surgical options clearly.",
    overviewHeading: "Oral and maxillofacial surgery",
    overview: [
      "Dental and oral surgery covers procedures in the mouth, teeth and jaw, such as complex extractions and implant placement.",
      "Your surgeon will explain the procedure, what to expect and how to care for yourself afterwards before any treatment begins.",
    ],
    benefits: [
      "Specialist assessment of your condition",
      "Clear explanation of options before treatment",
      "Care planned around your comfort and health",
      "Follow-up support after your procedure",
    ],
    steps: [
      "Consultation and examination, with imaging if needed",
      "Discussion of your options and treatment plan",
      "The procedure, carried out by the surgeon",
      "Aftercare instructions and follow-up",
    ],
    faqs: [
      {
        q: "When might I need oral surgery?",
        a: "Common reasons include impacted wisdom teeth, complicated extractions and preparing the jaw for implants. Your dentist can advise on your situation.",
      },
      {
        q: "Will I need to stay in hospital?",
        a: "Many dental procedures are done in the clinic. Your surgeon will tell you what your treatment involves.",
      },
      {
        q: "How should I prepare for surgery?",
        a: "You will be given instructions on eating, medication and aftercare when your procedure is planned.",
      },
    ],
    related: ["tooth-extraction", "dental-implants", "tooth-pain-treatment"],
  },
  {
    slug: "root-canal-treatment",
    name: "Root Canal Treatment",
    metaTitle: "Root Canal Treatment in Abu Dhabi | Genet Dental",
    metaDescription:
      "Root canal treatment to save an infected or damaged tooth at Genet Dental, Muroor, Abu Dhabi. Book your visit today.",
    h1: "Root Canal Treatment in Abu Dhabi",
    intro:
      "Root canal treatment aims to save a tooth that is badly decayed or infected, and to relieve the pain it causes.",
    overviewHeading: "Saving a damaged or infected tooth",
    overview: [
      "Inside each tooth is soft tissue called the pulp. If it becomes infected or inflamed, a root canal removes it, cleans the inside of the tooth and seals it.",
      "After treatment, the tooth is usually restored with a filling or crown so it can work normally again.",
    ],
    benefits: [
      "Relieves pain caused by infection",
      "Allows you to keep your natural tooth",
      "Helps prevent the infection from spreading",
      "Followed by a filling or crown to restore the tooth",
    ],
    steps: [
      "Examination and X-ray of the tooth",
      "Local anaesthetic to numb the area",
      "Cleaning and shaping of the root canals",
      "Sealing the tooth and planning the final restoration",
    ],
    faqs: [
      {
        q: "Is a root canal painful?",
        a: "The area is numbed before treatment. You may feel some tenderness afterwards, and your dentist will advise on managing it.",
      },
      {
        q: "How do I know if I need a root canal?",
        a: "Ongoing tooth pain, sensitivity to heat or cold, swelling or a darkened tooth can be signs. Only a dentist can confirm after an examination.",
      },
      {
        q: "How many visits does it take?",
        a: "This depends on the tooth and the condition. Your dentist will tell you what to expect.",
      },
    ],
    related: ["dental-crowns", "tooth-pain-treatment", "tooth-extraction"],
  },
  {
    slug: "dental-fillings",
    name: "Dental Fillings",
    metaTitle: "Dental Fillings in Abu Dhabi | Genet Dental, Muroor",
    metaDescription:
      "Tooth-coloured dental fillings to repair cavities at Genet Dental Specialized Center, Muroor, Abu Dhabi. Book now.",
    h1: "Dental Fillings in Abu Dhabi",
    intro:
      "Fillings repair teeth damaged by decay, restoring their shape and function so you can bite and chew comfortably.",
    overviewHeading: "Repairing cavities and damaged teeth",
    overview: [
      "A filling replaces the part of a tooth lost to decay or minor damage. Early treatment helps prevent the problem from becoming larger.",
      "Your dentist will talk you through the filling materials available and recommend what suits the tooth being treated.",
    ],
    benefits: [
      "Stops decay from spreading",
      "Restores the shape and strength of the tooth",
      "Can be matched to the colour of your teeth",
      "Usually completed in a single visit",
    ],
    steps: [
      "Examination and X-ray if needed",
      "Numbing the area",
      "Removing the decayed part of the tooth",
      "Placing and shaping the filling, then checking your bite",
    ],
    faqs: [
      {
        q: "How do I know if I have a cavity?",
        a: "Some cavities cause no symptoms at first. Regular checkups help find them early. Pain or sensitivity should be checked promptly.",
      },
      {
        q: "What are fillings made of?",
        a: "Several materials are used, including tooth-coloured composite. Your dentist will advise which is suitable for your tooth.",
      },
      {
        q: "How long does a filling last?",
        a: "This varies with the material, the size of the filling and how well you look after your teeth. Regular checkups let your dentist monitor it.",
      },
    ],
    related: ["teeth-cleaning", "dental-crowns", "root-canal-treatment"],
  },
  {
    slug: "dental-veneers",
    name: "Dental Veneers",
    metaTitle: "Dental Veneers in Abu Dhabi | Genet Dental, Muroor",
    metaDescription:
      "Porcelain dental veneers to improve the look of your smile at Genet Dental, Muroor, Abu Dhabi. Book a consultation.",
    h1: "Dental Veneers in Abu Dhabi",
    intro:
      "Veneers are thin shells fitted over the front of your teeth to change their shape, colour or alignment and improve your smile.",
    overviewHeading: "Veneers for a more even, natural smile",
    overview: [
      "Veneers can be used for teeth that are chipped, stained, uneven or gapped. They are made to blend with your natural teeth.",
      "A consultation will show whether veneers are right for you or whether another treatment, such as whitening or aligners, is a better fit.",
    ],
    benefits: [
      "Improves the colour, shape and size of teeth",
      "Can close small gaps and cover chips",
      "Designed to look natural",
      "Resistant to many everyday stains",
    ],
    steps: [
      "Consultation to discuss the look you want",
      "Preparing the teeth and taking impressions",
      "Making your veneers",
      "Fitting, adjusting and bonding them in place",
    ],
    faqs: [
      {
        q: "Are veneers permanent?",
        a: "Preparing the tooth for a veneer is not reversible. Your dentist will explain this fully before you decide.",
      },
      {
        q: "What is the difference between veneers and whitening?",
        a: "Whitening lightens the natural tooth colour. Veneers cover the front of the tooth and can also change its shape.",
      },
      {
        q: "How do I look after veneers?",
        a: "Brush and floss as usual, attend regular checkups and avoid biting very hard objects. Your dentist will give specific advice.",
      },
    ],
    related: ["teeth-whitening", "invisalign", "dental-crowns"],
  },
  {
    slug: "invisalign",
    name: "Invisalign",
    metaTitle: "Invisalign in Abu Dhabi | Clear Aligners, Genet Dental",
    metaDescription:
      "Straighten your teeth with Invisalign clear aligners at Genet Dental Specialized Center, Muroor, Abu Dhabi.",
    h1: "Invisalign Clear Aligners in Abu Dhabi",
    intro:
      "Clear aligners gradually move your teeth into position using a series of removable, nearly invisible trays.",
    overviewHeading: "Straightening teeth with clear aligners",
    overview: [
      "Clear aligners are an alternative to traditional braces for many adults and teens. Each set of trays is made for your teeth and changed in stages.",
      "Not every case is suitable for aligners. Your orthodontist will assess your teeth and tell you which treatment will work best.",
    ],
    benefits: [
      "Nearly invisible in everyday life",
      "Removable for eating and cleaning",
      "Treatment planned in stages",
      "No metal brackets or wires",
    ],
    steps: [
      "Consultation and assessment of your bite",
      "Digital scan or impressions of your teeth",
      "Your aligner plan is prepared and explained",
      "Regular check-ups as you move through your trays",
    ],
    faqs: [
      {
        q: "How long does Invisalign take?",
        a: "Treatment length depends on how much your teeth need to move. Your orthodontist will estimate this at your consultation.",
      },
      {
        q: "How long should I wear the aligners each day?",
        a: "Aligners work only when worn, usually most of the day. Your orthodontist will give you the exact guidance.",
      },
      {
        q: "How much does Invisalign cost in Abu Dhabi?",
        a: "Cost depends on the complexity of your case. Book a consultation to get an estimate.",
      },
    ],
    related: ["dental-braces", "dental-veneers", "teeth-whitening"],
  },
  {
    slug: "dental-crowns",
    name: "Dental Crowns",
    metaTitle: "Dental Crowns in Abu Dhabi | Genet Dental, Muroor",
    metaDescription:
      "Dental crowns to protect and restore damaged teeth at Genet Dental Specialized Center, Muroor, Abu Dhabi.",
    h1: "Dental Crowns in Abu Dhabi",
    intro:
      "A crown is a cap placed over a tooth to restore its shape, strength and appearance.",
    overviewHeading: "Protecting and restoring damaged teeth",
    overview: [
      "Crowns are used for teeth that are cracked, heavily filled, weakened or have had a root canal. They can also cover an implant.",
      "Your dentist will explain the crown materials available and choose one that suits the tooth and your bite.",
    ],
    benefits: [
      "Strengthens a weakened tooth",
      "Restores biting function",
      "Colour-matched to your natural teeth",
      "Protects a tooth after root canal treatment",
    ],
    steps: [
      "Examination and treatment planning",
      "Preparing the tooth and taking impressions",
      "A temporary crown while yours is made",
      "Fitting and bonding the final crown",
    ],
    faqs: [
      {
        q: "How many visits does a crown need?",
        a: "Many crowns need two visits, one to prepare the tooth and one to fit the crown. Your dentist will confirm for your case.",
      },
      {
        q: "What are crowns made of?",
        a: "Common materials include porcelain and ceramic. Your dentist will recommend one for your tooth.",
      },
      {
        q: "How do I care for a crown?",
        a: "Brush and floss as normal and keep up regular checkups. Your dentist will tell you if anything needs special care.",
      },
    ],
    related: ["root-canal-treatment", "dental-implants", "dental-fillings"],
  },
  {
    slug: "dental-braces",
    name: "Braces",
    metaTitle: "Dental Braces in Abu Dhabi | Orthodontist, Genet Dental",
    metaDescription:
      "Braces to straighten teeth and correct your bite at Genet Dental Specialized Center, Muroor, Abu Dhabi.",
    h1: "Dental Braces in Abu Dhabi",
    intro:
      "Braces gently move teeth into better alignment, improving how your smile looks and how your teeth fit together.",
    overviewHeading: "Orthodontic treatment with braces",
    overview: [
      "Braces can correct crowded teeth, gaps and bite problems. Treatment is planned by an orthodontist and adjusted at regular visits.",
      "Your orthodontist will recommend the type of braces that suits you and explain how to look after them.",
    ],
    benefits: [
      "Corrects crowding, spacing and bite problems",
      "Suitable for children, teens and adults",
      "Treatment carefully planned and monitored",
      "Makes teeth easier to clean once straightened",
    ],
    steps: [
      "Orthodontic consultation and assessment",
      "Records such as X-rays and impressions",
      "Fitting your braces",
      "Regular adjustment visits until treatment is complete",
    ],
    faqs: [
      {
        q: "How long will I need to wear braces?",
        a: "Treatment time depends on your teeth and bite. Your orthodontist will estimate it after your assessment.",
      },
      {
        q: "Are braces only for children?",
        a: "No. Many adults have orthodontic treatment too. Your orthodontist can advise what is suitable.",
      },
      {
        q: "How do I clean my teeth with braces?",
        a: "You will be shown how to brush and floss around braces, and how to avoid foods that can damage them.",
      },
    ],
    related: ["invisalign", "dental-veneers", "teeth-cleaning"],
  },
  {
    slug: "dentures",
    name: "Dentures",
    metaTitle: "Dentures in Abu Dhabi | Genet Dental, Muroor",
    metaDescription:
      "Complete and partial dentures made to fit comfortably at Genet Dental Specialized Center, Muroor, Abu Dhabi.",
    h1: "Dentures in Abu Dhabi",
    intro:
      "Dentures replace missing teeth so you can eat, speak and smile with confidence.",
    overviewHeading: "Complete and partial dentures",
    overview: [
      "Complete dentures replace all the teeth in an arch, while partial dentures fill gaps when some natural teeth remain.",
      "Dentures are made from impressions of your mouth. Your dentist will explain the options, including implant-supported dentures.",
    ],
    benefits: [
      "Replaces missing teeth",
      "Helps with chewing and speaking",
      "Supports the look of your face and smile",
      "Made to fit your mouth",
    ],
    steps: [
      "Consultation and examination",
      "Impressions and measurements of your mouth",
      "Trial fitting and adjustments",
      "Fitting of the final dentures and care advice",
    ],
    faqs: [
      {
        q: "Will dentures feel strange at first?",
        a: "Most people need some time to adjust. Your dentist will review the fit and make adjustments as needed.",
      },
      {
        q: "How do I clean my dentures?",
        a: "Clean them daily as advised by your dentist and remove them as recommended. You will be given clear instructions.",
      },
      {
        q: "Can dentures be combined with implants?",
        a: "In some cases, yes. Implants can help hold a denture in place. Your dentist can tell you if this suits you.",
      },
    ],
    related: ["dental-implants", "tooth-extraction", "dental-crowns"],
  },
  {
    slug: "tooth-extraction",
    name: "Tooth Extraction",
    metaTitle: "Tooth Extraction in Abu Dhabi | Genet Dental, Muroor",
    metaDescription:
      "Safe tooth and wisdom tooth removal at Genet Dental Specialized Center, Muroor, Abu Dhabi. Book an appointment.",
    h1: "Tooth Extraction in Abu Dhabi",
    intro:
      "When a tooth cannot be saved, or is causing problems, our team can remove it carefully and explain what happens next.",
    overviewHeading: "Tooth and wisdom tooth removal",
    overview: [
      "Extraction may be advised for a tooth that is badly damaged, infected, crowded or impacted, such as a wisdom tooth.",
      "Your dentist will numb the area and explain aftercare, and discuss how the gap can be replaced if needed.",
    ],
    benefits: [
      "Relieves pain from damaged or infected teeth",
      "Helps with crowding and impacted teeth",
      "Carried out with the area numbed",
      "Aftercare advice and replacement options explained",
    ],
    steps: [
      "Examination and X-ray",
      "Local anaesthetic to numb the area",
      "Removal of the tooth",
      "Aftercare instructions and follow-up if needed",
    ],
    faqs: [
      {
        q: "Does a tooth extraction hurt?",
        a: "The area is numbed before the tooth is removed. Some discomfort afterwards is common, and your dentist will advise how to manage it.",
      },
      {
        q: "Do wisdom teeth always need removing?",
        a: "No. They are removed when they cause problems or are likely to. Your dentist will assess this with an X-ray.",
      },
      {
        q: "What should I do after an extraction?",
        a: "You will get written aftercare instructions. Contact the clinic if you have heavy bleeding or severe pain.",
      },
    ],
    related: ["dental-surgery", "dental-implants", "dentures"],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    metaTitle: "Teeth Whitening in Abu Dhabi | Genet Dental, Muroor",
    metaDescription:
      "Professional teeth whitening for a brighter smile at Genet Dental Specialized Center, Muroor, Abu Dhabi.",
    h1: "Professional Teeth Whitening in Abu Dhabi",
    intro:
      "Professional whitening lightens stained or discoloured teeth under the care of your dentist.",
    overviewHeading: "Brighter teeth, supervised by your dentist",
    overview: [
      "Teeth can darken over time from food, drinks and other habits. Professional whitening is carried out after your dentist checks that it is suitable for you.",
      "Results vary from person to person, and your dentist will explain what you can realistically expect.",
    ],
    benefits: [
      "Lightens surface and some deeper staining",
      "Supervised by a dentist",
      "Treatment planned after an oral health check",
      "Can follow a professional cleaning",
    ],
    steps: [
      "Check-up and shade assessment",
      "Protecting your gums",
      "Applying the whitening treatment",
      "Advice on keeping your results",
    ],
    faqs: [
      {
        q: "Is teeth whitening safe?",
        a: "Whitening is generally safe when carried out by a dentist after an examination. Some people have temporary sensitivity.",
      },
      {
        q: "How long do results last?",
        a: "This depends on your habits, such as drinking coffee, tea or smoking. Your dentist will give advice on maintaining results.",
      },
      {
        q: "Can I whiten crowns or fillings?",
        a: "Whitening does not change the colour of crowns or fillings. Your dentist can explain your options.",
      },
    ],
    related: ["teeth-cleaning", "dental-veneers", "invisalign"],
  },
  {
    slug: "tooth-pain-treatment",
    name: "Tooth Pain Treatment",
    metaTitle: "Tooth Pain & Emergency Dentist in Abu Dhabi | Genet Dental",
    metaDescription:
      "Tooth pain or toothache? Get assessed and treated at Genet Dental Specialized Center, Muroor, Abu Dhabi.",
    h1: "Tooth Pain Treatment in Abu Dhabi",
    intro:
      "Tooth pain is a sign something needs attention. Contact us and we will help you get assessed as soon as possible.",
    overviewHeading: "Finding and treating the cause of tooth pain",
    overview: [
      "Toothache can come from decay, infection, a cracked tooth, gum problems or other causes. The right treatment depends on the cause.",
      "Your dentist will examine the tooth, take an X-ray if needed, and explain what is causing the pain and how to treat it.",
    ],
    benefits: [
      "Finds the cause of the pain",
      "Relieves discomfort and treats the problem",
      "Helps prevent the issue from getting worse",
      "Clear explanation of your treatment options",
    ],
    steps: [
      "Tell us your symptoms when you call or message",
      "Examination and X-ray",
      "Diagnosis explained",
      "Treatment, such as a filling, root canal or extraction",
    ],
    faqs: [
      {
        q: "When should I see a dentist about tooth pain?",
        a: "Contact a dentist if pain lasts, keeps coming back or comes with swelling, fever or difficulty swallowing. Seek urgent care for severe symptoms.",
      },
      {
        q: "Can tooth pain go away without treatment?",
        a: "Pain may ease for a time, but the cause usually remains. It is best to have it checked.",
      },
      {
        q: "How do I book an urgent appointment?",
        a: "Call or message the clinic on WhatsApp and tell us you are in pain.",
      },
    ],
    related: ["root-canal-treatment", "dental-fillings", "tooth-extraction"],
  },
];

export function getServicePage(slug) {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}
