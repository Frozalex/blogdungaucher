import { searchFragment } from "../utils/search-url";

function initArchiveSearch() {
  const form = document.querySelector<HTMLFormElement>("form.archive-search");
  const input = form?.querySelector<HTMLInputElement>('input[type="search"]');
  if (!form || !input || form.dataset.ready) return;
  form.dataset.ready = "1";

  const categoryLinks = document.querySelectorAll<HTMLAnchorElement>("[data-archive-category]");
  const updateCategoryLinks = () => {
    for (const link of categoryLinks) {
      link.hash = searchFragment({ q: input.value, format: "article", category: link.dataset.archiveCategory });
    }
  };
  input.addEventListener("input", updateCategoryLinks);
  updateCategoryLinks();
  form.addEventListener("submit", event => {
    event.preventDefault();
    location.assign(form.action + searchFragment({ q: input.value }));
  });
}

initArchiveSearch();
document.addEventListener("astro:page-load", initArchiveSearch);
