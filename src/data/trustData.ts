import { GalleryItem, TrusteeItem, UpdateItem } from '../types';

export const PHOTOS = {
  tailoring:
    'https://upload.wikimedia.org/wikipedia/commons/5/51/Sewing_machines_in_India.jpg',
  artisan:
    'https://images.pexels.com/photos/28382914/pexels-photo-28382914.jpeg?auto=compress&cs=tinysrgb&w=900',
  medicalCamp: '/healthcare-camp.jpg',
  womensHealth: '/maternal-care.jpg',
  learningCentre:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Activity_0.jpg/960px-Activity_0.jpg',
  youthStudent:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/21st_March_WORLD_FORESTRY_DAY_Save_forest_save_environment.jpg/960px-21st_March_WORLD_FORESTRY_DAY_Save_forest_save_environment.jpg',
  youthSports:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/%22Aakanksha_2019%22.jpg/960px-%22Aakanksha_2019%22.jpg',
  lakeRestoration:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Central_Veinthaan_Kulam_Panorama_Tirunelveli_Apr22_A7C_01848-49.jpg/960px-Central_Veinthaan_Kulam_Panorama_Tirunelveli_Apr22_A7C_01848-49.jpg',
  saplingDrive:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Afforestation_at_Kanakakunnu.jpg/960px-Afforestation_at_Kanakakunnu.jpg',
  shgCircle: '/women-empowerment.jpg',
  reliefBoxes:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/02AgriculturalFieldworks%26Kanchipuram%26TN.jpg/960px-02AgriculturalFieldworks%26Kanchipuram%26TN.jpg',
  heroCommunity:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Adyar-Tholkappiya-Poonga-Park-Chennai-India-5.jpg/960px-Adyar-Tholkappiya-Poonga-Park-Chennai-India-5.jpg',
  trustee1:
    'https://images.pexels.com/photos/7920188/pexels-photo-7920188.jpeg?auto=compress&cs=tinysrgb&w=700',
  trustee2:
    'https://upload.wikimedia.org/wikipedia/commons/5/58/Anooshanand.jpg',
  trustee3:
    'https://upload.wikimedia.org/wikipedia/commons/f/fa/ACS_Arunkumar.jpg',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Tailoring & Enterprise Workshop',
    category: "Women's Empowerment",
    image: PHOTOS.tailoring,
  },
  {
    id: 'g2',
    title: 'Artisan Craft & Packaging',
    category: "Women's Empowerment",
    image: PHOTOS.artisan,
  },
  {
    id: 'g3',
    title: 'Community Learning Centre',
    category: 'Youth & Learning',
    image: PHOTOS.learningCentre,
  },
  {
    id: 'g4',
    title: 'Youth Sports & Confidence',
    category: 'Youth & Learning',
    image: PHOTOS.youthSports,
  },
  {
    id: 'g5',
    title: 'Neighbourhood Medical Camp',
    category: 'Healthcare',
    image: PHOTOS.medicalCamp,
  },
  {
    id: 'g6',
    title: "Women's Health & Wellness",
    category: 'Healthcare',
    image: PHOTOS.womensHealth,
  },
  {
    id: 'g7',
    title: 'Puduthangal Lake Restoration',
    category: 'Community & Lakes',
    image: PHOTOS.lakeRestoration,
  },
  {
    id: 'g8',
    title: 'Sapling Plantation Drive',
    category: 'Community & Lakes',
    image: PHOTOS.saplingDrive,
  },
  {
    id: 'g9',
    title: 'SHG Community Circle',
    category: "Women's Empowerment",
    image: PHOTOS.shgCircle,
  },
];

export const UPDATE_ITEMS: UpdateItem[] = [
  {
    id: 'u1',
    title: 'SHG Enterprise & Savings Workshop',
    category: "Women's Empowerment",
    date: '[Date Placeholder]',
    summary:
      'Neighbourhood self-help groups gathered to review micro-enterprise bookkeeping and plan upcoming tailoring and craft exhibitions.',
    linkText: 'Read About SHG Work',
    targetPage: 'our-work',
    image: PHOTOS.shgCircle,
    tintBg: 'bg-[#FDECEF]',
    badgeBg: 'bg-[#C8282D] text-white',
    linkColor: 'text-[#C8282D]',
  },
  {
    id: 'u2',
    title: 'Weekend Mentorship & Study Hub',
    category: 'Youth & Education',
    date: '[Date Placeholder]',
    summary:
      'Volunteer educators hosted career guidance and exam readiness sessions for high school and college students in Tambaram.',
    linkText: 'Explore Youth Programmes',
    targetPage: 'our-work',
    image: PHOTOS.learningCentre,
    tintBg: 'bg-[#FFF2E6]',
    badgeBg: 'bg-[#C85A17] text-white',
    linkColor: 'text-[#C85A17]',
  },
  {
    id: 'u3',
    title: 'Free Neighbourhood Medical & Eye Camp',
    category: 'Healthcare',
    date: '[Date Placeholder]',
    summary:
      'Families received general health check-ups, vision screenings, and referral support from partner clinicians and 5FALLS volunteers.',
    linkText: 'View Healthcare Initiatives',
    targetPage: 'our-work',
    image: PHOTOS.medicalCamp,
    tintBg: 'bg-[#E6F5F3]',
    badgeBg: 'bg-[#007B83] text-white',
    linkColor: 'text-[#007B83]',
  },
  {
    id: 'u4',
    title: 'Puduthangal Lake Sapling Drive',
    category: 'Water & Environment',
    date: '[Date Placeholder]',
    summary:
      'Local residents and volunteers joined hands for morning bund cleaning and native sapling planting along Puduthangal Lake.',
    linkText: 'See Restoration Work',
    targetPage: 'our-work',
    image: PHOTOS.lakeRestoration,
    tintBg: 'bg-[#F3F0FA]',
    badgeBg: 'bg-[#2D3250] text-white',
    linkColor: 'text-[#2D3250]',
  },
  {
    id: 'u5',
    title: 'Artisan Packaging & Market Readiness',
    category: "Women's Empowerment",
    date: '[Date Placeholder]',
    summary:
      'Women artisans completed hands-on training in quality finishing and product packaging for local community fairs.',
    linkText: 'Support Artisan Toolkits',
    targetPage: 'crowdfunding',
    image: PHOTOS.tailoring,
    tintBg: 'bg-[#F3F0FA]',
    badgeBg: 'bg-[#C8282D] text-white',
    linkColor: 'text-[#2D3250]',
  },
  {
    id: 'u6',
    title: 'Maternal & Wellness Counseling Circle',
    category: "Women's Health",
    date: '[Date Placeholder]',
    summary:
      'Community health workers held a supportive session on preventive wellness, nutrition, and confidential survivor care.',
    linkText: 'Learn About Health Care',
    targetPage: 'our-work',
    image: PHOTOS.womensHealth,
    tintBg: 'bg-[#FDECEF]',
    badgeBg: 'bg-[#C8282D] text-white',
    linkColor: 'text-[#C8282D]',
  },
];

export const TRUSTEES: TrusteeItem[] = [
  {
    id: 't1',
    role: 'Managing Trustee / Chairperson',
    name: '[Chairperson Name Placeholder]',
    bio: "[Biography Placeholder: Guiding 5FALLS's women's empowerment vision, SHG network growth, and community partnerships across Tamil Nadu.]",
    image: PHOTOS.trustee1,
    cardBg: 'bg-[#FDECEF]',
    badgeBg: 'bg-[#C8282D]',
    badgeText: 'text-white',
  },
  {
    id: 't2',
    role: 'Programme Director',
    name: '[Programme Director Name Placeholder]',
    bio: '[Biography Placeholder: Overseeing field operations across vocational training, youth mentorship, and neighbourhood medical camps.]',
    image: PHOTOS.trustee2,
    cardBg: 'bg-[#E6F5F3]',
    badgeBg: 'bg-[#007B83]',
    badgeText: 'text-white',
  },
  {
    id: 't3',
    role: 'Trustee & Advisor',
    name: '[Trustee Name Placeholder]',
    bio: '[Biography Placeholder: Supporting governance, financial transparency, and community ecological initiatives including lake stewardship.]',
    image: PHOTOS.trustee3,
    cardBg: 'bg-[#F3F0FA]',
    badgeBg: 'bg-white border border-gray-200',
    badgeText: 'text-[#2D3250]',
  },
];
