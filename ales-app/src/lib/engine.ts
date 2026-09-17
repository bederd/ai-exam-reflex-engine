// Motor sarmalayıcıları — sadece Tauri masaüstünde çalışır.
import { invoke, isTauri } from "./backend";
import type { Workspace } from "../data/types";

export async function engineAvailable(): Promise<boolean> {
  if (!isTauri) return false;
  try {
    return await invoke<boolean>("engine_available");
  } catch {
    return false;
  }
}

export async function getRoot(): Promise<string> {
  return invoke<string>("get_root");
}

export async function pickFolder(): Promise<string | null> {
  const { open } = await import("@tauri-apps/plugin-dialog");
  const res = await open({ directory: true, multiple: false });
  return typeof res === "string" ? res : null;
}

export async function setRoot(path: string): Promise<Workspace> {
  return invoke<Workspace>("set_root", { path });
}

export async function pickImages(): Promise<string[]> {
  const { open } = await import("@tauri-apps/plugin-dialog");
  const res = await open({
    multiple: true,
    filters: [{ name: "Görsel", extensions: ["jpg", "jpeg", "png"] }],
  });
  if (!res) return [];
  return Array.isArray(res) ? (res as string[]) : [res as string];
}

export async function importImages(sources: string[], examName: string): Promise<string> {
  return invoke<string>("import_images", { sources, examName });
}

export async function analyzeExam(exam?: string): Promise<Workspace> {
  return invoke<Workspace>("analyze_exam", { exam: exam ?? null });
}

export async function generateDrill(trick: string): Promise<Workspace> {
  return invoke<Workspace>("generate_drill", { trick });
}
