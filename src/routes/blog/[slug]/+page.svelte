<script>
  import { documentToHtmlString } from "@contentful/rich-text-html-renderer";
  import { onMount } from "svelte";
  import { marked } from "marked";
  let { data } = $props();
</script>

<article>
  <h1>{data.post.fields.title}</h1>
  <div>{@html documentToHtmlString(data.post.fields.content)}</div>
</article>
