import "./instagram.scss";

let shortform = "show";
let hideForYou: string | null = null;
let hideSuggestedPosts = "true";

export default defineContentScript({
  matches: ["*://*.instagram.com/*"],
  runAt: "document_start",
  main(ctx) {
    Config(ConfigurationShape["www.instagram.com"], onUpdate);
    NewObserver(unfeeder, ctx);
    AddNoScroll(scrollBlockerActive, ["ArrowDown", "ArrowUp", " "]);
    unfeeder();
  },
});

function scrollBlockerActive(event: Event) {
  if (!IsActive()) return false;
  const inComments =
    (event.target as HTMLElement).closest("div:has(a img):not(:has(video))") !==
    null;
  return document.URL.includes("reel") && shortform !== "show" && !inComments;
}

function onUpdate(key: string, value: string) {
  if (key === "sync:instagram-shortform") shortform = value;
  if (key === "sync:instagram-hide-for-you-feed") {
    hideForYou = value;
    redirectToFollowing();
  }
  if (key === "sync:instagram-hide-suggested-posts") {
    hideSuggestedPosts = value;
    markSuggestedPosts();
  }
}

// A suggested post is one from an account you do not follow, so its header carries a Follow
// button. Instagram gives that button no attribute of its own — only its text, which is
// translated, hence the list (English, Portuguese/Spanish).
const FOLLOW_LABELS = ["Follow", "Seguir"];

function markSuggestedPosts() {
  const on = IsActive() && hideSuggestedPosts === "true";
  document.querySelectorAll<HTMLElement>("main article").forEach((article) => {
    const suggested =
      on &&
      [...article.querySelectorAll("[role='button']")].some((button) =>
        FOLLOW_LABELS.includes(button.textContent?.trim() ?? "")
      );
    if (suggested) article.setAttribute("data-sift-hide", "true");
    else if (article.hasAttribute("data-sift-hide")) article.removeAttribute("data-sift-hide");
  });
}

function redirectToFollowing() {
  if (!IsActive()) return;
  if (
    hideForYou === "true" &&
    location.pathname === "/" &&
    !location.search.includes("variant=following")
  ) {
    location.replace("/?variant=following");
  }
}

function unfeeder() {
  AddPath();
  redirectToFollowing();
  markSuggestedPosts();
}
