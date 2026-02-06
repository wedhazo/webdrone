// Type definitions for Cloudflare Pages Functions environment
interface Env {
  PHOTOS_BUCKET: R2Bucket;
}

type PhotoMeta = {
  id: string;
  title: string;
  category: string;
  location: string;
  createdAt: string;
  tags: string[];
  key: string;
  contentType: string;
};
