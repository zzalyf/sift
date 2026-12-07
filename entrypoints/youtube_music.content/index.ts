import "./youtube_music.scss";

let collapseSidebar = "true";

export default defineContentScript({
  matches: ["*://music.youtube.com/*"],
  runAt: "document_start",
  main(ctx) {
    Config(ConfigurationShape["music.youtube.com"], (key, value) => {
      if (key === "sync:youtube_music-collapse-sidebar") collapseSidebar = value;
    });
    NewObserver(unfeeder, ctx);

    unfeeder();
  },
});

function unfeeder() {
  AddPath();

  if (!IsActive() || collapseSidebar !== "true") return;

  // close the sidebar
  const menuButton = document.getElementById("guide-button");
  const menuButtonButton = document.querySelector("#guide-button #button");

  if (
    menuButton &&
    menuButtonButton &&
    menuButtonButton.getAttribute("aria-pressed") == "true" &&
    menuButton.getAttribute("sift-pressed") != "true"
  ) {
    menuButton.setAttribute("sift-pressed", "true");
    menuButton.click();
  }
}
