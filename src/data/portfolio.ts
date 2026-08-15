import type { Achievement, PortfolioCategory, PortfolioItem } from './types';

export const categories: Array<'All' | PortfolioCategory> = [
  'All',
  'Research',
  'AI / ML',
  'Public Health',
  'Data Science',
  'Technology',
  'Education',
  'Leadership',
];

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * FEATURED RESEARCH
 *
 * Only the verified facts are stated: the RF–ET–MLP model, 2022–2025 data,
 * 8 divisions, R² = 0.911 and the early-warning application.
 * No DOI, journal, publication status, co-authors, dataset URL or publication
 * date has been supplied — so none is shown. Add them here when verified.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const featuredResearch = {
  title: 'Machine Learning-Based Dengue Prediction for Public Health Early Warning',
  role: 'Lead AI Researcher & First Author',
  org: 'Independent Public Health Data Science Research Group',
  summary:
    'An ensemble approach to forecasting dengue case counts, built to support public health early-warning decisions rather than retrospective description.',
  points: [
    'RF–ET–MLP model combining Random Forest, Extra Trees and a Multilayer Perceptron.',
    'Trained on 2022–2025 data spanning 8 divisions.',
    'Achieved R² = 0.911 on the prediction task.',
    'Designed for public-health early-warning applications.',
  ],
  facts: [
    { label: 'Model', value: 'RF–ET–MLP' },
    { label: 'Data', value: '2022–2025' },
    { label: 'Coverage', value: '8 divisions' },
    { label: 'Accuracy', value: 'R² = 0.911' },
  ],
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'dengue-prediction',
    title: 'Machine Learning-Based Dengue Prediction for Public Health Early Warning',
    org: 'Independent Public Health Data Science Research Group',
    categories: ['Research', 'AI / ML', 'Public Health', 'Data Science'],
    description:
      'First-author research building an ensemble model to forecast dengue cases from multi-year national data, aimed at early-warning use by public health decision-makers.',
    keyResult: 'R² = 0.911 across 8 divisions',
    methods: ['Random Forest', 'Extra Trees', 'MLP', 'Ensemble modelling'],
    year: '2022–2025 data',
    icon: 'flask',
    featured: true,
  },
  {
    id: 'ncph-dataset',
    title: 'National Public Health Study — Dataset Programme',
    org: 'National Center for Public Health',
    categories: ['Research', 'Public Health', 'Data Science'],
    description:
      'Led large-scale dataset work for a national public health study: processing research data and supporting research outputs and reporting as Research Intern & Dataset Manager.',
    keyResult: 'Large-scale national dataset delivered',
    methods: ['Dataset management', 'Data processing', 'Research reporting'],
    icon: 'pulse',
  },
  {
    id: 'digital-krishi',
    title: 'Digital Krishi — Crop Monitoring Platform',
    org: 'AgriTech platform · Product Lead & Data Strategist',
    categories: ['Technology', 'Data Science', 'Leadership'],
    description:
      'Led a crop-monitoring system for smallholder farmers, owning product direction and data strategy, and supporting the funding case for regional expansion.',
    keyResult: '2,400+ farmers across 4 regions; ~৳3 crore secured',
    methods: ['Product leadership', 'Data strategy', 'Crop monitoring'],
    icon: 'cpu',
  },
  {
    id: 'suraad',
    title: 'Suraad Adaptive Question Bank & Curriculum',
    org: 'Suraad E-Learning Platform · Ministry of Education partnership',
    categories: ['Education', 'Research', 'Data Science'],
    description:
      'Co-created an adaptive question bank and designed English and Mathematics curriculum content, grounded in a survey of student needs.',
    keyResult: '1,200 items; 500 students surveyed; ~1,600 platform users',
    methods: ['Adaptive assessment', 'Curriculum design', 'Survey research'],
    icon: 'book',
  },
  {
    id: 'bdrcs-finance',
    title: 'Flood Relief Finance & Coordination System',
    org: 'Bangladesh Red Crescent Society — Finance & Relief Division',
    categories: ['Leadership', 'Public Health'],
    description:
      'Built a financial system that improved the speed and coordination of relief operations during the 2024 floods, alongside volunteer training and field coordination.',
    keyResult: '300+ volunteers trained; aid for ~2,000+ families',
    methods: ['Financial systems', 'Field coordination', 'Volunteer training'],
    year: '2024',
    icon: 'heart',
  },
  {
    id: 'webcoder-analytics',
    title: 'Growth Analytics & Campaign Systems',
    org: 'Webcoder IT · Digital Marketing & Growth Specialist',
    categories: ['Data Science', 'Technology'],
    description:
      'Ran a large campaign portfolio and built the analytics systems clients used to measure and improve performance.',
    keyResult: '50+ campaigns, ~500,000 users reached, +55% ROI',
    methods: ['Campaign analytics', 'Performance measurement', 'Reporting systems'],
    icon: 'chart',
  },
  {
    id: 'nyas',
    title: 'International STEM Collaboration',
    org: 'The Junior Academy — New York Academy of Sciences',
    categories: ['Research', 'Leadership', 'Education'],
    description:
      'Selected among the top <10% globally, collaborating across 3 continents to develop STEM solutions and present the work to NYAS mentors.',
    keyResult: 'Top <10% globally; 3-continent team',
    methods: ['STEM problem solving', 'Remote collaboration', 'Research presentation'],
    icon: 'globe',
  },
  {
    id: 'econedge',
    title: 'EconEdge — Youth-Led Economics Newsletter',
    org: 'Founder & Editor-in-Chief',
    categories: ['Leadership', 'Education'],
    description:
      'Founded and edited a weekly economics newsletter translating policy and economic analysis for a young readership, with institutional partnerships on policy content.',
    keyResult: '~3,000 readers; 40+ editions; 5+ partners',
    methods: ['Editorial direction', 'Policy writing', 'Partnerships'],
    icon: 'quill',
  },
  {
    id: 'stoic-teaching',
    title: 'Mathematics Teaching & Mentorship Programme',
    org: 'STOIC NGO · Young Engineers · School programmes',
    categories: ['Education', 'Leadership'],
    description:
      'Structured mathematics instruction across three levels — from numbers, fractions and basic geometry up to logarithms and trigonometry for science-track students.',
    keyResult: 'Three-tier curriculum from numeracy to trigonometry',
    methods: ['Curriculum sequencing', 'Classroom instruction', 'Mentorship'],
    icon: 'graduation',
  },
  {
    id: 'rgcc-debate',
    title: 'Debate Coaching & Policy Forums',
    org: 'RGCC Debate Society · Vice President & Policy Coach',
    categories: ['Leadership', 'Education'],
    description:
      'Coached a competitive debate squad and organised inter-college competitions and policy forums.',
    keyResult: '30 debaters coached; 4 regional titles; 2 national finals',
    methods: ['Policy coaching', 'Event organisation', 'Argumentation'],
    icon: 'mic',
  },
  {
    id: 'mural',
    title: 'Large-Scale Public Mural',
    org: 'Rajshahi Government City College · Kishore Alo Magazine',
    categories: ['Leadership'],
    description:
      'Led an 8-member team producing a 72 × 19 ft mural; the work was featured on BTV and published nationally twice.',
    keyResult: '~10,000 viewers; national publication ×2',
    methods: ['Team leadership', 'Project delivery'],
    icon: 'palette',
  },
  {
    id: 'cultural',
    title: 'National Cultural Programme Performances',
    org: 'Darigachha Islamia High School Cultural Program',
    categories: ['Leadership'],
    description:
      'Led and performed in national cultural programmes over five years, representing and promoting Bengali heritage.',
    keyResult: '20+ programmes; ~1,000+ yearly audience',
    methods: ['Performance', 'Cultural representation'],
    icon: 'music',
  },
];

/** ECA / honours framed as measurable outcomes, never as membership lists. */
export const achievements: Achievement[] = [
  {
    id: 'eca-debate',
    title: 'Debate',
    org: 'RGCC Debate Society',
    icon: 'mic',
    outcome:
      'Coached 30 debaters and contributed to 4 regional titles and 2 national finals as Vice President and Policy Coach.',
    tags: ['Coaching', 'Policy', 'Competition'],
  },
  {
    id: 'eca-international',
    title: 'International STEM Collaboration',
    org: 'The Junior Academy — NYAS',
    icon: 'globe',
    outcome:
      'Selected among the top <10% globally and collaborated across 3 continents, presenting STEM solutions to NYAS mentors.',
    tags: ['Global top <10%', '3 continents', 'STEM'],
  },
  {
    id: 'eca-journalism',
    title: 'Journalism',
    org: 'EconEdge',
    icon: 'quill',
    outcome:
      'Founded a weekly economics newsletter reaching ~3,000 readers across 40+ editions, with 5+ institutional partnerships.',
    tags: ['Founder', 'Editorial', 'Economics'],
  },
  {
    id: 'eca-arts',
    title: 'Arts & National Publication',
    org: 'RGCC · Kishore Alo Magazine',
    icon: 'palette',
    outcome:
      'Led an 8-member team on a 72 × 19 ft mural seen by ~10,000 viewers; featured on BTV and published nationally twice.',
    tags: ['Team lead', 'Public art', 'BTV feature'],
  },
  {
    id: 'eca-volunteer',
    title: 'Volunteer Service',
    org: 'Bangladesh Red Crescent Society',
    icon: 'heart',
    outcome:
      'Trained 300+ volunteers and coordinated relief for approximately 2,000+ families during the 2024 floods.',
    tags: ['Humanitarian', 'Field ops', '2024 floods'],
  },
  {
    id: 'eca-cultural',
    title: 'Cultural Performance',
    org: 'Darigachha Islamia High School',
    icon: 'music',
    outcome:
      'Led and participated in 20+ national cultural programmes over 5 years, reaching ~1,000+ audience members yearly.',
    tags: ['5 years', 'Bengali heritage', 'National stage'],
  },
  {
    id: 'eca-teaching',
    title: 'Teaching & Mentorship',
    org: 'STOIC NGO · Young Engineers',
    icon: 'graduation',
    outcome:
      'Teaches a three-tier mathematics curriculum spanning basic numeracy, advanced topics and higher-level mathematics for science students.',
    tags: ['Mathematics', 'NGO', 'Mentorship'],
  },
  {
    id: 'eca-leadership',
    title: 'Leadership',
    org: 'Digital Krishi · Suraad · EconEdge',
    icon: 'briefcase',
    outcome:
      'Led product, curriculum and editorial teams — from a platform serving 2,400+ farmers to a 1,200-item national question bank.',
    tags: ['Product', 'Curriculum', 'Editorial'],
  },
];
