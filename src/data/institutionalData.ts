import {
  DepartmentUnit,
  EventItem,
  GalleryItem,
  HeroSlide,
  InstitutionalDocument,
  Language,
  NewsItem,
} from '../types/institution';

export const IMAGES = {
  heroBuilding: '/src/assets/images/hero_institution_building_1796629582044.jpg',
  heroSummit: '/src/assets/images/hero_conference_summit_1796629582284.jpg',
  aboutHall: '/src/assets/images/about_leadership_hall_1796629582929.jpg',
  newsGovernance: '/src/assets/images/news_digital_governance_1796629582986.jpg',
  eventCommunity: '/src/assets/images/event_community_outreach_1796629583177.jpg',
  galleryCeremony: '/src/assets/images/gallery_ceremony_ribbon_1796629584078.jpg',
};

export const UI_COPY = {
  institutionShort: {
    km: 'ម.ស.ក',
    en: 'M.S.K',
  },
  institutionFull: {
    km: 'ស្ថាប័ន ម.ស.ក',
    en: 'M.S.K Institution',
  },
  institutionTagline: {
    km: 'មជ្ឈមណ្ឌលអភិបាលកិច្ចសាធារណៈ តម្លាភាព និងការអភិវឌ្ឍស្ថាប័ន',
    en: 'Public Governance, Institutional Integrity & Sustainable Development',
  },
  topBar: {
    hours: {
      km: 'ច័ន្ទ – សុក្រ · ០៧:៣០ – ១៧:០០',
      en: 'Mon – Fri · 07:30 – 17:00',
    },
    addressShort: {
      km: 'មហាវិថីព្រះនរោត្តម រាជធានីភ្នំពេញ',
      en: 'Preah Norodom Blvd, Phnom Penh',
    },
    hotline: '+855 23 900 450',
    email: 'info@msk-institution.gov.kh',
  },
  nav: {
    home: { km: 'ទំព័រដើម', en: 'Home' },
    about: { km: 'អំពីស្ថាប័ន', en: 'About Us' },
    organization: { km: 'រចនាសម្ព័ន្ធ', en: 'Organization' },
    structure: { km: 'រចនាសម្ព័ន្ធចាត់តាំង', en: 'Organizational Structure' },
    departments: { km: 'នាយកដ្ឋានជំនាញ', en: 'Departments' },
    laws: { km: 'ច្បាប់ និងបទប្បញ្ញត្តិ', en: 'Laws & Regulations' },
    updates: { km: 'ព័ត៌មាន និងព្រឹត្តិការណ៍', en: 'News & Events' },
    news: { km: 'ព័ត៌មាន និងសេចក្តីប្រកាស', en: 'News & Announcements' },
    events: { km: 'ព្រឹត្តិការណ៍ និងសកម្មភាព', en: 'Events & Activities' },
    gallery: { km: 'កម្រងរូបភាព និងវីដេអូ', en: 'Photo & Video Gallery' },
    publications: { km: 'ឯកសារបោះពុម្ព', en: 'Publications' },
    contact: { km: 'ទំនាក់ទំនង', en: 'Contact Us' },
    searchPlaceholder: {
      km: 'ស្វែងរកព័ត៌មាន ឯកសារ ច្បាប់ ឬនាយកដ្ឋាន...',
      en: 'Search news, regulations, departments, or publications...',
    },
  },
  hero: {
    learnMore: { km: 'ស្វែងយល់បន្ថែម', en: 'Learn More' },
    contactUs: { km: 'ទំនាក់ទំនងមកយើង', en: 'Contact Us' },
    previousSlide: { km: 'ផ្ទាំងមុន', en: 'Previous slide' },
    nextSlide: { km: 'ផ្ទាំងបន្ទាប់', en: 'Next slide' },
  },
  about: {
    kicker: { km: '០១ · អំពីស្ថាប័ន ម.ស.ក', en: '01 · ABOUT M.S.K INSTITUTION' },
    heading: {
      km: 'តម្លាភាព គណនេយ្យភាព និងឧត្តមភាពស្ថាប័ន',
      en: 'Transparency, Accountability, and Institutional Excellence',
    },
    intro: {
      km: 'ស្ថាប័ន ម.ស.ក ត្រូវបានបង្កើតឡើងក្នុងគោលបំណងលើកកម្ពស់ស្តង់ដារអភិបាលកិច្ច ការអនុវត្តច្បាប់ប្រកបដោយសមធម៌ និងការផ្តល់សេវាសាធារណៈប្រកបដោយទំនុកចិត្តខ្ពស់ជូនប្រជាពលរដ្ឋ និងដៃគូអភិវឌ្ឍន៍។',
      en: 'M.S.K Institution serves as a cornerstone public body dedicated to upholding transparent governance, equitable regulatory stewardship, and reliable public service delivery for citizens and institutional partners.',
    },
    historyTitle: { km: 'ប្រវត្តិ និងសាវតារស្ថាប័ន', en: 'History & Institutional Heritage' },
    historyBody: {
      km: 'ចាប់តាំងពីការបង្កើតឡើងក្នុងឆ្នាំ ២០១២ ស្ថាប័ន ម.ស.ក បានវិវត្តពីគណៈកម្មាធិការសម្របសម្រួលគោលនយោបាយ ទៅជាស្ថាប័នជាតិស្នូលដែលដឹកនាំកំណែទម្រង់រដ្ឋបាលឌីជីថល និងការពង្រឹងនីតិរដ្ឋ។',
      en: 'Established in 2012, M.S.K Institution evolved from an inter-agency policy coordination commission into a flagship public institution leading administrative modernization, regulatory clarity, and civic trust.',
    },
    visionTitle: { km: 'ចក្ខុវិស័យ', en: 'Vision' },
    visionBody: {
      km: 'ក្លាយជាស្ថាប័នសាធារណៈគំរូប្រចាំតំបន់ ដែលមានប្រព័ន្ធការងារទំនើប តម្លាភាព និងជឿជាក់សម្រាប់សង្គមជាតិ។',
      en: 'To stand as a benchmark public institution recognized regionally for ethical stewardship, modern digital governance, and enduring public confidence.',
    },
    missionTitle: { km: 'បេសកកម្ម', en: 'Mission' },
    missionBody: {
      km: 'រៀបចំ អនុវត្ត និងតាមដានក្របខ័ណ្ឌបទប្បញ្ញត្តិ លើកកម្ពស់សមត្ថភាពមន្ត្រី និងធានាការទទួលបានព័ត៌មានផ្លូវការប្រកបដោយប្រសិទ្ធភាព។',
      en: 'To formulate, oversee, and enforce transparent regulatory frameworks, strengthen institutional capacity, and guarantee accessible public records for all stakeholders.',
    },
    valuesTitle: { km: 'គុណតម្លៃស្នូល', en: 'Core Values' },
    values: [
      {
        title: { km: 'សុចរិតភាព', en: 'Integrity' },
        desc: {
          km: 'ប្រកាន់ខ្ជាប់ក្រមសីលធម៌វិជ្ជាជីវៈ និងភាពមិនលម្អៀងក្នុងគ្រប់ការសម្រេចចិត្ត។',
          en: 'Unwavering adherence to ethical standards and impartial decision-making.',
        },
      },
      {
        title: { km: 'តម្លាភាព', en: 'Transparency' },
        desc: {
          km: 'បើកចំហទិន្នន័យ សេចក្តីសម្រេច និងដំណើរការការងារជូនសាធារណជន។',
          en: 'Open publication of regulatory records, budgets, and official directives.',
        },
      },
      {
        title: { km: 'ប្រសិទ្ធភាព', en: 'Efficiency' },
        desc: {
          km: 'អនុវត្តបច្ចេកវិទ្យាឌីជីថល ដើម្បីកាត់បន្ថយនីតិវិធីស្មុគស្មាញ និងសន្សំពេលវេលា។',
          en: 'Streamlined digital workflows that deliver timely, measurable outcomes.',
        },
      },
      {
        title: { km: 'គណនេយ្យភាព', en: 'Accountability' },
        desc: {
          km: 'ទទួលខុសត្រូវខ្ពស់ចំពោះលទ្ធផលការងារ និងការប្រើប្រាស់ធនធានសាធារណៈ។',
          en: 'Full institutional responsibility for service quality and public resource stewardship.',
        },
      },
    ],
    goalsTitle: { km: 'គោលដៅយុទ្ធសាស្ត្រ ២០២៥–២០២៨', en: 'Strategic Institutional Goals 2025–2028' },
    goals: [
      {
        km: 'ធ្វើទំនើបកម្មប្រព័ន្ធឯកសារផ្លូវការ និងសេវាសាធារណៈអនឡាញឱ្យបាន ១០០%',
        en: 'Complete 100% digital archiving and online public registry access across all provincial desks.',
      },
      {
        km: 'ពង្រឹងកិច្ចសហប្រតិបត្តិការអន្តរស្ថាប័ន និងស្តង់ដារសវនកម្មផ្ទៃក្នុងប្រចាំឆ្នាំ',
        en: 'Strengthen inter-institutional compliance audits and publish quarterly transparency briefings.',
      },
      {
        km: 'បណ្តុះបណ្តាលមន្ត្រីជំនាញលើការគ្រប់គ្រងទិន្នន័យ និងនីតិវិធីរដ្ឋបាលទំនើប',
        en: 'Upskill 1,200+ civil administrators annually in regulatory literacy and digital governance.',
      },
    ],
    leadershipQuote: {
      km: '«ទំនុកចិត្តរបស់ប្រជាពលរដ្ឋ គឺជាមូលដ្ឋានគ្រឹះដ៏រឹងមាំបំផុតនៃស្ថាប័នសាធារណៈ។ នៅស្ថាប័ន ម.ស.ក រាល់គោលនយោបាយ និងសេចក្តីសម្រេចទាំងអស់ត្រូវតែបម្រើផលប្រយោជន៍រួមប្រកបដោយយុត្តិធម៌ និងតម្លាភាព។»',
      en: '“Public trust is the true foundation of institutional legitimacy. At M.S.K Institution, every policy directive and administrative decision is anchored in fairness, clarity, and measurable service to the public.”',
    },
    leadershipAuthor: {
      km: 'ឯកឧត្តម បណ្ឌិត សុខ វណ្ណារិទ្ធ — ប្រធានស្ថាប័ន ម.ស.ក',
      en: 'H.E. Dr. Sok Vannarith — President, M.S.K Institution',
    },
    caption: {
      km: 'រូបភាព ១. សាលប្រជុំថ្នាក់ដឹកនាំ និងបន្ទប់ទទួលភ្ញៀវផ្លូវការនៃស្ថាប័ន ម.ស.ក',
      en: 'Fig. 1 — Executive Boardroom & Official Reception Hall at M.S.K Institution Headquarters',
    },
  },
  newsSection: {
    kicker: { km: '០២ · ព័ត៌មាន និងសេចក្តីប្រកាស', en: '02 · NEWS & ANNOUNCEMENTS' },
    heading: {
      km: 'ព័ត៌មានថ្មីៗ និងសេចក្តីជូនដំណឹងផ្លូវការ',
      en: 'Official Bulletins, Press Releases & Updates',
    },
    readMore: { km: 'អានលម្អិត', en: 'Read Full Release' },
    featuredLabel: { km: 'ព័ត៌មានសំខាន់ប្រចាំថ្ងៃ', en: 'Featured Bulletin' },
    categories: {
      all: { km: 'ទាំងអស់', en: 'All Updates' },
      latest: { km: 'ព័ត៌មានថ្មីៗ', en: 'Latest News' },
      announcement: { km: 'សេចក្តីប្រកាសផ្លូវការ', en: 'Official Announcements' },
      press: { km: 'សេចក្តីថ្លែងការណ៍ព័ត៌មាន', en: 'Press Releases' },
      notification: { km: 'សេចក្តីជូនដំណឹងសំខាន់', en: 'Important Notifications' },
    },
  },
  eventsSection: {
    kicker: { km: '០៣ · ព្រឹត្តិការណ៍ និងសកម្មភាព', en: '03 · EVENTS & ACTIVITIES' },
    heading: {
      km: 'កិច្ចប្រជុំ សន្និសីទ និងសកម្មភាពសហគមន៍',
      en: 'Official Conferences, Ceremonies & Civic Outreach',
    },
    viewDetails: { km: 'មើលរបៀបវារៈ', en: 'View Agenda' },
    filters: {
      all: { km: 'ទាំងអស់', en: 'All Events' },
      upcoming: { km: 'នឹងមកដល់', en: 'Upcoming' },
      past: { km: 'បានបញ្ចប់', en: 'Past Events' },
      meeting: { km: 'កិច្ចប្រជុំផ្លូវការ', en: 'Official Meetings' },
      conference: { km: 'សន្និសីទ', en: 'Conferences' },
      ceremony: { km: 'ពិធីផ្លូវការ', en: 'Ceremonies' },
      community: { km: 'សកម្មភាពសហគមន៍', en: 'Community' },
    },
  },
  structureSection: {
    kicker: { km: '០៤ · រចនាសម្ព័ន្ធ និងនាយកដ្ឋាន', en: '04 · ORGANIZATIONAL STRUCTURE' },
    heading: {
      km: 'ឋានានុក្រមដឹកនាំ និងនាយកដ្ឋានជំនាញ',
      en: 'Governance Hierarchy & Specialized Departments',
    },
    subtitle: {
      km: 'ជ្រើសរើសនាយកដ្ឋានណាមួយខាងក្រោម ដើម្បីពិនិត្យមើលតួនាទី ភារកិច្ច ការិយាល័យចំណុះ និងប្រវត្តិថ្នាក់ដឹកនាំ។',
      en: 'Select any operational department below to inspect its statutory mandate, internal divisions, and leadership profile.',
    },
    councilTitle: { km: 'ក្រុមប្រឹក្សាភិបាលស្ថាប័ន ម.ស.ក', en: 'M.S.K Governing Council' },
    councilDesc: {
      km: 'អង្គភាពសម្រេចគោលនយោបាយកំពូល និងត្រួតពិនិត្យអភិបាលកិច្ច',
      en: 'Supreme Policy Oversight & Strategic Governance Body',
    },
    directorateTitle: { km: 'គណៈគ្រប់គ្រងប្រតិបត្តិ', en: 'Office of the President & Executive Directorate' },
    directorateDesc: {
      km: 'សម្របសម្រួលប្រតិបត្តិការទូទៅ នាយកដ្ឋានទាំង ៤ និងកិច្ចការអន្តរស្ថាប័ន',
      en: 'Executive coordination across all four specialized departments and inter-agency affairs',
    },
    divisionsLabel: { km: 'ការិយាល័យចំណុះ', en: 'Subordinate Divisions' },
    mandateLabel: { km: 'តួនាទី និងភារកិច្ចស្នូល', en: 'Core Statutory Mandate' },
    headLabel: { km: 'ប្រធាននាយកដ្ឋាន', en: 'Department Director' },
  },
  documentsSection: {
    kicker: { km: '០៥ · មជ្ឈមណ្ឌលឯកសារ និងបោះពុម្ពផ្សាយ', en: '05 · DOCUMENTS & PUBLICATIONS' },
    heading: {
      km: 'បណ្ណាល័យច្បាប់ បទប្បញ្ញត្តិ និងរបាយការណ៍ផ្លូវការ',
      en: 'Laws, Regulations, Policies & Official Reports',
    },
    searchPlaceholder: {
      km: 'ស្វែងរកតាមចំណងជើង ឬលេខសម្គាល់ឯកសារ...',
      en: 'Filter by document title or reference number...',
    },
    downloadBtn: { km: 'ទាញយក PDF', en: 'Download PDF' },
    previewBtn: { km: 'មើលសេចក្តីសង្ខេប', en: 'Summary' },
    emptyText: {
      km: 'មិនមានឯកសារដែលត្រូវនឹងការស្វែងរករបស់អ្នកទេ។',
      en: 'No institutional documents matched your search filter.',
    },
    categories: {
      all: { km: 'ឯកសារទាំងអស់', en: 'All Documents' },
      laws: { km: 'ច្បាប់ និងបទប្បញ្ញត្តិ', en: 'Laws & Regulations' },
      policies: { km: 'គោលនយោបាយ', en: 'Policies' },
      reports: { km: 'របាយការណ៍ប្រចាំឆ្នាំ', en: 'Annual Reports' },
      guidelines: { km: 'សៀវភៅណែនាំ', en: 'Guidelines' },
      publications: { km: 'ឯកសារបោះពុម្ព', en: 'Publications' },
    },
  },
  gallerySection: {
    kicker: { km: '០៦ · កម្រងរូបភាព និងវីដេអូ', en: '06 · MULTIMEDIA ARCHIVE' },
    heading: {
      km: 'កម្រងរូបភាពសកម្មភាព និងវីដេអូសង្ខេបផ្លូវការ',
      en: 'Institutional Photography & Video Highlights',
    },
    categories: {
      all: { km: 'ទាំងអស់', en: 'All Media' },
      activities: { km: 'សកម្មភាពស្ថាប័ន', en: 'Institutional Activities' },
      ceremonies: { km: 'ពិធីផ្លូវការ', en: 'Official Ceremonies' },
      meetings: { km: 'កិច្ចប្រជុំ និងសន្និសីទ', en: 'Meetings & Conferences' },
      community: { km: 'សកម្មភាពសហគមន៍', en: 'Community Outreach' },
      videos: { km: 'វីដេអូសង្ខេប', en: 'Video Highlights' },
    },
  },
  contactSection: {
    kicker: { km: '០៧ · ទំនាក់ទំនង និងទីតាំង', en: '07 · CONTACT & LOCATION' },
    heading: {
      km: 'ទំនាក់ទំនងមកកាន់ស្ថាប័ន ម.ស.ក',
      en: 'Official Contact Channels & Headquarters Map',
    },
    subtitle: {
      km: 'សូមផ្ញើសំណួរ មតិយោបល់ ឬសំណើសុំព័ត៌មានសាធារណៈតាមរយៈទម្រង់ខាងក្រោម ឬទាក់ទងមកកាន់ទីស្នាក់ការកណ្តាល។',
      en: 'Submit official inquiries, public information requests, or institutional correspondence directly to our secretariat.',
    },
    addressLabel: { km: 'អាសយដ្ឋានផ្លូវការ', en: 'Official Address' },
    addressValue: {
      km: 'អគារលេខ ១៦៨ មហាវិថីព្រះនរោត្តម សង្កាត់ទន្លេបាសាក់ ខណ្ឌចំការមន រាជធានីភ្នំពេញ',
      en: 'Building 168, Preah Norodom Blvd, Sangkat Tonle Bassac, Khan Chamkar Mon, Phnom Penh 120101',
    },
    phoneLabel: { km: 'ទូរស័ព្ទទំនាក់ទំនង', en: 'Telephone & Hotline' },
    emailLabel: { km: 'សារអេឡិចត្រូនិកផ្លូវការ', en: 'Official Email' },
    hoursLabel: { km: 'ម៉ោងធ្វើការ', en: 'Office Hours' },
    hoursValue: {
      km: 'ច័ន្ទ – សុក្រ · ០៧:៣០–១១:៣០ និង ១៤:០០–១៧:០០',
      en: 'Monday – Friday · 07:30–11:30 & 14:00–17:00',
    },
    formTitle: { km: 'ទម្រង់ផ្ញើសារផ្លូវការ', en: 'Official Inquiry Form' },
    fields: {
      name: { km: 'ឈ្មោះពេញ', en: 'Full Name' },
      email: { km: 'អ៊ីមែល', en: 'Email Address' },
      subject: { km: 'ប្រធានបទ', en: 'Subject / Reference' },
      department: { km: 'នាយកដ្ឋានទទួលបន្ទុក', en: 'Target Department' },
      message: { km: 'ខ្លឹមសារសំណើ ឬសំណួរ', en: 'Message Details' },
      submit: { km: 'បញ្ជូនសារផ្លូវការ', en: 'Submit Official Inquiry' },
    },
  },
  footer: {
    description: {
      km: 'ស្ថាប័ន ម.ស.ក ប្តេជ្ញាបម្រើផលប្រយោជន៍សាធារណៈ ពង្រឹងអភិបាលកិច្ចល្អ និងផ្តល់ព័ត៌មានផ្លូវការប្រកបដោយតម្លាភាព និងទំនុកចិត្ត។',
      en: 'M.S.K Institution is committed to ethical public stewardship, regulatory clarity, and transparent access to official national records.',
    },
    quickLinks: { km: 'តំណភ្ជាប់រហ័ស', en: 'Quick Navigation' },
    importantLinks: { km: 'ព័ត៌មាន និងសេវាសំខាន់ៗ', en: 'Important Resources' },
    contactInfo: { km: 'ព័ត៌មានទំនាក់ទំនង', en: 'Headquarters Contact' },
    privacy: { km: 'គោលការណ៍ឯកជនភាព', en: 'Privacy Policy' },
    terms: { km: 'លក្ខខណ្ឌប្រើប្រាស់', en: 'Terms & Conditions' },
    copyright: {
      km: '© ២០២៦ ស្ថាប័ន ម.ស.ក (M.S.K Institution)។ រក្សាសិទ្ធិគ្រប់យ៉ាង។',
      en: '© 2026 ស្ថាប័ន ម.ស.ក (M.S.K Institution). All rights reserved.',
    },
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: IMAGES.heroBuilding,
    kicker: {
      km: 'វិបផតថលផ្លូវការ · ស្ថាប័ន ម.ស.ក',
      en: 'Official Institutional Portal · M.S.K Institution',
    },
    title: {
      km: 'ស្ថាប័ន ម.ស.ក — អភិបាលកិច្ចប្រកបដោយតម្លាភាព និងទំនុកចិត្ត',
      en: 'M.S.K Institution — Advancing Public Trust & Institutional Integrity',
    },
    subtitle: {
      km: 'បម្រើសាធារណជនដោយសុចរិតភាព វិជ្ជាជីវៈ និងស្តង់ដារឌីជីថលទំនើប',
      en: 'Serving citizens and partners with ethical precision, open records, and modern governance.',
    },
    description: {
      km: 'ស្វែងរកសេចក្តីសម្រេចផ្លូវការ ច្បាប់ និងបទប្បញ្ញត្តិ របាយការណ៍ប្រចាំឆ្នាំ និងសេវាកម្មសាធារណៈរបស់ស្ថាប័ន ម.ស.ក នៅកន្លែងតែមួយ។',
      en: 'Access official directives, regulatory frameworks, public announcements, and verified institutional publications from a single authoritative gateway.',
    },
  },
  {
    id: 'slide-2',
    image: IMAGES.heroSummit,
    kicker: {
      km: 'កំណែទម្រង់ និងកិច្ចសហប្រតិបត្តិការជាតិ',
      en: 'National Policy Forum & Modernization',
    },
    title: {
      km: 'សន្និបាតប្រចាំឆ្នាំស្តីពីអភិបាលកិច្ចឌីជីថល និងការផ្តល់សេវាសាធារណៈ',
      en: 'Annual National Forum on Digital Governance & Public Accountability',
    },
    subtitle: {
      km: 'ការតភ្ជាប់គោលនយោបាយជាតិ ជាមួយប្រសិទ្ធភាពការងារជាក់ស្តែង',
      en: 'Aligning national policy standards with transparent, citizen-centered administration.',
    },
    description: {
      km: 'ចូលរួមតាមដានរបៀបវារៈ ឯកសារគោលនយោបាយថ្មីៗ និងកិច្ចសហប្រតិបត្តិការអន្តរស្ថាប័នសម្រាប់ផែនការយុទ្ធសាស្ត្រ ២០២៥–២០២៨។',
      en: 'Explore key policy outcomes, regulatory briefings, and inter-institutional initiatives shaping the 2025–2028 strategic roadmap.',
    },
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    category: 'announcement',
    featured: true,
    date: '2026-12-02',
    readTime: { km: 'អាន ៤ នាទី', en: '4 min read' },
    image: IMAGES.newsGovernance,
    referenceCode: 'MSK-PR-2026-041',
    title: {
      km: 'ស្ថាប័ន ម.ស.ក ប្រកាសដាក់ឱ្យដំណើរការប្រព័ន្ធបណ្ណាល័យច្បាប់ និងឯកសារសាធារណៈឌីជីថល ២.០',
      en: 'M.S.K Institution Launches Open Digital Regulatory & Public Archive Registry 2.0',
    },
    summary: {
      km: 'ប្រព័ន្ធថ្មីនេះជួយឱ្យប្រជាពលរដ្ឋ អ្នកស្រាវជ្រាវ និងវិស័យឯកជន អាចស្វែងរក និងទាញយកច្បាប់ អនុក្រឹត្យ និងរបាយការណ៍ផ្លូវការបានដោយឥតគិតថ្លៃ និងរហ័សទាន់ចិត្ត។',
      en: 'The upgraded open registry enables citizens, legal researchers, and private enterprises to search, verify, and download statutory acts and official directives instantaneously.',
    },
    body: {
      km: [
        'នៅព្រឹកថ្ងៃទី ២ ខែធ្នូ ឆ្នាំ ២០២៦ ស្ថាប័ន ម.ស.ក បានប្រកាសដាក់ឱ្យប្រើប្រាស់ជាផ្លូវការនូវប្រព័ន្ធបណ្ណាល័យច្បាប់ និងឯកសារសាធារណៈឌីជីថលជំនាន់ថ្មី ដើម្បីបង្កើនតម្លាភាព និងលទ្ធភាពទទួលបានព័ត៌មានផ្លូវការ។',
        'ប្រព័ន្ធនេះរួមបញ្ចូលឯកសារគតិយុត្តជាង ៤៥០ ច្បាប់ និងរបាយការណ៍សវនកម្មសាធារណៈប្រចាំត្រីមាស ដែលអាចស្វែងរកជាភាសាខ្មែរ និងភាសាអង់គ្លេស។',
        'នាយកដ្ឋានបច្ចេកវិទ្យា និងព័ត៌មានវិទ្យានឹងបន្តធ្វើបច្ចុប្បន្នភាពឯកសារថ្មីៗរៀងរាល់សប្តាហ៍ ដើម្បីធានាថាភាគីពាក់ព័ន្ធទាំងអស់ទទួលបានទិន្នន័យត្រឹមត្រូវបំផុត។',
      ],
      en: [
        'On December 2, 2026, M.S.K Institution formally inaugurated its upgraded Open Digital Regulatory & Public Archive Registry, marking a major milestone in administrative transparency.',
        'The platform centralizes more than 450 verified statutory texts, ministerial guidelines, and quarterly institutional audit summaries in both Khmer and English.',
        'Through structured metadata indexing and direct document downloads, citizens and institutional partners can verify official directives without administrative delays.',
      ],
    },
  },
  {
    id: 'news-2',
    category: 'latest',
    date: '2026-11-26',
    readTime: { km: 'អាន ៣ នាទី', en: '3 min read' },
    image: IMAGES.heroSummit,
    referenceCode: 'MSK-NW-2026-118',
    title: {
      km: 'កិច្ចប្រជុំបូកសរុបលទ្ធផលការងារប្រចាំឆ្នាំ ២០២៦ និងទិសដៅអាទិភាពឆ្នាំ ២០២៧',
      en: 'Annual Institutional Review Convenes to Finalize 2027 Governance Priorities',
    },
    summary: {
      km: 'ថ្នាក់ដឹកនាំនាយកដ្ឋានទាំង ៤ បានពិភាក្សាលើសូចនាករសមិទ្ធផលស្នូល និងវិធានការពង្រឹងគុណភាពសេវាសាធារណៈ។',
      en: 'Directors across all four operational departments reviewed annual performance benchmarks and adopted next-year service standards.',
    },
    body: {
      km: [
        'កិច្ចប្រជុំប្រចាំឆ្នាំរបស់ស្ថាប័ន ម.ស.ក បានពិនិត្យឡើងវិញនូវវឌ្ឍនភាពនៃការអនុវត្តផែនការយុទ្ធសាស្ត្រ ២០២៥–២០២៨ ដោយសម្រេចបាន ៩៤% នៃគោលដៅប្រចាំឆ្នាំ។',
        'សម្រាប់ឆ្នាំ ២០២៧ ស្ថាប័ននឹងផ្តោតសំខាន់លើការពង្រីកមជ្ឈមណ្ឌលសេវាថ្នាក់ក្រោមជាតិ និងការបណ្តុះបណ្តាលស្តង់ដារសុចរិតភាពឌីជីថល។',
      ],
      en: [
        'Senior leadership convened at M.S.K Headquarters to evaluate progress against the 2025–2028 Strategic Framework, recording a 94% annual implementation rate.',
        'Priorities for 2027 center on expanding regional public service desks and standardizing digital compliance reporting across provincial partners.',
      ],
    },
  },
  {
    id: 'news-3',
    category: 'press',
    date: '2026-11-18',
    readTime: { km: 'អាន ៣ នាទី', en: '3 min read' },
    image: IMAGES.galleryCeremony,
    referenceCode: 'MSK-PR-2026-039',
    title: {
      km: 'សេចក្តីថ្លែងការណ៍៖ ការចុះអនុស្សរណៈយោគយល់គ្នាលើកិច្ចសហប្រតិបត្តិការសវនកម្មតម្លាភាព',
      en: 'Press Release: Memorandum of Cooperation Signed on Public Audit Standards',
    },
    summary: {
      km: 'ស្ថាប័ន ម.ស.ក និងដៃគូអភិវឌ្ឍន៍តំបន់បានចុះហត្ថលេខាលើកម្មវិធីផ្លាស់ប្តូរជំនាញវិជ្ជាជីវៈរយៈពេល ៣ ឆ្នាំ។',
      en: 'M.S.K Institution and regional governance partners formalize a three-year technical exchange program on compliance auditing.',
    },
    body: {
      km: [
        'ពិធីចុះហត្ថលេខាផ្លូវការត្រូវបានរៀបចំឡើងក្រោមអធិបតីភាពថ្នាក់ដឹកនាំជាន់ខ្ពស់ និងតំណាងអង្គការដៃគូអន្តរជាតិ។',
        'អនុស្សរណៈនេះនឹងជួយគាំទ្រការបណ្តុះបណ្តាលអ្នកត្រួតពិនិត្យគោលនយោបាយ និងការរៀបចំរបាយការណ៍វាយតម្លៃផលប៉ះពាល់បទប្បញ្ញត្តិ។',
      ],
      en: [
        'Senior institutional representatives signed a three-year technical cooperation memorandum focused on regulatory impact assessment and internal audit governance.',
        'Joint working groups will begin publishing harmonized evaluation benchmarks starting in Q1 2027.',
      ],
    },
  },
  {
    id: 'news-4',
    category: 'notification',
    date: '2026-11-10',
    readTime: { km: 'អាន ២ នាទី', en: '2 min read' },
    image: IMAGES.aboutHall,
    referenceCode: 'MSK-NT-2026-082',
    title: {
      km: 'សេចក្តីជូនដំណឹងស្តីពីកាលវិភាគទទួលឯកសារស្នើសុំចុះបញ្ជី និងពិនិត្យអនុលោមភាពប្រចាំត្រីមាសទី ៤',
      en: 'Official Notice: Q4 Regulatory Compliance Filing & Public Consultation Schedule',
    },
    summary: {
      km: 'សូមជម្រាបជូនស្ថាប័នពាក់ព័ន្ធ និងសាធារណជនអំពីកាលបរិច្ឆេទផុតកំណត់នៃការដាក់របាយការណ៍ប្រចាំត្រីមាស។',
      en: 'Registered entities and public stakeholders are advised of updated filing deadlines and consultation desk hours for Q4 2026.',
    },
    body: {
      km: [
        'ស្ថាប័ន ម.ស.ក សូមជូនដំណឹងដល់គ្រប់អង្គភាពពាក់ព័ន្ធថា កាលបរិច្ឆេទទទួលឯកសារត្រីមាសទី ៤ នឹងបើកចាប់ពីថ្ងៃទី ១៥ វិច្ឆិកា រហូតដល់ថ្ងៃទី ២០ ធ្នូ ឆ្នាំ ២០២៦។',
        'ការដាក់ស្នើអាចធ្វើឡើងផ្ទាល់នៅការិយាល័យច្រកចេញចូលតែមួយ ឬតាមរយៈប្រព័ន្ធអនឡាញរបស់ស្ថាប័ន។',
      ],
      en: [
        'M.S.K Institution notifies all regulated entities that Q4 compliance filings are accepted from November 15 through December 20, 2026.',
        'Submissions may be lodged in person at the Central Public Desk or electronically through the institutional secretariat.',
      ],
    },
  },
  {
    id: 'news-5',
    category: 'latest',
    date: '2026-10-29',
    readTime: { km: 'អាន ៣ នាទី', en: '3 min read' },
    image: IMAGES.eventCommunity,
    referenceCode: 'MSK-NW-2026-104',
    title: {
      km: 'វគ្គបណ្តុះបណ្តាលស្តីពីការយល់ដឹងអំពីសិទ្ធិទទួលព័ត៌មានសាធារណៈនៅតាមខេត្តគោលដៅ',
      en: 'Provincial Civic Literacy Workshops Reach 1,400 Community Representatives',
    },
    summary: {
      km: 'ក្រុមការងារផ្សព្វផ្សាយសាធារណៈបានរៀបចំសិក្ខាសាលាចំនួន ៨ លើក ដើម្បីពង្រឹងការចូលរួមរបស់សហគមន៍មូលដ្ឋាន។',
      en: 'Outreach teams conducted eight regional workshops empowering local citizens with practical guidance on public service procedures.',
    },
    body: {
      km: [
        'កម្មវិធីផ្សព្វផ្សាយសហគមន៍របស់ស្ថាប័ន ម.ស.ក បានជួយសម្រួលដល់ការយល់ដឹងអំពីនីតិវិធីស្នើសុំឯកសារផ្លូវការ និងយន្តការដោះស្រាយមតិយោបល់សាធារណៈ។',
      ],
      en: [
        'Field outreach workshops across eight provinces equipped local administrative leaders and citizens with clear guidance on public registry rights and feedback mechanisms.',
      ],
    },
  },
];

export const EVENTS_LIST: EventItem[] = [
  {
    id: 'evt-1',
    status: 'upcoming',
    type: 'conference',
    date: '2026-12-18',
    dayNumber: '18',
    monthShort: { km: 'ធ្នូ', en: 'DEC' },
    time: { km: '០៨:៣០ – ១៦:៣០', en: '08:30 – 16:30' },
    location: {
      km: 'សាលសន្និសីទធំ · ស្ថាប័ន ម.ស.ក ភ្នំពេញ',
      en: 'Main Auditorium · M.S.K Headquarters, Phnom Penh',
    },
    image: IMAGES.heroSummit,
    title: {
      km: 'សន្និសីទជាតិស្តីពីតម្លាភាពបទប្បញ្ញត្តិ និងអភិបាលកិច្ចឌីជីថល ២០២៦',
      en: 'National Conference on Regulatory Transparency & Digital Governance 2026',
    },
    description: {
      km: 'វេទិកាថ្នាក់ជាតិប្រមូលផ្តុំថ្នាក់ដឹកនាំស្ថាប័នសាធារណៈ អ្នកច្បាប់ និងតំណាងសង្គមស៊ីវិល ដើម្បីពិភាក្សាលើកំណែទម្រង់សេវាសាធារណៈ។',
      en: 'National summit bringing together senior policymakers, legal scholars, and civic leaders to advance transparent digital public services.',
    },
    agenda: {
      km: [
        '០៨:៣០ – ០៩:៣០ · ពិធីបើក និងសុន្ទរកថាគន្លឹះដោយប្រធានស្ថាប័ន ម.ស.ក',
        '១០:០០ – ១២:០០ · កិច្ចពិភាក្សា៖ ការធ្វើទំនើបកម្មបណ្ណសារច្បាប់ និងទិន្នន័យបើកចំហ',
        '១៤:០០ – ១៦:៣០ · សិក្ខាសាលាបច្ចេកទេស និងសេចក្តីថ្លែងការណ៍រួម',
      ],
      en: [
        '08:30 – 09:30 · Opening Ceremony & Keynote Address by the President of M.S.K',
        '10:00 – 12:00 · Panel: Open Legal Archives & Citizen Data Accessibility',
        '14:00 – 16:30 · Technical Breakout Sessions & Joint Policy Communiqué',
      ],
    },
  },
  {
    id: 'evt-2',
    status: 'upcoming',
    type: 'meeting',
    date: '2026-12-24',
    dayNumber: '24',
    monthShort: { km: 'ធ្នូ', en: 'DEC' },
    time: { km: '០៩:០០ – ១២:០០', en: '09:00 – 12:00' },
    location: {
      km: 'បន្ទប់ប្រជុំប្រតិបត្តិ · ជាន់ទី ៤',
      en: 'Executive Boardroom · Floor 4, M.S.K Building',
    },
    image: IMAGES.aboutHall,
    title: {
      km: 'កិច្ចប្រជុំគណៈកម្មការត្រួតពិនិត្យសវនកម្មផ្ទៃក្នុងប្រចាំត្រីមាសទី ៤',
      en: 'Q4 Internal Audit & Compliance Oversight Committee Meeting',
    },
    description: {
      km: 'ការពិនិត្យរបាយការណ៍ហិរញ្ញវត្ថុ និងអនុលោមភាពនីតិវិធីរដ្ឋបាលសម្រាប់ដំណាច់ឆ្នាំ ២០២៦។',
      en: 'Year-end statutory review of financial stewardship, procurement compliance, and service benchmark audits.',
    },
    agenda: {
      km: [
        '០៩:០០ – ១០:៣០ · របាយការណ៍សវនកម្មផ្ទៃក្នុងពីនាយកដ្ឋានទាំង ៤',
        '១០:៤៥ – ១២:០០ · អនុម័តផែនការត្រួតពិនិត្យត្រីមាសទី ១ ឆ្នាំ ២០២៧',
      ],
      en: [
        '09:00 – 10:30 · Departmental Internal Audit Presentations',
        '10:45 – 12:00 · Adoption of Q1 2027 Oversight Calendar',
      ],
    },
  },
  {
    id: 'evt-3',
    status: 'upcoming',
    type: 'community',
    date: '2027-01-12',
    dayNumber: '12',
    monthShort: { km: 'មករា', en: 'JAN' },
    time: { km: '០៨:០០ – ១១:៣០', en: '08:00 – 11:30' },
    location: {
      km: 'មជ្ឈមណ្ឌលសហគមន៍ ខេត្តកណ្តាល',
      en: 'Provincial Civic Center, Kandal Province',
    },
    image: IMAGES.eventCommunity,
    title: {
      km: 'វេទិកាសាធារណៈ៖ ការប្រឹក្សាយោបល់ច្បាប់ និងនីតិវិធីរដ្ឋបាលជូនប្រជាពលរដ្ឋ',
      en: 'Public Outreach Clinic: Citizen Legal & Administrative Guidance',
    },
    description: {
      km: 'ក្រុមមន្ត្រីជំនាញចុះផ្តល់ការប្រឹក្សាដោយផ្ទាល់ និងទទួលមតិយោបល់ស្ថាបនាពីប្រជាពលរដ្ឋនៅមូលដ្ឋាន។',
      en: 'Direct citizen consultation desk offering free regulatory guidance and open civic dialogue in Kandal Province.',
    },
    agenda: {
      km: [
        '០៨:០០ – ០៩:៣០ · បទបង្ហាញស្តីពីសិទ្ធិ និងសេវាសាធារណៈឥតគិតថ្លៃ',
        '០៩:៤៥ – ១១:៣០ · តុប្រឹក្សាផ្ទាល់ជាមួយមន្ត្រីជំនាញច្បាប់',
      ],
      en: [
        '08:00 – 09:30 · Briefing on Citizen Public Service Rights',
        '09:45 – 11:30 · One-on-One Legal & Filing Guidance Desks',
      ],
    },
  },
  {
    id: 'evt-4',
    status: 'past',
    type: 'ceremony',
    date: '2026-11-18',
    dayNumber: '18',
    monthShort: { km: 'វិច្ឆិកា', en: 'NOV' },
    time: { km: '១៤:០០ – ១៦:៣០', en: '14:00 – 16:30' },
    location: {
      km: 'សាលពិធីផ្លូវការ · ស្ថាប័ន ម.ស.ក',
      en: 'Ceremonial Hall · M.S.K Headquarters',
    },
    image: IMAGES.galleryCeremony,
    title: {
      km: 'ពិធីចុះហត្ថលេខាលើអនុស្សរណៈកិច្ចសហប្រតិបត្តិការអន្តរជាតិ',
      en: 'Official Signing Ceremony: International Governance Cooperation Accord',
    },
    description: {
      km: 'ការចុះហត្ថលេខាផ្លូវការជាមួយដៃគូអន្តរជាតិលើការអភិវឌ្ឍសមត្ថភាពមន្ត្រី និងស្តង់ដាររបាយការណ៍សាធារណៈ។',
      en: 'Formal signing ceremony establishing joint technical training and regulatory benchmarking initiatives.',
    },
    agenda: {
      km: [
        '១៤:០០ – ១៥:០០ · សុន្ទរកថាស្វាគមន៍ និងការបង្ហាញខ្លឹមសារអនុស្សរណៈ',
        '១៥:០០ – ១៦:៣០ · ពិធីចុះហត្ថលេខា និងថតរូបអនុស្សាវរីយ៍',
      ],
      en: [
        '14:00 – 15:00 · Welcoming Remarks & Accord Overview',
        '15:00 – 16:30 · Official Signing & Press Briefing',
      ],
    },
  },
];

export const DEPARTMENTS: DepartmentUnit[] = [
  {
    id: 'dept-legal',
    code: 'DEPT-01',
    name: {
      km: 'នាយកដ្ឋាននីតិកម្ម និងបទប្បញ្ញត្តិ',
      en: 'Department of Legal Affairs & Regulations',
    },
    head: {
      id: 'staff-1',
      name: { km: 'លោកជំទាវ ចាន់ ម៉ាលីស', en: 'H.E. Chan Malis' },
      role: { km: 'ប្រធាននាយកដ្ឋាន', en: 'Director General of Legal Affairs' },
      email: 'legal@msk-institution.gov.kh',
      tenure: { km: 'បម្រើការងារ ១១ ឆ្នាំ', en: '11 Years Tenure' },
    },
    summary: {
      km: 'ទទួលបន្ទុកតាក់តែង ពិនិត្យអនុលោមភាពគតិយុត្ត និងបកស្រាយបទប្បញ្ញត្តិផ្លូវការរបស់ស្ថាប័ន។',
      en: 'Drafts institutional statutes, verifies legal compliance across directives, and oversees regulatory codification.',
    },
    mandate: {
      km: [
        'តាក់តែងសេចក្តីព្រាងច្បាប់ អនុក្រឹត្យ និងប្រកាសពាក់ព័ន្ធនឹងវិស័យស្ថាប័ន',
        'ពិនិត្យផ្ទៀងផ្ទាត់ភាពស្របច្បាប់នៃកិច្ចព្រមព្រៀង និងអនុស្សរណៈយោគយល់គ្នា',
        'ផ្តល់ការប្រឹក្សាផ្នែកច្បាប់ជូនគណៈគ្រប់គ្រង និងសាធារណជន',
      ],
      en: [
        'Draft and harmonize institutional decrees, regulations, and statutory directives',
        'Review legal compliance for public agreements and inter-agency memorandums',
        'Provide authoritative legal interpretation and public regulatory guidance',
      ],
    },
    divisions: [
      { km: 'ការិយាល័យតាក់តែងបទប្បញ្ញត្តិ', en: 'Regulatory Drafting Division' },
      { km: 'ការិយាល័យអនុលោមភាពគតិយុត្ត', en: 'Legal Compliance Division' },
      { km: 'ការិយាល័យកិច្ចការសន្ធិសញ្ញា និងកិច្ចព្រមព្រៀង', en: 'Agreements & Arbitration Division' },
    ],
  },
  {
    id: 'dept-policy',
    code: 'DEPT-02',
    name: {
      km: 'នាយកដ្ឋានគោលនយោបាយ និងស្រាវជ្រាវ',
      en: 'Department of Policy & Strategic Research',
    },
    head: {
      id: 'staff-2',
      name: { km: 'លោកបណ្ឌិត កែវ សុភ័ក្រ', en: 'Dr. Keo Sopheak' },
      role: { km: 'ប្រធាននាយកដ្ឋាន', en: 'Director of Policy & Research' },
      email: 'policy@msk-institution.gov.kh',
      tenure: { km: 'បម្រើការងារ ៩ ឆ្នាំ', en: '9 Years Tenure' },
    },
    summary: {
      km: 'សិក្សាស្រាវជ្រាវ វាយតម្លៃផលប៉ះពាល់គោលនយោបាយ និងរៀបចំផែនការយុទ្ធសាស្ត្ររយៈពេលមធ្យម និងវែង។',
      en: 'Conducts empirical policy research, regulatory impact assessments, and multi-year strategic planning.',
    },
    mandate: {
      km: [
        'ផលិតរបាយការណ៍វិភាគគោលនយោបាយសាធារណៈ និងសូចនាករអភិវឌ្ឍន៍ស្ថាប័ន',
        'រៀបចំវេទិកាពិគ្រោះយោបល់ជាមួយអ្នកស្រាវជ្រាវ និងវិស័យឯកជន',
        'តាមដាន និងវាយតម្លៃការអនុវត្តផែនការយុទ្ធសាស្ត្រ ២០២៥–២០២៨',
      ],
      en: [
        'Publish evidence-based public policy studies and institutional impact indicators',
        'Facilitate policy consultations with academic and private sector stakeholders',
        'Monitor milestone attainment for the 2025–2028 Strategic Framework',
      ],
    },
    divisions: [
      { km: 'ការិយាល័យវិភាគគោលនយោបាយ', en: 'Policy Analysis Division' },
      { km: 'ការិយាល័យតាមដាន និងវាយតម្លៃ', en: 'Monitoring & Evaluation Division' },
      { km: 'ការិយាល័យស្ថិតិ និងទិន្នន័យសាធារណៈ', en: 'Public Statistics Division' },
    ],
  },
  {
    id: 'dept-digital',
    code: 'DEPT-03',
    name: {
      km: 'នាយកដ្ឋានបច្ចេកវិទ្យា និងបណ្ណសារឌីជីថល',
      en: 'Department of Digital Governance & Archives',
    },
    head: {
      id: 'staff-3',
      name: { km: 'លោក ហ៊ុន រតនា', en: 'Mr. Hun Ratana' },
      role: { km: 'ប្រធាននាយកដ្ឋាន', en: 'Chief Information & Digital Officer' },
      email: 'digital@msk-institution.gov.kh',
      tenure: { km: 'បម្រើការងារ ៨ ឆ្នាំ', en: '8 Years Tenure' },
    },
    summary: {
      km: 'គ្រប់គ្រងហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល សន្តិសុខសាយប័រ និងប្រព័ន្ធផ្សព្វផ្សាយឯកសារសាធារណៈ។',
      en: 'Operates institutional digital infrastructure, cybersecurity safeguards, and the open public records portal.',
    },
    mandate: {
      km: [
        'ថែទាំ និងអភិវឌ្ឍវិបផតថលព័ត៌មានផ្លូវការ និងបណ្ណសារឯកសារអេឡិចត្រូនិក',
        'ធានាសុវត្ថិភាពទិន្នន័យ និងស្តង់ដារឯកជនភាពប្រព័ន្ធព័ត៌មានស្ថាប័ន',
        'គាំទ្រការផ្លាស់ប្តូរឌីជីថលសម្រាប់ការិយាល័យរដ្ឋបាលថ្នាក់មូលដ្ឋាន',
      ],
      en: [
        'Maintain the official web portal and public electronic archive systems',
        'Enforce institutional cybersecurity and data privacy governance standards',
        'Deploy digital workflow modernization tools across regional offices',
      ],
    },
    divisions: [
      { km: 'ការិយាល័យប្រព័ន្ធព័ត៌មាន និងវិបផតថល', en: 'Web Systems & Portal Division' },
      { km: 'ការិយាល័យសន្តិសុខសាយប័រ', en: 'Information Security Division' },
      { km: 'ការិយាល័យបណ្ណសារឌីជីថល', en: 'Digital Archiving Division' },
    ],
  },
  {
    id: 'dept-admin',
    code: 'DEPT-04',
    name: {
      km: 'នាយកដ្ឋានរដ្ឋបាល ហិរញ្ញវត្ថុ និងទំនាក់ទំនងសាធារណៈ',
      en: 'Department of Administration, Finance & Public Affairs',
    },
    head: {
      id: 'staff-4',
      name: { km: 'លោកស្រី លឹម សុខគា', en: 'Ms. Lim Sokkea' },
      role: { km: 'ប្រធាននាយកដ្ឋាន', en: 'Director of Administration & Finance' },
      email: 'admin@msk-institution.gov.kh',
      tenure: { km: 'បម្រើការងារ ១២ ឆ្នាំ', en: '12 Years Tenure' },
    },
    summary: {
      km: 'សម្របសម្រួលកិច្ចការរដ្ឋបាលទូទៅ ការគ្រប់គ្រងថវិកាប្រកបដោយតម្លាភាព ធនធានមនុស្ស និងទំនាក់ទំនងសាធារណៈ។',
      en: 'Directs transparent budget execution, human resources, procurement oversight, and public communications.',
    },
    mandate: {
      km: [
        'រៀបចំផែនការថវិកាប្រចាំឆ្នាំ និងរបាយការណ៍ហិរញ្ញវត្ថុសាធារណៈ',
        'គ្រប់គ្រងការអភិវឌ្ឍសមត្ថភាពមន្ត្រីរាជការ និងក្រមសីលធម៌វិជ្ជាជីវៈ',
        'ទទួលពាក្យបណ្តឹង តវ៉ា និងសម្របសម្រួលព័ត៌មានជាមួយសារព័ត៌មាន',
      ],
      en: [
        'Prepare annual institutional budgets and audited financial disclosures',
        'Oversee civil service recruitment, professional training, and ethics compliance',
        'Coordinate media relations and public inquiry response channels',
      ],
    },
    divisions: [
      { km: 'ការិយាល័យរដ្ឋបាល និងធនធានមនុស្ស', en: 'Administration & HR Division' },
      { km: 'ការិយាល័យហិរញ្ញវត្ថុ និងលទ្ធកម្ម', en: 'Finance & Procurement Division' },
      { km: 'ការិយាល័យទំនាក់ទំនងសាធារណៈ', en: 'Public Affairs & Press Division' },
    ],
  },
];

export const DOCUMENTS_LIST: InstitutionalDocument[] = [
  {
    id: 'doc-1',
    category: 'laws',
    code: 'LAW-MSK-01/2025',
    publishedDate: '2025-03-14',
    fileSize: '2.4 MB',
    pages: 48,
    title: {
      km: 'អនុក្រឹត្យស្តីពីការរៀបចំ និងការប្រព្រឹត្តទៅរបស់ស្ថាប័ន ម.ស.ក',
      en: 'Sub-Decree on the Organization and Functioning of M.S.K Institution',
    },
    description: {
      km: 'ក្របខ័ណ្ឌគតិយុត្តគោលកំណត់អំពីអាណត្តិ រចនាសម្ព័ន្ធ និងសមត្ថកិច្ចផ្លូវការនៃស្ថាប័ន ម.ស.ក។',
      en: 'Foundational legal statute establishing the mandate, governance council, and regulatory authority of M.S.K Institution.',
    },
    summaryBody: {
      km: 'ឯកសារនេះចែងលម្អិតអំពីជំពូកទាំង ៦ រួមមាន បទប្បញ្ញត្តិទូទៅ សមាសភាពក្រុមប្រឹក្សាភិបាល ភារកិច្ចរបស់នាយកដ្ឋានជំនាញទាំង ៤ និងយន្តការត្រួតពិនិត្យតម្លាភាព។',
      en: 'Comprises six chapters defining institutional autonomy, Governing Council composition, departmental mandates, internal audit standards, and public disclosure duties.',
    },
  },
  {
    id: 'doc-2',
    category: 'policies',
    code: 'POL-MSK-04/2026',
    publishedDate: '2026-06-08',
    fileSize: '1.8 MB',
    pages: 32,
    title: {
      km: 'ក្របខ័ណ្ឌគោលនយោបាយអភិបាលកិច្ចឌីជីថល និងទិន្នន័យបើកចំហ ២០២៦–២០៣០',
      en: 'Digital Governance & Open Public Data Policy Framework 2026–2030',
    },
    description: {
      km: 'គោលការណ៍ណែនាំសម្រាប់ការធ្វើឌីជីថលភាវូបនីយកម្មឯកសារសាធារណៈ និងស្តង់ដារការពារឯកជនភាពទិន្នន័យ។',
      en: 'Strategic policy governing electronic public records, interoperability standards, and citizen data protection.',
    },
    summaryBody: {
      km: 'កំណត់ផែនទីបង្ហាញផ្លូវសម្រាប់ការបោះពុម្ពផ្សាយទិន្នន័យជាទម្រង់បើកចំហ សុវត្ថិភាពប្រព័ន្ធព័ត៌មាន និងការកាត់បន្ថយពេលវេលាផ្តល់សេវា។',
      en: 'Establishes open-data publication timelines, security baselines, and digital service level benchmarks.',
    },
  },
  {
    id: 'doc-3',
    category: 'reports',
    code: 'RPT-MSK-2025-AR',
    publishedDate: '2026-02-20',
    fileSize: '4.1 MB',
    pages: 86,
    title: {
      km: 'របាយការណ៍សមិទ្ធផលប្រចាំឆ្នាំ ២០២៥ និងសវនកម្មហិរញ្ញវត្ថុសាធារណៈ',
      en: 'Annual Institutional Performance & Audited Financial Report 2025',
    },
    description: {
      km: 'របាយការណ៍ផ្លូវការបង្ហាញពីលទ្ធផលការងារតាមនាយកដ្ឋាន ការចំណាយថវិកា និងសូចនាករគុណភាពសេវា។',
      en: 'Comprehensive disclosure of 2025 institutional achievements, budget execution, procurement records, and external audit findings.',
    },
    summaryBody: {
      km: 'បង្ហាញពីការចំណាយថវិកាប្រកបដោយប្រសិទ្ធភាព ៩៨.២% ការដោះស្រាយសំណើសាធារណៈជាង ១២,៤០០ ករណី និងអនុសាសន៍កែលម្អសម្រាប់ឆ្នាំបន្ទាប់។',
      en: 'Details 98.2% budget execution efficiency, over 12,400 public inquiries resolved on schedule, and independent audit certification.',
    },
  },
  {
    id: 'doc-4',
    category: 'guidelines',
    code: 'GDL-MSK-09/2026',
    publishedDate: '2026-09-01',
    fileSize: '1.2 MB',
    pages: 24,
    title: {
      km: 'សៀវភៅណែនាំនីតិវិធីស្នើសុំព័ត៌មានផ្លូវការ និងការដាក់ពាក្យស្នើសុំច្រកចេញចូលតែមួយ',
      en: 'Standard Operating Guidelines for Public Information Requests & Filing',
    },
    description: {
      km: 'សេចក្តីណែនាំជាជំហានៗសម្រាប់ប្រជាពលរដ្ឋ និងអង្គភាពនានាក្នុងការស្នើសុំឯកសារ និងសេវាកម្មផ្លូវការ។',
      en: 'Step-by-step procedural handbook for citizens and organizations submitting regulatory filings or public record requests.',
    },
    summaryBody: {
      km: 'រួមមានទម្រង់បែបបទគំរូ រយៈពេលឆ្លើយតបអតិបរមា ៥ ថ្ងៃធ្វើការ និងបណ្តាញតាមដានស្ថានភាពឯកសារ។',
      en: 'Includes standardized submission checklists, maximum 5-working-day response commitments, and appeal procedures.',
    },
  },
  {
    id: 'doc-5',
    category: 'laws',
    code: 'REG-MSK-12/2026',
    publishedDate: '2026-10-15',
    fileSize: '1.5 MB',
    pages: 19,
    title: {
      km: 'ប្រកាសស្តីពីក្រមសីលធម៌វិជ្ជាជីវៈ និងសុចរិតភាពមន្ត្រីនៃស្ថាប័ន ម.ស.ក',
      en: 'Directive on Professional Ethics & Integrity Standards for M.S.K Personnel',
    },
    description: {
      km: 'បទប្បញ្ញត្តិកំណត់អំពីវិធានការទប់ស្កាត់ទំនាស់ផលប្រយោជន៍ និងការរក្សាភាពស្មោះត្រង់ក្នុងការបំពេញការងារ។',
      en: 'Binding code governing conflict-of-interest disclosures, impartial conduct, and public accountability.',
    },
    summaryBody: {
      km: 'តម្រូវឱ្យមន្ត្រីគ្រប់លំដាប់ថ្នាក់ប្រកាសទំនាស់ផលប្រយោជន៍ និងគោរពគោលការណ៍មិនរើសអើងក្នុងការផ្តល់សេវា។',
      en: 'Mandates annual conflict-of-interest declarations and non-discriminatory service standards across all divisions.',
    },
  },
  {
    id: 'doc-6',
    category: 'publications',
    code: 'PUB-MSK-Q3-2026',
    publishedDate: '2026-11-05',
    fileSize: '3.0 MB',
    pages: 42,
    title: {
      km: 'ព្រឹត្តិបត្រស្រាវជ្រាវអភិបាលកិច្ច និងគោលនយោបាយសាធារណៈ លេខ ១៤',
      en: 'M.S.K Public Governance & Regulatory Review Journal · Issue 14',
    },
    description: {
      km: 'បណ្តុំអត្ថបទវិភាគស៊ីជម្រៅស្តីពីការអភិវឌ្ឍស្ថាប័ន សេដ្ឋកិច្ចឌីជីថល និងតម្លាភាពថវិកាសាធារណៈ។',
      en: 'Quarterly peer-reviewed institutional journal examining administrative reform, digital compliance, and fiscal transparency.',
    },
    summaryBody: {
      km: 'ចងក្រងអត្ថបទស្រាវជ្រាវចំនួន ៦ ដោយអ្នកជំនាញគោលនយោបាយជាតិ និងអន្តរជាតិ។',
      en: 'Features six analytical papers authored by M.S.K policy fellows and visiting governance scholars.',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'activities',
    mediaType: 'photo',
    date: '2026-12-01',
    image: IMAGES.heroBuilding,
    title: {
      km: 'ទីស្នាក់ការកណ្តាលស្ថាប័ន ម.ស.ក រាជធានីភ្នំពេញ',
      en: 'M.S.K Institution Headquarters Plaza, Phnom Penh',
    },
    caption: {
      km: 'អគារទីស្នាក់ការកណ្តាលថ្មី និងបរិវេណផ្លូវការសម្រាប់ទទួលស្វាគមន៍សាធារណជន។',
      en: 'Exterior architectural view of the M.S.K Institution headquarters and public service plaza.',
    },
  },
  {
    id: 'gal-2',
    category: 'meetings',
    mediaType: 'photo',
    date: '2026-11-26',
    image: IMAGES.heroSummit,
    title: {
      km: 'សន្និបាតបូកសរុបការងារប្រចាំឆ្នាំ ២០២៦',
      en: '2026 Annual Institutional Policy Summit',
    },
    caption: {
      km: 'គណៈប្រតិភូ និងមន្ត្រីជំនាញចូលរួមពិនិត្យផែនការយុទ្ធសាស្ត្រអភិបាលកិច្ចឌីជីថល។',
      en: 'Delegates and departmental leaders convened for the annual strategic review.',
    },
  },
  {
    id: 'gal-3',
    category: 'ceremonies',
    mediaType: 'photo',
    date: '2026-11-18',
    image: IMAGES.galleryCeremony,
    title: {
      km: 'ពិធីចុះហត្ថលេខាលើអនុស្សរណៈយោគយល់គ្នា',
      en: 'Cooperation Agreement Signing Ceremony',
    },
    caption: {
      km: 'ថ្នាក់ដឹកនាំស្ថាប័ន ម.ស.ក ចុះហត្ថលេខាលើកិច្ចសហប្រតិបត្តិការបច្ចេកទេសជាមួយដៃគូអន្តរជាតិ។',
      en: 'Official signing of the three-year technical exchange and transparency accord.',
    },
  },
  {
    id: 'gal-4',
    category: 'community',
    mediaType: 'photo',
    date: '2026-10-29',
    image: IMAGES.eventCommunity,
    title: {
      km: 'សិក្ខាសាលាផ្សព្វផ្សាយគោលនយោបាយជូនសហគមន៍',
      en: 'Regional Community Outreach Workshop',
    },
    caption: {
      km: 'ប្រជាពលរដ្ឋ និងតំណាងមូលដ្ឋានចូលរួមពិភាក្សាដោយផ្ទាល់ជាមួយមន្ត្រីស្ថាប័ន ម.ស.ក។',
      en: 'Community leaders participating in an interactive local governance consultation session.',
    },
  },
  {
    id: 'gal-5',
    category: 'activities',
    mediaType: 'photo',
    date: '2026-10-12',
    image: IMAGES.newsGovernance,
    title: {
      km: 'កិច្ចប្រជុំក្រុមការងារបច្ចេកទេសវិភាគទិន្នន័យ',
      en: 'Policy Research & Digital Taskforce Session',
    },
    caption: {
      km: 'ក្រុមអ្នកវិភាគគោលនយោបាយផ្ទៀងផ្ទាត់ទិន្នន័យរបាយការណ៍ប្រចាំត្រីមាស។',
      en: 'Policy analysts reviewing quarterly transparency metrics and regulatory filings.',
    },
  },
  {
    id: 'gal-6',
    category: 'videos',
    mediaType: 'video',
    duration: '04:18',
    date: '2026-11-30',
    image: IMAGES.aboutHall,
    title: {
      km: 'វីដេអូសង្ខេប៖ ចក្ខុវិស័យ និងសមិទ្ធផល ២០២៦ របស់ស្ថាប័ន ម.ស.ក',
      en: 'Video Highlight: M.S.K Institution 2026 Vision & Digital Transformation',
    },
    caption: {
      km: 'បទយកការណ៍ពិសេសបង្ហាញពីដំណើរការកំណែទម្រង់រដ្ឋបាល និងសេវាសាធារណៈទំនើប។',
      en: 'Documentary overview of M.S.K administrative reforms, open archive launch, and citizen services.',
    },
  },
];

export function formatDisplayDate(isoDate: string, lang: Language): string {
  const date = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return isoDate;
  const monthsEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsKm = [
    'មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា',
    'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ',
  ];
  const day = date.getDate();
  const monthIdx = date.getMonth();
  const year = date.getFullYear();
  if (lang === 'km') {
    return `${day} ${monthsKm[monthIdx]} ${year}`;
  }
  return `${monthsEn[monthIdx]} ${day}, ${year}`;
}
