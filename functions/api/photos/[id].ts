// GET /api/photos/:id → serve image from R2

const CORS = {
  "Access-Control-Allow-Origin": "*",
};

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

export const onRequest: PagesFunction<Env> = async (context) => {
  const { env, params } = context;
  const id = params.id as string;

  // Look up the photo key in metadata
  const metaObj = await env.PHOTOS_BUCKET.get("_meta.json");
  if (!metaObj) {
    return new Response("Not found", { status: 404, headers: CORS });
  }

  const photos: PhotoMeta[] = await metaObj.json();
  const photo = photos.find((p) => p.id === id);

  if (!photo) {
    return new Response("Not found", { status: 404, headers: CORS });
  }

  const obj = await env.PHOTOS_BUCKET.get(photo.key);
  if (!obj) {
    return new Response("File not found", { status: 404, headers: CORS });
  }

  return new Response(obj.body, {
    headers: {
      ...CORS,
      "Content-Type": photo.contentType || "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
};
