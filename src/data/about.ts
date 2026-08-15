import type { Highlight, Stat } from './types';

export const aboutIntro = {
  eyebrow: 'AI • Public Health • Data Science • Research • Technology',
  headline: 'Building data-driven tools for public health and social impact',
  lede:
    'I work at the intersection of machine learning, public health and applied research — ' +
    'turning epidemiological and field data into models, systems and decisions that reach real communities.',
  paragraphs: [
    'My research centres on machine learning for public health. I led and first-authored a dengue prediction study that combines Random Forest, Extra Trees and a Multilayer Perceptron into an RF–ET–MLP model, trained on 2022–2025 data across all 8 divisions of Bangladesh, reaching an R² of 0.911 for early-warning use.',
    'Alongside research, I build and lead technology products. As Product Lead and Data Strategist at Digital Krishi, I directed a crop-monitoring system serving 2,400+ farmers across 4 regions and helped secure approximately ৳3 crore in funding for expansion. Earlier, at Webcoder IT, I ran 50+ digital campaigns reaching roughly 500,000 users and lifted ROI by 55%.',
    'Impact outside the lab matters just as much. I coordinated finance and field operations for the Bangladesh Red Crescent Society during the 2024 floods, trained 300+ volunteers and helped coordinate aid for around 2,000+ families. In education, I co-created a 1,200-item adaptive question bank for the Suraad E-Learning Platform, and I teach mathematics from basic numeracy through trigonometry to school students and NGO learners.',
  ],
};

/** Verified, quantified outcomes only — every number is drawn from the work below. */
export const stats: Stat[] = [
  { value: 'R² 0.911', label: 'Dengue prediction model', note: 'RF–ET–MLP, 8 divisions' },
  { value: '2,400+', label: 'Farmers served', note: 'Digital Krishi, 4 regions' },
  { value: '300+', label: 'Volunteers trained', note: 'Red Crescent, 2024 floods' },
  { value: '1,200', label: 'Adaptive questions', note: 'Suraad E-Learning' },
];

export const highlights: Highlight[] = [
  {
    id: 'ai-public-health',
    title: 'AI & Public Health Research',
    icon: 'flask',
    body: 'First-author research applying ensemble machine learning to disease forecasting, built on national epidemiological data and designed for early-warning use by public health decision-makers.',
  },
  {
    id: 'data-science',
    title: 'Data Science & Machine Learning',
    icon: 'chart',
    body: 'Ensemble and neural approaches — Random Forest, Extra Trees and MLP — plus large-scale dataset preparation, feature work and model evaluation on real, messy field and health data.',
  },
  {
    id: 'technology',
    title: 'Technology & Product Leadership',
    icon: 'cpu',
    body: 'Product lead for an AgriTech crop-monitoring platform reaching thousands of farmers, setting data strategy and supporting a funding case for regional expansion.',
  },
  {
    id: 'community',
    title: 'Community Impact',
    icon: 'heart',
    body: 'Humanitarian finance and field coordination during the 2024 floods — designing a financial system that improved relief speed and coordination for thousands of affected families.',
  },
  {
    id: 'education',
    title: 'Education & Curriculum Research',
    icon: 'book',
    body: 'Curriculum and assessment research for a national e-learning platform: adaptive question design, English and Mathematics content, and student surveys informing what actually gets built.',
  },
  {
    id: 'leadership',
    title: 'Leadership & Communication',
    icon: 'mic',
    body: 'Founding editor of a youth economics newsletter, debate vice-president and policy coach, and an international STEM collaborator — research communicated to readers, judges and mentors alike.',
  },
];

export const researchFocus: string[] = [
  'Public health analytics',
  'Disease prediction & forecasting',
  'Machine learning & ensemble modelling',
  'Epidemiological data',
  'Health policy',
  'Data-driven decision making',
  'AI for social impact',
];
