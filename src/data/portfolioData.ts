export interface ServiceItem {
  number: string;
  name: string;
  description: string;
  highlights: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
}

export interface FeaturedProject {
  number: string;
  category: string;
  name: string;
  description: string;
  liveUrl: string;
  col1TopImage: string;
  col1BottomImage: string;
  col2TallImage: string;
  col2Fit?: 'cover' | 'contain';
}

export interface ArchiveProject {
  number: string;
  category: string;
  name: string;
  description: string;
  liveUrl: string;
  thumbnail: string;
  thumbnailFit?: 'cover' | 'contain';
  thumbnailBg?: string;
}

export const PROFILE = {
  fullName: 'Youssef Bahaa',
  firstName: 'youssef',
  role: 'Marketing Executive & AI Specialist',
  tagline:
    'a marketing executive & ai specialist turning insights into 1m+ content and ai-assisted campaigns',
  aboutBio:
    "I'm Youssef Bahaa, a Marketing Executive & AI Specialist based in Cairo with hands-on experience in social media content, short-form video reaching over 1M views, and strategic content planning. Skilled in market research, brand positioning, and AI-assisted creative production using tools like Higgsfield, I work closely with designers, moderators, and clients to build standout campaigns. Let's create something extraordinary together!",
  location: 'Cairo, Egypt',
  email: 'Youssefbahaa85@gmail.com',
  phoneDisplay: '+20 111 726 4166',
  phoneHref: 'tel:+201117264166',
  whatsappUrl: 'https://wa.me/201117264166',
  linkedinUrl: 'https://www.linkedin.com/in/youssef-bahaa-3a0478144/',
  instagramUrl: 'https://www.instagram.com/youssef.bahaa99/?hl=en',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100008835992985',
  cvUrl: '/assets/aistudio/_YoussefBahaa_CV__06373381.pdf',
  heroPortrait: '/assets/aistudio/d266a583-4458-447a-8ab8-32c693a5fa6d_3319d786.png',
  secondaryPortrait: 'https://youssefbahaa.vercel.app/images/youssef.jpg',
};

export interface MarqueeVideo {
  id: string;
  title: string;
  category: string;
  src: string;
  poster: string;
  driveUrl: string;
  format: 'split' | 'vertical';
  row: 1 | 2;
}

export const MARQUEE_DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1fTV3bxW0HT4N17DpD4oXJBVlahJJK973';

export const MARQUEE_VIDEOS: MarqueeVideo[] = [
  // Row 1 (moves RIGHT on scroll)
  {
    id: 'changing_car',
    title: 'Changing Car',
    category: 'Before / After',
    src: '/assets/marquee/changing_car.mp4',
    poster: '/assets/marquee/changing_car.jpg',
    driveUrl: 'https://drive.google.com/file/d/1GXw5h76eT6ZKvvu0zQV3o8UvUTPgdGEF/view',
    format: 'split',
    row: 1,
  },
  {
    id: 'car_1',
    title: 'AI Character — Shot 01',
    category: 'AI Character Video',
    src: '/assets/marquee/car_1.mp4',
    poster: '/assets/marquee/car_1.jpg',
    driveUrl: 'https://drive.google.com/file/d/1BOeb0DoGsErT4O9HMDqPL3I5c-wXLC7v/view',
    format: 'vertical',
    row: 1,
  },
  {
    id: 'woman_coffee',
    title: 'Outdoor Coffee Scene',
    category: 'Before / After',
    src: '/assets/marquee/woman_coffee.mp4',
    poster: '/assets/marquee/woman_coffee.jpg',
    driveUrl: 'https://drive.google.com/file/d/1URG3HW0b9wlIwlavhxAMtCGDxlRQGD2H/view',
    format: 'split',
    row: 1,
  },
  {
    id: 'villa_1',
    title: 'Villa Transition',
    category: 'Before / After',
    src: '/assets/marquee/villa_1.mp4',
    poster: '/assets/marquee/villa_1.jpg',
    driveUrl: 'https://drive.google.com/file/d/1-GhX6Blwhphl6iI0obwy7XnJL3KXJF17/view',
    format: 'vertical',
    row: 1,
  },
  {
    id: 'removing_paper',
    title: 'Removing Paper Shot',
    category: 'Before / After',
    src: '/assets/marquee/removing_paper.mp4',
    poster: '/assets/marquee/removing_paper.jpg',
    driveUrl: 'https://drive.google.com/file/d/1afym_1gYumbAAZz-WpE5ZVa_GBIBxtc4/view',
    format: 'split',
    row: 1,
  },
  {
    id: 'car_2',
    title: 'AI Character — Shot 02',
    category: 'AI Character Video',
    src: '/assets/marquee/car_2.mp4',
    poster: '/assets/marquee/car_2.jpg',
    driveUrl: 'https://drive.google.com/file/d/1QatuLH3VsyRvBWdAmMnHJAiNujjj_oWl/view',
    format: 'vertical',
    row: 1,
  },
  {
    id: 'interior_after',
    title: 'Interior Finishing — After',
    category: 'Before / After',
    src: '/assets/marquee/interior_after.mp4',
    poster: '/assets/marquee/interior_after.jpg',
    driveUrl: 'https://drive.google.com/file/d/15bvvj6OmCIsov_WgUUzQeSRO1I-SPAcP/view',
    format: 'vertical',
    row: 1,
  },
  {
    id: 'location_after',
    title: 'Location Swap — After',
    category: 'Before / After',
    src: '/assets/marquee/location_after.mp4',
    poster: '/assets/marquee/location_after.jpg',
    driveUrl: 'https://drive.google.com/file/d/1MX3_N5GXJeekXLOyNI05axGKj1TKGMoJ/view',
    format: 'vertical',
    row: 1,
  },

  // Row 2 (moves LEFT on scroll)
  {
    id: 'security_shot',
    title: 'Security Shot',
    category: 'Before / After',
    src: '/assets/marquee/security_shot.mp4',
    poster: '/assets/marquee/security_shot.jpg',
    driveUrl: 'https://drive.google.com/file/d/17qIQd-Eeckd1BGePMPdrqGg3nRdqn42X/view',
    format: 'split',
    row: 2,
  },
  {
    id: 'full_video',
    title: 'Full AI Commercial Reel',
    category: 'Full Video',
    src: '/assets/marquee/full_video.mp4',
    poster: '/assets/marquee/full_video.jpg',
    driveUrl: 'https://drive.google.com/file/d/171pQodVM6ZLMWCZJ0TWTT82a2duNaIps/view',
    format: 'vertical',
    row: 2,
  },
  {
    id: 'remove_sunglasses',
    title: 'Remove Sunglasses',
    category: 'Before / After',
    src: '/assets/marquee/remove_sunglasses.mp4',
    poster: '/assets/marquee/remove_sunglasses.jpg',
    driveUrl: 'https://drive.google.com/file/d/1dq1ZqnsosX2dUC6pnkUKYcWx6KYyuOKP/view',
    format: 'split',
    row: 2,
  },
  {
    id: 'villa_2',
    title: 'Plaza Transition',
    category: 'Before / After',
    src: '/assets/marquee/villa_2.mp4',
    poster: '/assets/marquee/villa_2.jpg',
    driveUrl: 'https://drive.google.com/file/d/1H08zc3djjPhJv-UEg4QL9BOC7YAvFgvI/view',
    format: 'vertical',
    row: 2,
  },
  {
    id: 'car_3',
    title: 'AI Character — Shot 03',
    category: 'AI Character Video',
    src: '/assets/marquee/car_3.mp4',
    poster: '/assets/marquee/car_3.jpg',
    driveUrl: 'https://drive.google.com/file/d/1OGCRVc3R2M5pD-PDjvzxJuf7JRGUwi6X/view',
    format: 'vertical',
    row: 2,
  },
  {
    id: 'interior_before',
    title: 'Interior Finishing — Before',
    category: 'Before / After',
    src: '/assets/marquee/interior_before.mp4',
    poster: '/assets/marquee/interior_before.jpg',
    driveUrl: 'https://drive.google.com/file/d/1NIL1mDjvYcDOurpABvsC-rfUuoMjOVjI/view',
    format: 'vertical',
    row: 2,
  },
  {
    id: 'location_before',
    title: 'Location Swap — Before',
    category: 'Before / After',
    src: '/assets/marquee/location_before.mp4',
    poster: '/assets/marquee/location_before.jpg',
    driveUrl: 'https://drive.google.com/file/d/1BdYkRJnQrMEk9DXE174y3pG0vpFdNqlb/view',
    format: 'vertical',
    row: 2,
  },
];

export const ABOUT_CORNER_OBJECTS = {
  topLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  bottomLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  topRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  bottomRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'AI Specialist',
    description:
      'Write creative scripts and content ideas for digital marketing campaigns. Use AI tools, including Higgsfield, to create images and videos and test creative directions before final production.',
    highlights: ['Creative Scripts', 'Higgsfield AI Video & Images', 'Creative Direction Testing'],
  },
  {
    number: '02',
    name: 'Brand Strategy',
    description:
      "Defining the brand's unique market positioning, architecture, and tone of voice to build cohesive systems that align creative direction with commercial growth.",
    highlights: ['Positioning', 'Brand Architecture', 'Tone of Voice'],
  },
  {
    number: '03',
    name: 'Research & Insights',
    description:
      'Conducting qualitative and quantitative marketing research, competitor audits, surveys, and focus groups to uncover the core human truth behind every campaign.',
    highlights: ['Competitor Audits', 'Focus Groups', 'Consumer Behavior'],
  },
  {
    number: '04',
    name: 'Campaign Planning',
    description:
      'Translating audience insights into integrated communication plans, actionable creative briefs, and full go-to-market campaigns built for measurable impact.',
    highlights: ['Creative Briefs', 'Communication Strategy', 'Go-To-Market'],
  },
  {
    number: '05',
    name: 'Content & Media',
    description:
      'Designing structured content calendars, persuasive copywriting, and short-form video strategies across multiple pages that drive 500K–1M+ views.',
    highlights: ['Short-Form Video', 'Copywriting', 'Content Calendars'],
  },
  {
    number: '06',
    name: 'Account & Execution',
    description:
      'Managing client relationships end-to-end, collaborating with designers and moderators, auditing creative output, and tracking campaign KPIs from concept to delivery.',
    highlights: ['Client Management', 'KPI Tracking', 'Output Auditing'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'State-A',
    role: 'Marketing Executive & AI Specialist',
    period: 'Oct 2026 – Present',
    summary:
      'Responsible for developing and improving 12–15 pages, writing creative scripts and campaign ideas, and using AI tools including Higgsfield to create images and videos and test creative directions before final production.',
  },
  {
    company: 'Target Digital Solutions',
    role: 'Content Creator',
    period: 'Jun 2025 – Feb 2026',
    summary:
      'Managed 8 pages publishing 15–20 posts daily under tight deadlines. Produced short-form videos reaching 500K+ weekly and ~3 videos/month passing 1M views while building monthly content calendars.',
  },
  {
    company: 'Povo Studios',
    role: 'Research & Digital Marketing Executive',
    period: 'May 2025 – Aug 2025',
    summary:
      'Researched markets and competitors to define target audiences and key drivers, prepared insight reports to guide campaign planning, and worked directly with clients.',
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    number: '01',
    category: 'Graduation Campaign',
    name: 'Card 181',
    description:
      'Integrated consumer protection awareness campaign from the Faculty of Mass Communication, Cairo University — billboards, print cards, and activations.',
    liveUrl:
      'https://drive.google.com/drive/folders/1MwiGJKRN01liR9vCnt3zgdc4Ht2Kg86k?usp=sharing',
    col1TopImage: '/src/assets/drive/card181_cover.png',
    col1BottomImage: '/src/assets/drive/card181_mockup1.png',
    col2TallImage: '/src/assets/drive/card181_billboard.png',
    col2Fit: 'cover',
  },
  {
    number: '02',
    category: 'Brand Identity & Campaign',
    name: 'Half n Half',
    description:
      'Developed the complete brand identity, OOH street billboards, flyers, and dual-concept campaign messaging.',
    liveUrl:
      'https://drive.google.com/drive/folders/11bH1pmCSw_89KWAskMcH41UAANiKFyKD?usp=sharing',
    col1TopImage: '/src/assets/drive/halfnhalf_campaign.png',
    col1BottomImage: '/src/assets/drive/halfnhalf_flyers.png',
    col2TallImage: '/src/assets/drive/halfnhalf_street.png',
    col2Fit: 'cover',
  },
  {
    number: '03',
    category: 'Agency Portfolio · 100K → 180K',
    name: 'Laqtat Sport',
    description:
      'Sports content creation & digital strategy at Target Digital Solutions — scaled audience from 100K to 180K in 4 months with 1.1M+ viral reels.',
    liveUrl:
      'https://drive.google.com/drive/folders/1R_6HXmx6rS8az7XT3lzTIBFOOKAY6Yue',
    col1TopImage: '/src/assets/drive/laqtat_page_1.jpg',
    col1BottomImage: '/src/assets/drive/laqtat_page_2.jpg',
    col2TallImage: '/src/assets/drive/laqtat_page_3.jpg',
    col2Fit: 'contain',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    number: '04',
    category: 'Audience Analysis',
    name: 'Molto vs Domty',
    description:
      'Competitor benchmarking via surveys and focus groups extracting actionable market positioning insights.',
    liveUrl:
      'https://drive.google.com/drive/folders/1WAgbFa5jmhUnBGsBmms9dmb9ft3t-ow2?usp=sharing',
    thumbnail: '/src/assets/drive/molto_cover.png',
    thumbnailFit: 'cover',
  },
  {
    number: '05',
    category: 'Perception Study',
    name: 'Indomie Crisis',
    description:
      'Analyzed brand image during a market crisis, measured perception shifts, and built an insight-led recovery strategy.',
    liveUrl:
      'https://drive.google.com/drive/folders/1GRDc4gOJXCQ3H3B7VId47IWTAwKKyEZ_?usp=sharing',
    thumbnail: '/src/assets/drive/indomie_cover.png',
    thumbnailFit: 'cover',
  },
  {
    number: '06',
    category: 'Brand Identity',
    name: 'Doroub – Brand Identity',
    description:
      'Led full brand development from naming to visual identity guidelines and strategic brand direction.',
    liveUrl:
      'https://drive.google.com/drive/folders/1Rv6oXbAJkE-e90EXfYcSZ2Gmhb-DB1Vf?usp=sharing',
    thumbnail: 'https://youssefbahaa.vercel.app/images/typeface1.svg',
    thumbnailFit: 'contain',
    thumbnailBg: 'bg-[#F2EFE9]',
  },
  {
    number: '07',
    category: 'Branding & Campaign',
    name: 'Cera Carob',
    description:
      'Developed a culturally relevant brand identity and campaign strategy defining tone of voice, messaging, and storytelling.',
    liveUrl:
      'https://drive.google.com/drive/folders/1HcKmU2pSISs3imgeQwv5_dUwVtPGtVM9?usp=sharing',
    thumbnail: 'https://youssefbahaa.vercel.app/images/cera.png',
    thumbnailFit: 'contain',
    thumbnailBg: 'bg-[#17181c]',
  },
  {
    number: '08',
    category: 'Heritage Campaign',
    name: 'Al-Doha – الضحى',
    description:
      'Crafted a culturally resonant campaign and brand strategy combining Egyptian heritage storytelling with modern relevance.',
    liveUrl:
      'https://drive.google.com/drive/folders/1IqAdszggzA8HI-Xp_hSHiRFROrRWWWVc?usp=sharing',
    thumbnail: 'https://youssefbahaa.vercel.app/images/el-doha.png',
    thumbnailFit: 'contain',
    thumbnailBg: 'bg-[#17181c]',
  },
];
