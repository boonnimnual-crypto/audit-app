
import { getStore } from "@netlify/blobs";

export default async () => {
  const store = getStore("audit-data");

  const { blobs } = await store.list();
  const result = {};

  for (const b of blobs) {
    const value = await store.get(b.key, { type: "json" });
    result[b.key] = value;
  }

  return new Response(JSON.stringify(result));
};
