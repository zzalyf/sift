import "./linkedin.scss";

export default defineContentScript({
  matches: ["*://*.linkedin.com/*"],
  runAt: "document_start",
  main() {
    Config(ConfigurationShape["www.linkedin.com"]);
  },
});
