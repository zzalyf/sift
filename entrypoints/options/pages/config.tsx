import { ConfigSection } from "@/components/optionSection";
import { ConfigurationShape } from "@/utils/Config";
import { showToast } from "@/components/Toast";
import MotivationalQuote from "@/components/MotivationalQuote";
import { featureHeading, fieldControl, ghostButton, mutedText } from "@/components/ui";

export default function ConfigPage() {
  const [query, setQuery] = createSignal("");
  let fileInputRef!: HTMLInputElement;

  const filteredKeys = createMemo(() => {
    const q = query().toLowerCase().trim();
    return Object.keys(ConfigurationShape).filter(
      (key) => q === "" || ConfigurationShape[key].HumanName.toLowerCase().includes(q)
    );
  });

  async function exportSettings() {
    const allKeys = Object.values(ConfigurationShape).flatMap((c) => [
      c.PauseKey,
      c.DisabledKey,
      ...c.Keys.map((k) => k.Key),
      ...c.SiteKeys.map((k) => k.Key),
    ]);
    const entries = await Promise.all(
      allKeys.map(async (key) => [key, await storage.getItem<string>(key)] as const)
    );
    const data = Object.fromEntries(entries.filter(([, v]) => v !== null));
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sift-settings.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Settings exported");
  }

  async function importSettings(file: File) {
    try {
      const text = await file.text();
      const data = JSON.parse(text) as Record<string, string>;
      const items = Object.entries(data).map(([key, value]) => ({ key, value }));
      await storage.setItems(items as any);
      showToast("Settings imported");
    } catch {
      showToast("Import failed: invalid file");
    }
  }

  return (
    <main class="bg-canvas min-h-svh text-ink">
      <header class="sticky top-0 z-10 bg-canvas border-b border-hairline px-4 sm:px-6 py-5 flex flex-wrap items-center gap-x-3 gap-y-3">
        <img src="/icon.svg" class="w-10 h-10" aria-hidden="true" />
        <span class={featureHeading}>Sift</span>
        <span class={mutedText} title="Installed version">v{import.meta.env.VITE_APP_VERSION}</span>
        <MotivationalQuote class="hidden lg:block flex-1 text-center px-4" />
        <div class="flex items-center gap-2 ml-auto lg:ml-0">
          <button
            onClick={exportSettings}
            class={ghostButton}
            title="Export settings"
          >
            Export
          </button>
          <button
            onClick={() => fileInputRef.click()}
            class={ghostButton}
            title="Import settings"
          >
            Import
          </button>
          <input
            ref={(el) => (fileInputRef = el)}
            type="file"
            accept=".json"
            class="hidden"
            onChange={(e) => {
              const file = e.currentTarget.files?.[0];
              if (file) importSettings(file);
              e.currentTarget.value = "";
            }}
          />
        </div>
        <input
          type="search"
          placeholder="Search sites..."
          value={query()}
          onInput={(e) => setQuery(e.currentTarget.value)}
          class={`${fieldControl} w-full lg:w-48 cursor-text placeholder-ink-subtle`}
        />
      </header>
      <div class="max-w-2xl mx-auto sm:border-x border-hairline flex flex-col divide-y divide-hairline min-h-[calc(100svh-81px)]">
        <For each={filteredKeys()}>
          {(key) => <ConfigSection key={key} config={ConfigurationShape[key]} collapsible />}
        </For>
        <Show when={filteredKeys().length === 0}>
          <p class={`${mutedText} text-center py-8`}>No sites found</p>
        </Show>
      </div>
    </main>
  );
}
