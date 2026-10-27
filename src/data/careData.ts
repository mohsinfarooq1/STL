import { CaseStudy, Testimonial, ServiceItem, QAStat } from '../types';

export const CONTACT_INFO = {
  mobile: '07738549752',
  mobileFormatted: '07738 549752',
  email: 'miicare@outlook.com',
  address: 'Suite 8, Earl Business Centre, Dowry Street, Oldham, OL8 2PF',
  cqcLocationId: '1-9038273112',
  cqcRating: 'Good',
  cqcUrl: 'https://www.cqc.org.uk/location/1-9038273112/resources',
};

export const QA_STATS: QAStat[] = [
  {
    metric: 'Satisfaction & Recommendation',
    value: '100%',
    subtext: 'People we support and their families would recommend Support to Lead',
    source: 'Annual Quality Assurance Survey',
  },
  {
    metric: 'Kindness, Dignity & Respect',
    value: '100%',
    subtext: 'Agreed staff always listen, respect privacy, and treat them with compassion',
    source: 'Annual Quality Assurance Survey',
  },
  {
    metric: 'Familiar & Dedicated Staff',
    value: '100%',
    subtext: 'Permanent familiar teams and staff matched and suited to each person we support',
    source: 'Staff Continuity Standard',
  },
  {
    metric: 'Specialised Training Completion',
    value: '100%',
    subtext: 'Frontline care team successfully completed all specialist care training modules relevant to their roles',
    source: 'Advanced Care Competency Standards',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'stomp-medication-reduction',
    title: 'Putting STOMP into Practice: Safe Medication Reduction',
    tagline: 'Supporting individuals to safely step down long-term psychotropic medications with clinical oversight.',
    category: 'STOMP & Medication',
    initials: 'STOMP Initiative',
    heroImage: '/src/assets/images/hero_care_support_1793106360617.jpg',
    problem: {
      summary: 'Individuals had been prescribed long-term psychotropic medications over many years without a structured reduction plan, leading to daytime tiredness and limited spontaneous engagement.',
      details: [
        'Long-term routine medication was impacting alertness and active choice in daily life.',
        'National STOMP guidance advocates proactive clinical reviews to avoid unnecessary medication for people with learning disabilities.',
        'Families and the care team wanted to explore whether individuals could safely step down with proper monitoring.'
      ]
    },
    solution: {
      summary: 'Support to Lead initiated collaborative medication reviews, partnering with psychiatrists, Learning Disability Nurses, families, and core staff.',
      details: [
        'Introduced gradual, staged step-down plans with detailed daily observational logs.',
        'Maintained ongoing clinical oversight with the psychiatrist and Learning Disability Nurse at each review milestone.',
        'Reviewed PRN protocols in partnership with families, safely discontinuing unnecessary medications.',
        'Provided frontline carers with proactive Positive Behavioural Support (PBS) and sensory engagement techniques.'
      ],
      multidisciplinaryTeam: ['Learning Disability Nurse', 'Consultant Psychiatrist', 'STL Clinical Lead', 'Family Members', 'Core Support Team']
    },
    results: {
      summary: 'Individuals have safely and successfully discontinued long-term medications, experiencing renewed energy, focus, and happiness.',
      keyOutcomes: [
        'Successful step-down and discontinuation with zero resurgence in distress.',
        'Noticeable increase in daytime alertness, communication, and smiling participation.',
        'Proved that person-centred understanding and consistency reduce reliance on medication.'
      ],
      quote: {
        text: 'This was achieved through partnership working between the individuals, their families, staff teams and health professionals, with the person’s wellbeing at the centre throughout.',
        author: 'Registered Management Team',
        role: 'Quality Assurance Review'
      }
    }
  },
  {
    id: 'hydrotherapy-dignified-showering',
    title: 'Breaking Barriers to Hydrotherapy & Dignified Living',
    tagline: 'Overcoming home physical barriers to deliver mobility, exercise, and dignified care at Oldham Leisure Centre.',
    category: 'Community & Leisure',
    initials: 'Oldham Leisure Initiative',
    heroImage: '/src/assets/images/case_study_swimming_1793106362137.jpg',
    problem: {
      summary: 'A person we support who uses a wheelchair lacked suitable showering facilities at home, having to rely on strip washes, while awaiting delayed local authority reviews for extra funding.',
      details: [
        'Home bathroom constraints made hoisted showering unsafe, compromising comfort and dignity.',
        'Hydrotherapy had been recommended by a physiotherapist to improve joint mobility, but review delays threatened progress.',
        'The individual faced muscle stiffness and limited community leisure opportunities.'
      ]
    },
    solution: {
      summary: 'Support to Lead flexibly adapted existing support hours and partnered with local leisure facilities to find an immediate solution.',
      details: [
        'Identified accessible hoist facilities at Oldham Leisure Centre for dignified, warm showers.',
        'Collaborated with the NHS Learning Disability Physiotherapy Team to establish a weekly water-exercise routine.',
        'Organised trained familiar support workers and accessible transport to support every visit.',
        'Coordinated rotas around pool timetables to ensure consistent attendance.'
      ],
      multidisciplinaryTeam: ['NHS Learning Disability Physiotherapist', 'Oldham Leisure Centre Staff', 'Support to Lead Team', 'Family Carer']
    },
    results: {
      summary: 'The individual now enjoys weekly swimming sessions and dignified showering, gaining noticeable mobility and balance.',
      keyOutcomes: [
        'Dignified hoisted showering restored in a modern, fully accessible environment.',
        'Measurable improvements in physical mobility and joint flexibility.',
        'Transformed waiting time into a joyful, weekly social and fitness routine.'
      ],
      quote: {
        text: 'We do not want individuals to miss out while waiting for reviews. We find creative ways to make positive outcomes happen safely and promptly.',
        author: 'Care Coordinator',
        role: 'Support to Lead Team'
      }
    }
  },
  {
    id: 'coproduced-communication-dictionaries',
    title: 'Co-Produced Communication Dictionaries & Living Profiles',
    tagline: 'Creating practical, picture-based communication tools and pain profiles so every voice is clearly heard.',
    category: 'Communication & Voice',
    initials: 'Communication Profiles',
    heroImage: '/src/assets/images/case_study_community_1793106380981.jpg',
    problem: {
      summary: 'Complex legacy documents made it hard for staff to quickly understand individual non-verbal cues, expressions of pain, or daily preferences.',
      details: [
        'One individual had an unwieldy 79-page document that was difficult to reference during fast-paced routines.',
        'Another individual with visual impairment and pain needed clearer ways for staff to detect comfort and distress.',
        'Generalised approaches risked carers making assumptions instead of supporting genuine autonomy.'
      ]
    },
    solution: {
      summary: 'Support to Lead co-produced clear, practical communication dictionaries and tailored pain profiles alongside families and specialists.',
      details: [
        'Streamlined documents into intuitive visual guides with real photos of the person, familiar staff, and everyday choices.',
        'Partnered with families and Speech & Language Therapy (SALT) to create tactile objects-of-reference and pain indicators.',
        'Made communication a regular focus in team meetings so carers continuously update living profiles.',
        'Maintained weekly check-ins with family to review coordination and updates.'
      ],
      multidisciplinaryTeam: ['Speech & Language Therapy (SALT)', 'Learning Disability Nurse', 'Family Members', 'Frontline Carers']
    },
    results: {
      summary: 'Carers and health teams easily interpret subtle gestures and preferences, supporting everyday independence.',
      keyOutcomes: [
        'Individuals make real, informed daily choices over meals, activities, and routines.',
        'Families reported high confidence and reassuring improvements in communication.',
        'Clearer documentation ensures every carer provides consistent, empathetic support.'
      ],
      quote: {
        text: 'Effective communication starts with understanding the person. We co-produce plans with people, rather than creating plans about them.',
        author: 'Registered Manager',
        role: 'Accessible Communication Standard'
      }
    }
  },
  {
    id: 'cultural-identity-language-matching',
    title: 'Celebrating Cultural Identity & Language Matching',
    tagline: 'Matching staff language skills (Urdu, Punjabi, Bangla) and tailoring culturally familiar menus and celebration rotas.',
    category: 'Cultural Identity & Family',
    initials: 'Cultural Inclusion',
    heroImage: '/src/assets/images/team_support_lead_1793106362864.jpg',
    problem: {
      summary: 'People we support and family carers from diverse backgrounds in Oldham previously encountered English-only communication and standard menus that overlooked cultural identity.',
      details: [
        'Language differences during reviews created anxiety for family carers speaking Urdu, Punjabi, or Bangla.',
        'Generic meals did not reflect preferred culinary heritage or traditional foods.',
        'Religious celebrations and prayer schedules required thoughtful coordination.'
      ]
    },
    solution: {
      summary: 'Recruited locally to build culturally competent, bilingual care teams that honour identity and personal faith.',
      details: [
        'Built dedicated teams with fluent Urdu and Punjabi speakers for people who prefer those languages.',
        'Introduced a bilingual Bengali-speaking key worker for a Bangla-speaking primary carer, arranging interpreters for reviews.',
        'Co-designed personalised menu planners celebrating traditional home-cooked meals alongside balanced nutrition.',
        'Adjusted shift rotas to accommodate prayer times, Ramadan fasting, and Eid celebrations.'
      ],
      multidisciplinaryTeam: ['Bilingual Support Staff', 'Family Members', 'Nutritional Lead', 'Care Coordinators']
    },
    results: {
      summary: 'Families feel fully heard and valued, fostering deep trust and cultural belonging.',
      keyOutcomes: [
        'Seamless communication during healthcare reviews and everyday visits.',
        'Culturally familiar meals prepared with care, dignity, and nutritional balance.',
        '100% of surveyed families agree management is respectful, empathetic, and approachable.'
      ],
      quote: {
        text: 'The care provided by the staff team is excellent. Staff are very attentive and person centered for Hajjarah, and I feel comfortable leaving Hajjarah in their care. Support to Lead has given me peace of mind.',
        author: 'Kulsoom Bibi',
        role: 'Family Member'
      }
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-ikhlaq',
    quote: 'The support I receive from Support to Lead has completely transformed my life. I now feel confident going out into my community and doing things I never thought possible.',
    author: 'Ikhlaq Hussain',
    role: 'Person We Support',
    category: 'Person We Support',
    verifiedSource: 'Annual Quality Assurance Survey',
    rating: 5,
  },
  {
    id: 't-kulsoom',
    quote: 'The care provided by the staff team is excellent. Staff are very attentive and person centered for Hajjarah, and I feel comfortable leaving Hajjarah in their care. Support to Lead has given me peace of mind.',
    author: 'Kulsoom Bibi',
    role: 'Family Member',
    category: 'Family Member',
    verifiedSource: 'Annual Quality Assurance Survey',
    rating: 5,
  },
  {
    id: 't-qa-client',
    quote: 'I really like that they always listen to me and adjust to what it is I need. I am in control of my own support.',
    author: 'Person We Support',
    role: 'Person We Support',
    category: 'Person We Support',
    verifiedSource: 'Annual Quality Assurance Survey',
    rating: 5,
  },
  {
    id: 't-qa-family',
    quote: 'Management is very respectful, highly empathetic and approachable. When any concern arises, they listen immediately and make real positive changes.',
    author: 'Family Carer',
    role: 'Family Member',
    category: 'Family Member',
    verifiedSource: 'Annual Quality Assurance Survey',
    rating: 5,
  },
  {
    id: 't-staff-routine',
    quote: 'Whenever I have any problems either my house routine, my kids, and my job, my organisation helps me. Management gives workers flexibility so staff can work with dedication and without pressure.',
    author: 'Support Worker',
    role: 'Support Worker',
    category: 'Care Staff',
    verifiedSource: 'Annual Quality Assurance Survey',
    rating: 5,
  },
  {
    id: 't-staff-learning',
    quote: 'I’m proud to be learning and doing things I never expected to do in my life. Management is helpful with staff in trainings, and we get refresher courses regularly to update our knowledge.',
    author: 'Support Worker',
    role: 'Support Worker',
    category: 'Care Staff',
    verifiedSource: 'Annual Quality Assurance Survey',
    rating: 5,
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'personal-care',
    title: 'Personal Care',
    shortDesc: 'Dignified, respectful support with daily living activities including washing, dressing, and personal hygiene.',
    fullDesc: 'We provide compassionate, respectful personal care tailored to individual preferences, gender choices, and cultural backgrounds. Our trained, familiar staff assist with bathing, dressing, grooming, and personal care while preserving dignity, privacy, and comfort.',
    features: [
      'Discreet assistance with washing, bathing, and dressing',
      'Gender-specific support worker allocation upon request',
      'Moving and handling with certified equipment and trained staff',
      'Skin integrity and comfort support',
      'Support with personal grooming and oral health'
    ],
    iconName: 'HeartHandshake',
    suitableFor: 'Adults needing dignified assistance in their home'
  },
  {
    id: 'community-support',
    title: 'Community Support',
    shortDesc: 'Helping people engage with their local community, attend appointments, and pursue social activities.',
    fullDesc: 'True community inclusion means enabling people to participate in activities they love. We develop bespoke activity profiles based on individual passions—whether visiting cafes, swimming at Oldham Leisure Centre, going to the gym, or seeing family.',
    features: [
      'Activity profiles built around personal interests',
      'Accompanied healthcare and social appointments',
      'Access to sports, leisure centres, and clubs',
      'Confidence building for public transport and travel',
      'Shopping, budgeting, and social outings'
    ],
    iconName: 'Users',
    suitableFor: 'People aiming to build confidence and enjoy active community life'
  },
  {
    id: 'supported-living',
    title: 'Supported Living',
    shortDesc: 'Flexible support within the home environment, promoting independence and a genuine sense of belonging.',
    fullDesc: 'Our supported living services enable individuals with learning disabilities or autism to live in their own homes. We support tenants with tenancy routines, cooking, domestic skills, and daily choices with dedicated 1:1 or 2:1 support.',
    features: [
      'Permanent familiar teams matched and suited to each person',
      'Support with meal planning, domestic routines, and budgeting',
      'Assistance with tenancy maintenance and household bills',
      'Overnight waking night or sleep-in support where required',
      'Close partnership with families and social workers'
    ],
    iconName: 'Home',
    suitableFor: 'Adults with learning disabilities or autism living in tenancies'
  },
  {
    id: 'care-planning',
    title: 'Care Planning',
    shortDesc: 'Collaborative, person-centred care plans developed with the people we support, families, and professionals.',
    fullDesc: 'We believe plans should be created with people, not about them. Our care planning incorporates living communication dictionaries, pictorial Easy Read formats, dietary preferences, and clear goals that keep the person’s voice at the centre.',
    features: [
      'Co-produced living communication dictionaries and pain profiles',
      'Regular reviews with families and social workers',
      'Accessible information standard formats (Easy Read, symbols, bilingual)',
      'Positive Behavioural Support (PBS) frameworks',
      'Transparent goal setting and progress reviews'
    ],
    iconName: 'ClipboardList',
    suitableFor: 'Anyone seeking tailored support designed around their wishes'
  },
  {
    id: 'safeguarding',
    title: 'Safeguarding',
    shortDesc: 'Robust safeguarding practices ensuring every individual is safe, respected, autonomous, and protected.',
    fullDesc: 'Safeguarding is embedded in our daily culture. We operate an open, transparent environment where concerns are listened to and acted upon promptly. With 24/7 management support, safety and human rights always come first.',
    features: [
      'Human rights and dignity-first culture',
      '24/7 registered management on-call escalation system',
      'Duty of candour and prompt, open communication with families',
      'Regular safeguarding refresher training for all care staff',
      'Rigorous infection prevention and control practices'
    ],
    iconName: 'ShieldCheck',
    suitableFor: 'Ensuring safe, regulated care adhering to CQC standards'
  },
  {
    id: 'specialist-support',
    title: 'Specialist Support',
    shortDesc: 'Experienced support for individuals with learning disabilities, dysphagia, enteral feeding, and complex needs.',
    fullDesc: 'Led by our dedicated Clinical Lead, we deliver specialized clinical packages. From dysphagia fluid management to enteral tube feeding with clinical oversight, we ensure staff competencies are assessed and signed off through practical observation.',
    features: [
      'Clinical Lead oversight for clinical protocols and competencies',
      'Enteral tube feeding administration and pump monitoring',
      'Dysphagia support following speech and language therapy guidelines',
      'STOMP medication management and safe handling',
      'Support for individuals with sensory impairments'
    ],
    iconName: 'Stethoscope',
    suitableFor: 'People with complex healthcare conditions and high dependency'
  }
];

export const CORE_VALUES = [
  {
    id: 'people-first',
    title: 'Put People First',
    subtitle: 'Every individual deserves to live life on their own terms.',
    description: 'We listen deeply to each person’s wishes, cultural identity, and aspirations. Support is tailored to what matters to them.',
    icon: 'Heart'
  },
  {
    id: 'dignity-respect',
    title: 'Kindness, Dignity & Respect',
    subtitle: 'Treating everyone with compassion.',
    description: 'From personal care to community trips, we protect privacy and human dignity. 100% of surveyed families confirmed staff always treat their loved ones with utmost respect.',
    icon: 'Sparkles'
  },
  {
    id: 'autonomy-choice',
    title: 'Promote Choice & Autonomy',
    subtitle: 'Empowering people to make decisions.',
    description: 'We develop living communication dictionaries so people can exercise true choice over food, clothing, activities, and daily routines.',
    icon: 'Compass'
  },
  {
    id: 'transparency-learning',
    title: 'Be Transparent & Keep Learning',
    subtitle: 'An open culture where feedback drives real change.',
    description: 'We view feedback and concerns as valuable opportunities to reflect, learn, and strengthen our support.',
    icon: 'MessageSquareText'
  }
];
