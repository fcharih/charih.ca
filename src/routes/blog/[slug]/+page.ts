import type { PageLoad } from "./$types.js";
import { loadTextChunks } from "$lib/contentful";
import { marked } from "marked";
import * as contentful from "contentful";

export const load: PageLoad = async ({ data, params }) => {
  const client = contentful.createClient({
    space: "h10co4b8nw83",
    accessToken: "q16uoVYBvpaF_eY3xst4IBRwzc3Yi6wWHNRvooKWeug",
  });

  const post = (
    await client.getEntries({
      "fields.slug": params.slug,
      content_type: "blogPost",
      limit: 1, // Max items per request (default is 100)
    })
  ).items[0];

  return {
    post,
  };
};
