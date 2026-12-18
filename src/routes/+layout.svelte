<script>
  import { locale } from "./i18n";
  import { onMount } from "svelte";

  import "../app.css";

  let dynamicUrl = $state("");

  onMount(async () => {
    try {
      const response = await fetch(
        "https://cdn.contentful.com/spaces/h10co4b8nw83/environments/master/assets/charih_cv?access_token=q16uoVYBvpaF_eY3xst4IBRwzc3Yi6wWHNRvooKWeug",
      );

      const cvURL = (await response.json()).fields.file.url;
      console.log(cvURL);
      dynamicUrl = cvURL;
    } catch (error) {
      console.log("oops!");
    }
  });
</script>

<div class="wrapper">
  <header>
    <a href="/">Home</a>
    <a href="/research">Research</a>
    <a href={dynamicUrl}>CV</a>
    <a href="/blog">Blog</a>
    <!--
  <a href="/">{$locale === "en" ? "Home" : "Accueil"}</a>
  <a href="/research">{$locale === "en" ? "Research" : "Recherche"}</a>
  <a href="/cv">{$locale === "en" ? "CV" : "CV"}</a>
  <a href="/music">{$locale === "en" ? "Music" : "Musique"}</a>
  <select bind:value={$locale}>
    <option value={"en"}>EN 🇬🇧</option>
    <option value={"fr"}>FR 🇫🇷</option>
  </select>
-->
  </header>

  <section>
    <slot></slot>
  </section>

  <footer>
    {#if $locale === "en"}
      <div>
        Built by hand with <a href="https://svelte.dev/">Svelte</a>. This website is AI slop free.
      </div>
      <div>
        Want to discuss opportunities to collaborate or chat over a coffee?
        Please <a href="mailto:francois@charih.ca"> reach out </a>!
      </div>
    {:else}
      <div>
        Page bâtie avec amour et <a href="https://svelte.dev/">Svelte</a>, sans
        IA.
      </div>
      <div>
        Vous voulez discuter d'une opportunité de collaborer ou parler en
        sirotant un bon café? N'hésitez-pas à <a
          href="mailto:francois@charih.ca"
        >
          me contacter
        </a>!
      </div>
    {/if}
  </footer>
</div>

<style>
  header {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 20px;

    a {
      font-size: 1.3rem;
    }
  }
  footer {
    padding: 20px;
    text-align: center;
  }
  /*
  header,
  section,
  footer {
    width: 90%;
    border: 2px solid black;
    padding: 10px;
    margin: 10px auto;
    background-color: white;
  }

  header {
    display: flex;
    justify-content: space-around;
    align-items: center;
  }

  .padder {
    padding: 30px;
  }

  footer {
    text-align: center;
  }
    */

  section {
    flex: 1;
    padding: 20px;
  }

  .wrapper {
    height: 100dvh;
    display: flex;
    flex-direction: column;
  }
</style>
