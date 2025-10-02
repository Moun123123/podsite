export type Episode = {
  id: string;
  title: string;
  description: string;
  publishedDate: string;
  duration: string;
  imageUrl: string;
  audioUrl: string;
  showNotes: string;
};

export type Host = {
  id: string;
  name: string;
  bio: string;
  imageUrl: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
};