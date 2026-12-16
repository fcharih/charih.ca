<script>
  import * as contentful from "contentful";
  import { documentToHtmlString } from "@contentful/rich-text-html-renderer";

  import { locale } from "./i18n";
  import yaml from "js-yaml";
  import { marked } from "marked";
  import {
    PUBLIC_CONTENTFUL_SPACE_ID,
    PUBLIC_CONTENTFUL_ACCESS_TOKEN,
  } from "$env/static/public";

  import newsyaml from "$lib/content/news.yaml?raw";
  import { text } from "@sveltejs/kit";

  let { data } = $props();

  function titleCase(str) {
    return str.toLowerCase().replace(/(?:^|\s)\w/g, function (match) {
      return match.toUpperCase();
    });
  }
</script>

<h1 style="margin-bottom: 0;">François Charih</h1>
(<span style="font-family: Helvetica;">/fʁɑ̃.swa ʃa.ʁi/</span>; Fran-swa Sha-ree)

<div>
  <a href="https://scholar.google.ca/citations?user=6Ist2oUAAAAJ&hl=en">
    Google Scholar
  </a>
  &#8226;
  <a href="mailto:francois@charih.ca">Email</a>
</div>

<img src="/img/charih.png" alt="Description" id="profile-picture" />

{@html marked(data.textChunks["About"].content)}

<style>
  #profile-picture {
    float: right;
    margin-right: 20px;
    width: 150px;
    height: 150px;
  }
</style>
