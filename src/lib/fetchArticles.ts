//src\lib\fetchArticles.ts
import { createClient, OAuthStrategy } from "@wix/sdk";
import { items } from "@wix/data";

const WixClient = createClient({
  modules: { items },
  auth: OAuthStrategy({
    clientId: import.meta.env.WIX_CLIENT_ID,
  }),
});

interface FetchArticlesOptions {
  count?: number;
  isFeatured?: boolean;
  slug?: string; 
}

export default async function fetchArticles({
  count,
  isFeatured = false,
  slug,
}: FetchArticlesOptions = {}) {
  let query = WixClient.items.query("TechnologyArticles");

  if (isFeatured) {
    query = query.eq("isFeatured", true);
  }

  if (slug) {
    query = query.eq("slug", slug); // add this
  }

  if (typeof count === "number") {
    query = query.limit(count);
  }

  query = query.descending("_createdDate");

  const result = await query.find();
  return result.items;
}