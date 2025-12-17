import { API_BASE_URL } from "../constants/api";
import { Content } from "../types/content";

export async function getPublicContent(): Promise<Content[]> {
  const res = await fetch(`${API_BASE_URL}/content/public`);
  if (!res.ok) throw new Error("Failed to load content");
  const json = await res.json();
  return json.data;
}
