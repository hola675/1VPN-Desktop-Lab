import { invoke } from "@tauri-apps/api/core";

const statusElement = document.querySelector<HTMLElement>("#app-status");

async function loadStatus(): Promise<void> {
  if (!statusElement) return;

  try {
    statusElement.textContent = await invoke<string>("app_status");
  } catch {
    statusElement.textContent = "No se pudo consultar el estado local";
  }
}

void loadStatus();
