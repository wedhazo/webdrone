export type Category =
  | "Cinematic"
  | "FPV"
  | "Real Estate"
  | "Nature"
  | "Cities"
  | "History";

export type Video = {
  id: string;
  title: string;
  description: string;
  category: Category;
  location: string;
  droneModel: string;
  durationSec: number;
  createdAt: string;
  thumbnailUrl: string;
  videoUrl: string;
  tags: string[];
  creatorId: string;
  views: number;
  likes: number;
};

export type Photo = {
  id: string;
  title: string;
  category: Category;
  location: string;
  createdAt: string;
  imageUrl: string;
  tags: string[];
};

export type Creator = {
  id: string;
  name: string;
  bio: string;
  location: string;
  avatarUrl: string;
  followers: number;
  uploads: number;
};
