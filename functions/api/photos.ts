// GET  /api/photos  → list all uploaded photos
// POST /api/photos  → upload a new photo

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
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

async function getMeta(bucket: R2Bucket): Promise<PhotoMeta[]> {
  const obj = await bucket.get("_meta.json");
  if (!obj) return [];
  return obj.json();
}

async function putMeta(bucket: R2Bucket, photos: PhotoMeta[]) {
  await bucket.put("_meta.json", JSON.stringify(photos), {
    httpMetadata: { contentType: "application/json" },
  });
}

// ---------- GET ----------
async function handleGet(env: Env): Promise<Response> {
  const photos = await getMeta(env.PHOTOS_BUCKET);

  const result = photos.map((p) => ({
    id: p.id,
    title: p.title,
    category: p.category,
    location: p.location,
    createdAt: p.createdAt,
    imageUrl: `/api/photos/${p.id}`,
    tags: p.tags,
  }));

  return new Response(JSON.stringify(result), {
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

// ---------- POST ----------
async function handlePost(request: Request, env: Env): Promise<Response> {
  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  const title = (formData.get("title") as string) || "";
  const category = (formData.get("category") as string) || "Nature";
  const location = (formData.get("location") as string) || "Unknown";
  const tagsRaw = (formData.get("tags") as string) || "";

  if (!file) {
    return new Response(JSON.stringify({ error: "No file provided" }), {
      status: 400,
      headers: { ...CORS, "Content-Type": "application/json" },
    });
  }

  const id = `upload-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const ext = file.name.split(".").pop() || "jpg";
  const key = `photos/${id}.${ext}`;

  // Store image in R2
  await env.PHOTOS_BUCKET.put(key, file.stream(), {
    httpMetadata: { contentType: file.type || "image/jpeg" },
  });

  // Update metadata index
  const photos = await getMeta(env.PHOTOS_BUCKET);
  photos.unshift({
    id,
    title,
    category,
    location,
    createdAt: new Date().toISOString().slice(0, 10),
    tags: tagsRaw ? tagsRaw.split(",").map((t) => t.trim()) : [],
    key,
    contentType: file.type || "image/jpeg",
  });
  await putMeta(env.PHOTOS_BUCKET, photos);

  return new Response(JSON.stringify({ success: true, id }), {
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

// ---------- Handler ----------
export const onRequest: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  if (request.method === "OPTIONS") {
    return new Response(null, { headers: CORS });
  }
  if (request.method === "GET") {
    return handleGet(env);
  }
  if (request.method === "POST") {
    return handlePost(request, env);
  }

  return new Response("Method not allowed", { status: 405, headers: CORS });
};
