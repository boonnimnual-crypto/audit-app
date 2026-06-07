
import { getStore } from "@netlify/blobs";

export default async (req) => {
  const data = await req.json();
  const store = getStore("audit-data");

  await store.setJSON(data.key, data.value);

  return new Response(JSON.stringify({ success: true }));
};
