// 5 000 URLs per file keeps one sitemap request well inside the CPU budget.
export const GAMES_PER_SITEMAP = 5_000;
// The static build has a separate manifest, so excluding a page here never removes the game.
export const EN_GAMES = `FROM games g LEFT JOIN game_editorial e ON e.game_id=g.id AND e.lang='en'
 WHERE g.status='published' AND (length(trim(e.summary)) > 0 OR
 (length(trim(g.description)) > 0 AND lower(g.description) NOT LIKE '%play best classic game for kid and family%'))`;
export const CONTENT_DATE = "max(g.updated_at,coalesce(e.updated_at,g.updated_at))";
export const PRIORITY_SQL = `SELECT g.slug, ${CONTENT_DATE} AS updated_at
 FROM game_editorial e JOIN games g ON g.id=e.game_id
 WHERE e.lang='en' AND g.status='published' AND length(trim(e.summary))>0 AND length(trim(e.how_to))>0 AND e.tips_json != '[]'
 ORDER BY (e.faq_json != '[]') DESC, g.search_volume DESC, g.rank_score DESC, g.id
 LIMIT 1000`;
export function xml(body: string): Response {
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}`, {
    headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=3600, s-maxage=3600' },
  });
}
export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
export function day(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}
