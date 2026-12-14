/**
 * ZERO-X i18n core — zh-literal keys, zh fallback, {n} interpolation.
 *
 * Keys are the original Chinese strings, so untranslated entries degrade to
 * the historical zh text instead of breaking the UI. Dictionaries for en/vi
 * live beside this file and self-register at import time.
 *
 *   import { t, setUiLang } from "./i18n";
 *   t("运行日志")                       -> "Nhật ký chạy"   (when lang=vi)
 *   t("已保存 {0}（{1} 字）", id, n)      -> interpolate
 */
import en from "./en";
import vi from "./vi";

export type UiLang = "zh" | "en" | "vi";

const DICTS: Record<UiLang, Record<string, string>> = {
  zh: {},
  en,
  vi,
};

const STORAGE_KEY = "zx.uiLang";
let current: UiLang = "en";

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "zh" || saved === "en" || saved === "vi") current = saved;
} catch {
  /* private mode: fall back to default */
}

export function getUiLang(): UiLang {
  return current;
}

export function setUiLang(lang: UiLang): void {
  current = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* memory-only is fine */
  }
  // notify electron-side log translation through preload bridge
  try {
    void (window as unknown as { hs?: { uiLangSet?(l: string): Promise<unknown> } }).hs?.uiLangSet?.(lang);
  } catch {
    /* preload may not expose it yet */
  }
}

/** hydrate from the persisted electron state when the app state arrives */
export function hydrateUiLang(serverLang: string | undefined): UiLang {
  if (serverLang === "zh" || serverLang === "en" || serverLang === "vi") {
    // server wins only when the renderer never chose before
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        current = serverLang;
      }
    } catch {
      current = serverLang;
    }
  }
  return current;
}

export function t(zh: string, ...args: Array<string | number>): string {
  let s = DICTS[current][zh] ?? zh;
  for (let i = 0; i < args.length; i++) {
    s = s.split(`{${i}}`).join(String(args[i]));
  }
  return s;
}

/** force a re-render-friendly snapshot for useState/useMemo deps */
export function useUiLangVersion(): number {
  // simple monotonically increasing tag; App.tsx re-reads on setUiLang
  return current.length + current.charCodeAt(0);
}
