import type { SkillGroup, TeachingTrack, TimelineGroup } from './types';

/**
 * EDUCATION — the first block of the résumé timeline.
 *
 * Only the two verified institutions are listed, in SSC → HSC order. Higher
 * education is an explicit, structured placeholder: no university, degree,
 * result, award or date has been supplied, so none is shown. Fill it in here
 * once confirmed and it renders like any other entry.
 */
export const educationGroup: TimelineGroup = {
  id: 'education',
  title: 'Education',
  icon: 'graduation',
  entries: [
    {
      id: 'ssc',
      role: 'Secondary School Certificate (SSC)',
      org: 'Darigachha Islamia High School',
      meta: 'Bogura, Bangladesh',
    },
    {
      id: 'hsc',
      role: 'Higher Secondary Certificate (HSC)',
      org: 'Rajshahi Government City College',
      meta: 'Rajshahi, Bangladesh',
    },
    {
      id: 'higher-education',
      role: 'Higher education',
      org: 'To be confirmed',
      description:
        'No verified institution, degree, result or dates have been supplied, so none are shown. Update this entry in src/data/resume.ts once confirmed.',
      pending: ['Institution', 'Degree / programme', 'Dates', 'Result'],
    },
  ],
};

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * EXPERIENCE / RESEARCH
 *
 * Research, professional and product roles. Roles, organisations and figures
 * are exactly as supplied. `period` is omitted wherever a verified date was not
 * provided — no dates have been inferred.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const experienceGroups: TimelineGroup[] = [
  {
    id: 'research-ai',
    title: 'Research & AI',
    icon: 'flask',
    entries: [
      {
        id: 'dengue-research',
        role: 'Lead AI Researcher & First Author',
        org: 'Independent Public Health Data Science Research Group',
        description:
          'Built an RF–ET–MLP model predicting dengue cases with R² = 0.911, using 2022–2025 data across 8 divisions for early-warning applications.',
        results: ['R² = 0.911', '2022–2025 data', '8 divisions'],
      },
    ],
  },
  {
    id: 'public-health-research',
    title: 'Public Health Research',
    icon: 'pulse',
    entries: [
      {
        id: 'ncph',
        role: 'Research Intern & Dataset Manager',
        org: 'National Center for Public Health',
        description:
          'Led large-scale dataset work for a national public health study, processed research data, and supported research outputs and reporting.',
        results: ['National study', 'Dataset management'],
      },
    ],
  },
  {
    id: 'curriculum-research',
    title: 'Curriculum Research',
    icon: 'book',
    entries: [
      {
        id: 'suraad',
        role: 'Curriculum Researcher & Question Bank Developer',
        org: 'Suraad E-Learning Platform',
        meta: 'Ministry of Education partnership',
        description:
          'Co-created a 1,200-item adaptive question bank, designed English and Mathematics curriculum content, surveyed 500 students, and contributed to a platform with approximately 1,600 users.',
        results: ['1,200-item question bank', '500 students surveyed', '~1,600 platform users'],
      },
    ],
  },
  {
    id: 'technology',
    title: 'Technology',
    icon: 'cpu',
    entries: [
      {
        id: 'digital-krishi',
        role: 'Product Lead & Data Strategist',
        org: 'Digital Krishi — AgriTech Platform',
        description:
          'Led a crop-monitoring system serving 2,400+ farmers across 4 regions and helped secure approximately ৳3 crore in funding for expansion.',
        results: ['2,400+ farmers', '4 regions', '~৳3 crore secured'],
      },
    ],
  },
  {
    id: 'professional',
    title: 'Professional Experience',
    icon: 'briefcase',
    entries: [
      {
        id: 'webcoder',
        role: 'Digital Marketing & Growth Specialist',
        org: 'Webcoder IT',
        description:
          'Managed 50+ campaigns reaching approximately 500,000 users, increased ROI by 55%, and built analytics systems for 8+ clients.',
        results: ['50+ campaigns', '~500,000 users reached', '+55% ROI', '8+ client analytics systems'],
      },
    ],
  },
  {
    id: 'international',
    title: 'International Experience',
    icon: 'globe',
    entries: [
      {
        id: 'nyas',
        role: 'International Project Contributor',
        org: 'The Junior Academy — New York Academy of Sciences',
        description:
          'Selected among the top <10% globally and collaborated across 3 continents to develop STEM solutions and present work to NYAS mentors.',
        results: ['Top <10% globally', '3 continents'],
      },
    ],
  },
];

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * ECA — extracurricular activity, kept deliberately separate from Honors.
 * These are sustained activities and roles; Honors below are awards.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const ecaGroups: TimelineGroup[] = [
  {
    id: 'debate',
    title: 'Debate & Diplomacy',
    icon: 'mic',
    entries: [
      {
        id: 'rgcc-debate',
        role: 'Vice President & Policy Coach',
        org: 'RGCC Debate Society',
        description:
          'Coached 30 debaters, contributed to 4 regional titles and 2 national finals, and organized inter-college competitions and policy forums.',
        results: ['30 debaters coached', '4 regional titles', '2 national finals'],
      },
    ],
  },
  {
    id: 'community-service',
    title: 'Community Service',
    icon: 'heart',
    entries: [
      {
        id: 'bdrcs',
        role: 'Finance & Field Coordinator',
        org: 'Bangladesh Red Crescent Society — Finance & Relief Division',
        description:
          'Built a financial system improving relief coordination and speed; trained 300+ volunteers and coordinated aid for approximately 2,000+ families during the 2024 floods.',
        results: ['300+ volunteers trained', '~2,000+ families', '2024 floods'],
      },
    ],
  },
  {
    id: 'journalism',
    title: 'Journalism',
    icon: 'quill',
    entries: [
      {
        id: 'econedge',
        role: 'Founder & Editor-in-Chief',
        org: 'EconEdge — Youth-Led Economics Newsletter',
        description:
          'Founded a weekly economics newsletter reaching approximately 3,000 readers, wrote 40+ editions, and partnered with 5+ institutions on policy content.',
        results: ['~3,000 readers', '40+ editions', '5+ institutional partners'],
      },
    ],
  },
  {
    id: 'arts',
    title: 'Arts & Publication',
    icon: 'palette',
    entries: [
      {
        id: 'mural',
        role: 'Team Leader / Published Youth Artist',
        org: 'Rajshahi Government City College & Kishore Alo Magazine',
        description:
          'Led an 8-member team producing a 72 × 19 ft mural, reaching approximately 10,000 viewers; work was featured on BTV and published nationally twice.',
        results: ['8-member team', '72 × 19 ft mural', '~10,000 viewers', 'Featured on BTV'],
      },
    ],
  },
  {
    id: 'cultural',
    title: 'Cultural Performance',
    icon: 'music',
    entries: [
      {
        id: 'cultural-program',
        role: 'Performer & Cultural Representative',
        org: 'Darigachha Islamia High School Cultural Program',
        description:
          'Led and participated in 20+ national cultural programs over 5 years, promoting Bengali heritage to approximately 1,000+ yearly audience members.',
        results: ['20+ programs', '5 years', '~1,000+ yearly audience'],
      },
    ],
  },
];

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * HONORS — awards and recognition, kept separate from ECA above.
 *
 * Each award title is split across `role` (the honour) and `org` (the awarding
 * competition) so it uses the same visual hierarchy as the rest of the
 * timeline. Descriptions are the supplied wording; nothing has been added.
 * The Battle of Minds entry appears once, in its strongest form.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const honorsGroup: TimelineGroup = {
  id: 'honors',
  title: 'Honors',
  icon: 'trophy',
  entries: [
    {
      id: 'economics-olympiad',
      role: 'Silver Medalist',
      org: 'Bangladesh Economics Olympiad',
      description: 'Ranked top tier nationally among 1000+ students.',
      results: ['1000+ students'],
    },
    {
      id: 'battle-of-minds',
      role: 'Finalist',
      org: 'Battle of Minds National',
      description:
        'Developed strategic business solutions; selected as a national finalist for innovative pitching among 400 candidates.',
      results: ['National finalist', '400 candidates'],
    },
    {
      id: 'wsdc',
      role: 'National Team Finalist',
      org: 'Bangladesh WSDC',
      description:
        'Ranked among top national debaters; selected for the intensive debate selection camp.',
      results: ['National selection camp'],
    },
    {
      id: 'duke-of-edinburgh',
      role: 'Silver Awardee',
      org: "Duke of Edinburgh's Award",
      description:
        'Completed 100+ hours of community service, physical recreation, and adventurous journeys.',
      results: ['100+ hours'],
    },
    {
      // No further verified detail was supplied, so the entry stays as-is.
      id: 'debate-diplomacy-recognition',
      role: 'Recognized for Top Debate & Diplomacy',
    },
    {
      id: 'john-locke',
      role: 'Silver Prize (2nd)',
      org: 'John Locke Essay Competition',
      description:
        'Placed 2nd globally in the Economics category among 19,000+ entries; judged by Oxford and Princeton faculty.',
      results: ['2nd globally', 'Economics category', '19,000+ entries'],
    },
  ],
};

/**
 * RESUME INTRODUCTION — a professional profile, not a claim of formal titles.
 * Every activity named below appears elsewhere in this file or in the honors
 * list; no role, degree or position has been invented.
 */
export const resumeIntro = {
  identity: 'AI • Public Health • Data Science',
  tagline: 'Research • Technology • Social Impact',
  paragraphs: [
    'Sanjida Akter works across artificial intelligence, public health and data science. Her research applies machine learning to epidemiological data — most recently an RF–ET–MLP ensemble predicting dengue cases with an R² of 0.911 across 8 divisions, built for public-health early warning. Alongside it she has led product and data strategy for an agricultural technology platform, managed datasets for a national public health study, and developed curriculum and assessment content for a national e-learning partnership.',
    'Her wider interests sit at the intersection of economics, quantitative analysis and social impact, pursued through national economics and innovation competitions, debate and diplomacy, youth journalism and community service. Across research, technology and volunteering the through-line is consistent: using evidence and analytical thinking to reach decisions that hold up in practice, directed at problems affecting health, education and livelihoods.',
  ],
};

export const teachingIntro =
  'Mathematics teaching and mentorship delivered through STOIC NGO, Young Engineers and school programmes — ' +
  'structured from foundational numeracy through to higher-level topics for science students.';

export const teachingTracks: TeachingTrack[] = [
  {
    id: 'basic',
    level: 'Basic Mathematics',
    summary: 'Foundational numeracy and early algebraic thinking.',
    topics: [
      'Numbers',
      'Fractions',
      'Ratios',
      'Integers',
      'Algebraic expressions',
      'Basic geometry',
    ],
  },
  {
    id: 'advanced',
    level: 'Advanced Mathematics',
    summary: 'Structure, relationships and geometry for secondary learners.',
    topics: [
      'Sets',
      'Functions',
      'Polynomials',
      'Coordinate geometry',
      'Geometry for science students',
    ],
  },
  {
    id: 'higher',
    level: 'Higher-Level Mathematics',
    summary: 'Abstraction and analytical tools for science-track students.',
    topics: [
      'Sets',
      'Real numbers',
      'Algebraic formulas',
      'Exponents',
      'Logarithms',
      'Trigonometry',
    ],
  },
];

export const teachingPartners = ['STOIC NGO', 'Young Engineers', 'School programmes'];

/**
 * SKILLS — presented as grouped competencies rather than invented proficiency
 * percentages. Every item is traceable to work listed on this page.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'ml',
    title: 'Machine Learning & AI',
    icon: 'cpu',
    skills: [
      'Random Forest',
      'Extra Trees',
      'Multilayer Perceptron (MLP)',
      'Ensemble modelling',
      'Predictive modelling',
      'Model evaluation (R²)',
    ],
  },
  {
    id: 'data',
    title: 'Data Science & Analytics',
    icon: 'chart',
    skills: [
      'Large-scale dataset management',
      'Data preprocessing',
      'Time-series health data',
      'Survey design & analysis',
      'Analytics systems',
      'Data strategy',
    ],
  },
  {
    id: 'health',
    title: 'Public Health & Research',
    icon: 'pulse',
    skills: [
      'Epidemiological data analysis',
      'Disease forecasting',
      'Early-warning systems',
      'Research writing & first authorship',
      'Health policy context',
      'Research reporting',
    ],
  },
  {
    id: 'product',
    title: 'Technology & Product',
    icon: 'briefcase',
    skills: [
      'Product leadership',
      'Crop-monitoring systems',
      'Requirements & roadmap',
      'Campaign & growth analytics',
      'Funding & proposal support',
      'Stakeholder coordination',
    ],
  },
  {
    id: 'education-skills',
    title: 'Education & Curriculum',
    icon: 'book',
    skills: [
      'Curriculum design',
      'Adaptive assessment design',
      'Question bank development',
      'Mathematics instruction',
      'Student needs research',
      'Mentorship',
    ],
  },
  {
    id: 'leadership-skills',
    title: 'Leadership & Communication',
    icon: 'mic',
    skills: [
      'Team leadership',
      'Volunteer training',
      'Field & finance coordination',
      'Editorial writing',
      'Debate & policy coaching',
      'Cross-continent collaboration',
    ],
  },
];
