export const VOICE_KEY = "lost_world_voice";

export function readVoiceName() {
  try {
    return localStorage.getItem(VOICE_KEY) || "";
  } catch {
    return "";
  }
}