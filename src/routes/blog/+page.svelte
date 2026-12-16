<script>
  import { locale } from "../i18n.js";
  import { marked } from "marked";
  import * as contentful from "contentful";
  let { data } = $props();

  let blogPosts = $state([]);

  const client = contentful.createClient({
    space: "h10co4b8nw83",
    accessToken: "q16uoVYBvpaF_eY3xst4IBRwzc3Yi6wWHNRvooKWeug",
  });

  const formatDate = (date) => {
    const month = new Date(date).toLocaleString("default", { month: "long" });
    return `${new Date(date).getDate()} ${month}, ${new Date(date).getFullYear()}`;
  };

  async function getAllEntriesByType(contentTypeId) {
    let allItems = [];
    let pageNext = undefined;

    do {
      const response = await client.getEntries({
        content_type: contentTypeId,
        limit: 1000, // Max items per request (default is 100)
      });

      allItems = allItems.concat(response.items);
      pageNext = response.pages?.next;
    } while (pageNext);

    return allItems;
  }

  // Usage
  getAllEntriesByType("blogPost")
    .then((entries) => {
      console.log(`Fetched ${entries.length} items:`, entries);
      blogPosts = entries;
    })
    .catch(console.error);
</script>

<svelte:head>
  <title>Charih | {$locale === "en" ? "Blog" : "Blog"}</title>
</svelte:head>

<h1>Blog</h1>

{#if blogPosts.length === 0}
  <p>No blog posts available. Please come back later.</p>
{:else}
  <div>
    I sometimes enjoy writing blog posts; it's akin to throwing bottles into the
    ocean.
  </div>
  {#each blogPosts as post}
    <div>
      <a href={`/blog/${post.fields.slug}`}>
        {post.fields.title} ({formatDate(new Date(post.sys.createdAt))})
      </a>
    </div>
  {/each}
{/if}
