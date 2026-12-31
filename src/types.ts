export type PageId =
  | 'home'
  | 'about'
  | 'our-work'
  | 'our-journey'
  | 'leadership'
  | 'updates'
  | 'gallery'
  | 'crowdfunding'
  | 'contact';

export type Language = 'en' | 'ta';

export interface GalleryItem {
  id: string;
  title: string;
  category: "Women's Empowerment" | 'Youth & Learning' | 'Healthcare' | 'Community & Lakes';
  image: string;
  caption?: string;
}

export interface UpdateItem {
  id: string;
  title: string;
  category: "Women's Empowerment" | 'Youth & Education' | 'Healthcare' | 'Water & Environment' | "Women's Health";
  date: string;
  summary: string;
  linkText: string;
  targetPage: PageId;
  image: string;
  tintBg: string;
  badgeBg: string;
  linkColor: string;
}

export interface TrusteeItem {
  id: string;
  role: string;
  name: string;
  bio: string;
  image: string;
  cardBg: string;
  badgeBg: string;
  badgeText: string;
}
