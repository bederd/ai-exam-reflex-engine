// Backend soyutlaması. Tarayıcıda seed döner; Tauri'de gerçek Rust komutlarına gider.
import { workspace as seed } from "../data/seed";
import type { Workspace } from "../data/types";

export const isTauri =
  typeof window !== "undefined" &&
  ("__TAURI_INTERNALS__" in window || "__TAURI__" in window);

async function invoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T> {
  const { invoke } = await import("@tauri-apps/api/core");
  return invoke<T>(cmd, args);
}

export async function loadWorkspace(): Promise<Workspace> {
  if (isTauri) {
    try {
      return await invoke<Workspace>("load_workspace");
    } catch (e) {
      console.error("load_workspace hata:", e);
      return seed;
    }
  }
  return seed;
}

export { invoke };
