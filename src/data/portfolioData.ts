export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  note?: string;
  iconKey:
    | 'google-reviews'
    | 'yelp'
    | 'trustpilot'
    | 'gbp'
    | 'fake-reporting'
    | 'monitoring'
    | 'brand'
    | 'negative-support';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PlatformItem {
  id: string;
  name: string;
  scope: string;
  iconKey: 'google' | 'yelp' | 'trustpilot' | 'gbp';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  credential: string;
  institution: string;
  period: string;
  verified: boolean;
}

export interface ReferenceItem {
  name: string;
  role: string;
  permissionConfirmed: boolean;
}

export type ReviewPlatform =
  | 'Google'
  | 'Yelp'
  | 'Trustpilot'
  | 'Google Business Profile'
  | 'Direct';

/**
 * Editable structure for client testimonials.
 * Current entries have `isSample: true` to illustrate layout only.
 * Replace or remove sample entries and set `isSample: false` when real approved client feedback arrives.
 */
export interface ClientReviewItem {
  id: string;
  isSample: boolean;
  clientName: string;
  roleOrBusiness?: string;
  platform?: ReviewPlatform;
  quote: string;
  date?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  industry?: string;
  description: string;
  services: string[];
  externalUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface SocialLinkItem {
  label: string;
  url: string;
}

export interface PortfolioConfig {
  profile: {
    fullName: string;
    shortMonogram: string;
    title: string;
    location: string;
    /**
     * Replace `null` with a real portrait image path or URL (e.g. "/images/huzaifa.jpg")
     * when a photograph is ready. While `null`, the architectural MHN monogram portrait renders.
     */
    portraitImageUrl: string | null;
    portraitAlt: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
  hero: {
    headline: string;
    supportingText: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  about: {
    kicker: string;
    heading: string;
    leadParagraph: string;
    supportingParagraph: string;
    focusAreas: string[];
    languagesHeading: string;
    languages: string[];
  };
  services: {
    kicker: string;
    heading: string;
    intro: string;
    items: ServiceItem[];
  };
  process: {
    kicker: string;
    heading: string;
    intro: string;
    steps: ProcessStep[];
  };
  platforms: {
    kicker: string;
    heading: string;
    intro: string;
    marqueeLabel: string;
    items: PlatformItem[];
    expertiseHeading: string;
    expertiseAreas: string[];
  };
  experience: {
    kicker: string;
    heading: string;
    items: ExperienceItem[];
  };
  /**
   * Education entries from CV are retained here in editable form and remain hidden
   * until institution and credential names are formally verified.
   */
  education: {
    showSection: boolean;
    heading: string;
    items: EducationItem[];
  };
  /**
   * Professional reference is retained here in editable form and remains hidden
   * until explicit permission to publish is confirmed. Private contact info is omitted.
   */
  reference: {
    showSection: boolean;
    heading: string;
    item: ReferenceItem;
  };
  reviews: {
    kicker: string;
    heading: string;
    introStatement: string;
    sampleNotice: string;
    futureReadyNote: string;
    platformContexts: {
      platform: ReviewPlatform;
      context: string;
    }[];
    items: ClientReviewItem[];
  };
  projects: {
    kicker: string;
    heading: string;
    futureReadyMessage: string;
    futureReadyNote: string;
    frameworkColumns: {
      label: string;
      detail: string;
    }[];
    items: ProjectItem[];
  };
  contact: {
    kicker: string;
    heading: string;
    supportingText: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    location: string;
    /** Populate only once WhatsApp link is confirmed */
    whatsappHref: string | null;
    /** Populate only with verified public profile URLs */
    socials: SocialLinkItem[];
  };
}

export const portfolioData: PortfolioConfig = {
  profile: {
    fullName: 'Muhammad Huzaifa Nawaz',
    shortMonogram: 'MHN',
    title: 'Online Reputation Management Expert',
    location: 'Safora Goth, Karachi',
    portraitImageUrl: null, // Signature monogram design confirmed; picture file stays at public/huzaifa.webp
    portraitAlt: 'Portrait of Muhammad Huzaifa Nawaz, Online Reputation Management Expert',
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Experience', href: '#experience' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    headline: 'Your Online Reputation. Managed with Care.',
    supportingText:
      'I help businesses build trust online through review management, reputation monitoring and Google Business Profile support.',
    primaryCtaLabel: 'Explore My Services',
    primaryCtaHref: '#services',
    secondaryCtaLabel: 'Get in Touch',
    secondaryCtaHref: '#contact',
  },
  about: {
    kicker: 'About',
    heading: 'A Little About Me',
    leadParagraph:
      'I am a dedicated and results-driven Online Reputation Management professional with experience in managing and improving businesses’ online presence, specializing in Google Business Profile management, negative review support, reputation monitoring, and customer trust building.',
    supportingParagraph:
      'I am passionate about helping businesses maintain a positive online image, strengthen their credibility, and build long-term customer relationships through effective digital reputation strategies.',
    focusAreas: [
      'Online Reputation Management',
      'Google Business Profile Oversight',
      'Negative Review Support',
      'Customer Trust & Credibility',
    ],
    languagesHeading: 'Languages',
    languages: ['English', 'German', 'Spanish'],
  },
  services: {
    kicker: 'Services',
    heading: 'How I Can Help',
    intro:
      'Practical, policy-aligned reputation support designed to protect credibility and encourage lasting customer confidence.',
    items: [
      {
        id: 'google-reviews',
        title: 'Google Reviews Management',
        description:
          'Structured oversight of your Google customer reviews, supporting timely, professional responses and consistent feedback workflows.',
        iconKey: 'google-reviews',
      },
      {
        id: 'yelp-reviews',
        title: 'Yelp Reviews Management',
        description:
          'Attentive monitoring and clear, measured review communication aligned with Yelp community expectations and customer care.',
        iconKey: 'yelp',
      },
      {
        id: 'trustpilot-reviews',
        title: 'Trustpilot Reviews Management',
        description:
          'Ongoing management of Trustpilot feedback channels to uphold transparency and strengthen buyer confidence.',
        iconKey: 'trustpilot',
      },
      {
        id: 'gbp-management',
        title: 'Google Business Profile Management',
        description:
          'Careful maintenance of profile details, listing accuracy, and customer review engagement so your business presents reliably in search.',
        iconKey: 'gbp',
      },
      {
        id: 'fake-review-reporting',
        title: 'Fake Review Reporting',
        description:
          'Thorough identification and structured reporting of fake and policy-violating reviews.',
        note: 'All flags and removal outcomes remain subject to each platform’s policies and independent review decisions.',
        iconKey: 'fake-reporting',
      },
      {
        id: 'reputation-monitoring',
        title: 'Reputation Monitoring & Analysis',
        description:
          'Continuous tracking of customer sentiment, rating patterns, and emerging review activity to keep you informed and responsive.',
        iconKey: 'monitoring',
      },
      {
        id: 'brand-reputation',
        title: 'Brand Reputation Management',
        description:
          'Cohesive digital reputation strategies built to safeguard brand perception, reinforce credibility, and sustain a positive online image.',
        iconKey: 'brand',
      },
      {
        id: 'negative-review-support',
        title: 'Negative Review Support',
        description:
          'Calm, constructive handling guidance for critical feedback, focused on de-escalation, policy-compliant review removal requests, and protecting customer relationships.',
        iconKey: 'negative-support',
      },
    ],
  },
  process: {
    kicker: 'Methodology',
    heading: 'A Clear, Thoughtful Process',
    intro:
      'Every business context is distinct. My workflow follows three measured stages tailored to your current digital footprint.',
    steps: [
      {
        number: '01',
        title: 'Understand',
        description:
          'Review your current public presence, audit existing feedback across key platforms, and understand the specific reputation concerns affecting your business.',
      },
      {
        number: '02',
        title: 'Plan',
        description:
          'Establish a clear, policy-compliant roadmap covering Google Business Profile care, response tone, monitoring cadence, and review flagging where appropriate.',
      },
      {
        number: '03',
        title: 'Manage',
        description:
          'Provide steady ongoing oversight, monitor incoming reviews, address concerns thoughtfully, and support consistent brand credibility over time.',
      },
    ],
  },
  platforms: {
    kicker: 'Ecosystem',
    heading: 'Platforms I Work With',
    intro:
      'Focused hands-on experience supporting businesses across the review channels customers consult first.',
    marqueeLabel: 'Review Platforms Supported',
    items: [
      {
        id: 'google',
        name: 'Google',
        scope: 'Search & Customer Reviews',
        iconKey: 'google',
      },
      {
        id: 'yelp',
        name: 'Yelp',
        scope: 'Local Business Feedback',
        iconKey: 'yelp',
      },
      {
        id: 'trustpilot',
        name: 'Trustpilot',
        scope: 'Verified Brand Reviews',
        iconKey: 'trustpilot',
      },
      {
        id: 'gbp',
        name: 'Google Business Profile',
        scope: 'Listing & Profile Care',
        iconKey: 'gbp',
      },
    ],
    expertiseHeading: 'Core Expertise',
    expertiseAreas: [
      'Online Reputation Management (ORM)',
      'Google Reviews Management',
      'Yelp Reviews Management',
      'Trustpilot Reviews Management',
      'Negative Review Support',
      'Fake Review Reporting',
      'Google Business Profile Management',
      'Review Monitoring & Analysis',
      'Brand Reputation Management',
    ],
  },
  experience: {
    kicker: 'Background',
    heading: 'Professional Experience',
    items: [
      {
        id: 'drs-senior-orm',
        role: 'Senior Online Reputation Management Specialist',
        organization: 'Digital Reputation Solutions',
        period: '2024–2026',
        summary:
          'Assisted in managing business online reputations and digital presence.',
        highlights: [
          'Supported Google Business Profile management and review monitoring.',
          'Helped identify fake and policy-violating customer reviews.',
          'Assisted in maintaining a positive brand image and customer trust.',
        ],
      },
      {
        id: 'freelance-orm',
        role: 'Online Reputation Management Specialist',
        organization: 'Freelance',
        period: '2023–2026',
        summary:
          'Managed and improved businesses’ online reputation and digital presence.',
        highlights: [
          'Assisted businesses with Google Business Profile management.',
          'Provided support for reporting fake and policy-violating reviews.',
          'Helped businesses build customer trust and maintain a positive online image.',
          'Communicated with international clients and provided reputation management solutions.',
        ],
      },
    ],
  },
  education: {
    showSection: false,
    heading: 'Education',
    items: [
      {
        id: 'uok-bachelor',
        credential: 'Bachelor of Online Reputation',
        institution: 'University of Karachi',
        period: '2020–2024',
        verified: false,
      },
      {
        id: 'white-house-school',
        credential: 'Excellence in Academy',
        institution: 'White House School',
        period: '2015–2018',
        verified: false,
      },
    ],
  },
  reference: {
    showSection: false,
    heading: 'Professional Reference',
    item: {
      name: 'Sidra Khan',
      role: 'Business Development Manager',
      permissionConfirmed: false,
    },
  },
  reviews: {
    kicker: 'Client Feedback',
    heading: 'What Clients Say',
    introStatement:
      'Trust is built through real experiences. Genuine client feedback will be featured here as it becomes available.',
    sampleNotice:
      'Preview cards below are clearly labelled as sample reviews to demonstrate the upcoming testimonial layout and will be replaced once verified client feedback is provided.',
    futureReadyNote:
      'No fabricated scores or unverified claims—only authentic client feedback with consent.',
    platformContexts: [
      {
        platform: 'Google',
        context: 'Google reviews and Google Business Profile collaboration feedback.',
      },
      {
        platform: 'Yelp',
        context: 'Yelp review communication and local reputation support notes.',
      },
      {
        platform: 'Trustpilot',
        context: 'Brand reputation and Trustpilot review stewardship experiences.',
      },
    ],
    items: [
      {
        id: 'sample-review-1',
        isSample: true,
        clientName: 'Sample Client',
        roleOrBusiness: 'Service Business (Sample Layout)',
        platform: 'Google',
        quote:
          'Consistent monitoring and thoughtful, professional review responses helped our team maintain an organized and welcoming Google Business Profile.',
      },
      {
        id: 'sample-review-2',
        isSample: true,
        clientName: 'Sample Client',
        roleOrBusiness: 'Online Retail Brand (Sample Layout)',
        platform: 'Trustpilot',
        quote:
          'Having clear guidance on handling critical feedback and reporting policy-violating reviews gave us a calm, reliable process for protecting brand credibility.',
      },
      {
        id: 'sample-review-3',
        isSample: true,
        clientName: 'Sample Client',
        roleOrBusiness: 'Local Practice (Sample Layout)',
        platform: 'Yelp',
        quote:
          'Attentive oversight across our Yelp and Google listings kept customer communication timely and aligned with platform standards.',
      },
      {
        id: 'sample-review-4',
        isSample: true,
        clientName: 'Sample Client',
        roleOrBusiness: 'Regional Clinic (Sample Layout)',
        platform: 'Google Business Profile',
        quote:
          'Keeping profile details accurate and responding calmly to customer feedback helped strengthen our local credibility over time.',
      },
    ],
  },
  projects: {
    kicker: 'Case Archive',
    heading: 'Selected Projects',
    futureReadyMessage:
      'A closer look at the work. Project examples and relevant case studies will be added here as they become available.',
    futureReadyNote:
      'Each future entry will document verified scope, platforms covered, and practical reputation support without disclosing confidential client information.',
    frameworkColumns: [
      {
        label: 'Scope & Context',
        detail: 'Industry overview, platform footprint, and specific reputation priorities.',
      },
      {
        label: 'Services Provided',
        detail: 'Profile stewardship, monitoring cadence, response support, and policy reporting.',
      },
      {
        label: 'Documentation',
        detail: 'Published strictly with client approval and verified public materials.',
      },
    ],
    items: [],
  },
  contact: {
    kicker: 'Contact',
    heading: "Let's Build a Stronger Online Reputation.",
    supportingText:
      'Have a question or need support with your online reputation? Get in touch.',
    phoneDisplay: '03358016888',
    phoneHref: 'tel:03358016888',
    email: 'huzaifanawaz679@gmail.com',
    emailHref: 'mailto:huzaifanawaz679@gmail.com',
    location: 'Safora Goth, Karachi',
    whatsappHref: null,
    socials: [],
  },
};
