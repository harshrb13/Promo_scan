import { API_BASE_URL } from "../constants/api";
import { Content } from "../types/content";

export async function getContentByQr(id: string): Promise<{content:Content}> {
  const res = await fetch(`${API_BASE_URL}/qr/${id}/scan`,{method:"POST",headers:{"Content-Type":"application/json"}});
  if (!res.ok) throw new Error("Invalid QR");
  return res.json();
}
