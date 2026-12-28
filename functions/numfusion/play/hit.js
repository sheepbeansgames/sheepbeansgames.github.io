// NumFusion 網頁試玩的人數：每天、每件事、每種語言各記一個次數，不記 IP、不放 cookie。
// 寫進 D1 資料庫 numfusion-plays，在 Cloudflare Pages 專案裡綁成 PLAYS；沒綁就什麼都不做，不影響試玩。
// 測試網址（*.pages.dev）的次數記成 test-open、test-finish…，不會混進正式數字。
// create table plays (day text, event text, lang text, count integer not null, primary key (day, event, lang));
const EVENTS = ['open', 'finish', 'apple', 'google'];

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const event = url.searchParams.get('event');
  const lang = url.searchParams.get('lang') ?? '';
  if (!EVENTS.includes(event) || !/^[a-z]{2,3}$/.test(lang)) return new Response(null, { status: 400 });
  // 只收自己網站送來的
  if (request.headers.get('Origin') !== url.origin) return new Response(null, { status: 403 });
  if (env.PLAYS) {
    const day = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10); // 台灣時間
    await env.PLAYS.prepare(
      'insert into plays (day, event, lang, count) values (?, ?, ?, 1) on conflict (day, event, lang) do update set count = count + 1',
    ).bind(day, url.hostname.endsWith('.pages.dev') ? `test-${event}` : event, lang).run();
  }
  return new Response(null, { status: 204 });
}
