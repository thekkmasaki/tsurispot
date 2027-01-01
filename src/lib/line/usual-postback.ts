/** LINE の「押したら送られる値」。近くの釣り場と、いつもの釣り場の両方で使う（互いに import しないよう分けてある） */
const PATTERN = /^usual:(add|del):([a-z0-9][a-z0-9-]{0,119})$/;

export const usualAddData = (slug: string): string => `usual:add:${slug}`;

export function parseUsualPostback(data: unknown): { type: "add" | "del"; slug: string } | null {
  const m = typeof data === "string" ? PATTERN.exec(data) : null;
  return m ? { type: m[1] as "add" | "del", slug: m[2] } : null;
}
