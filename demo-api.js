const STORAGE_KEY = "reels-finder-github-pages-demo-v1";
const DEMO_HOST = "artemev009.github.io";

const nowIso = () => new Date().toISOString();

function demoSeeds() {
  const created = nowIso();
  const competitors = [
    { id: 1, instagram_handle: "@demo.ai_lab", profile_url: "https://www.instagram.com/", display_name: "Нейросети и контент", avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80", bio: "Демонстрационный аккаунт", follower_count: 128000, following_count: 412, posts_count: 248, last_synced_at: created, created_at: created, updated_at: created },
    { id: 2, instagram_handle: "@demo.home_ideas", profile_url: "https://www.instagram.com/", display_name: "Ремонт и интерьер", avatar_url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=160&q=80", bio: "Демонстрационный аккаунт", follower_count: 86400, following_count: 530, posts_count: 174, last_synced_at: created, created_at: created, updated_at: created },
    { id: 3, instagram_handle: "@demo.shop_studio", profile_url: "https://www.instagram.com/", display_name: "Идеи для интернет-магазина", avatar_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=160&q=80", bio: "Демонстрационный аккаунт", follower_count: 95600, following_count: 298, posts_count: 203, last_synced_at: created, created_at: created, updated_at: created },
    { id: 4, instagram_handle: "@demo.growth", profile_url: "https://www.instagram.com/", display_name: "Маркетинг и продвижение", avatar_url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=160&q=80", bio: "Демонстрационный аккаунт", follower_count: 213000, following_count: 649, posts_count: 316, last_synced_at: created, created_at: created, updated_at: created }
  ];
  const items = [
    [1, "Как за 20 минут собрать ролик с нейросетью", "Не начинай монтаж, пока не попробуешь этот способ.", "Выбери одну задачу, подготовь короткий запрос и собери черновик из трёх сцен.", "Сохрани, чтобы повторить на своём проекте.", 34, 820000, 12800, "photo-1677442136019-21780ecad995"],
    [1, "Три нейросети, которые экономят время", "Вот три инструмента, которые я открываю каждый день.", "Первый помогает с идеями, второй — с текстом, третий — с черновым монтажом.", "Напиши, какой инструмент разобрать подробнее.", 41, 640000, 9400, "photo-1485827404703-89b55fcc595e"],
    [2, "Как обновить комнату без большого ремонта", "Комната выглядит уставшей? Начни с этих трёх вещей.", "Переставь источник света, освободи одну поверхность и добавь фактуру в текстиль.", "Сохрани идеи перед следующим обновлением комнаты.", 38, 1250000, 17300, "photo-1600607687939-ce8a6c25118c"],
    [2, "Ошибка при выборе цвета для стен", "Этот оттенок в магазине и дома будет выглядеть по-разному.", "Проверь цвет на нескольких стенах утром и вечером, прежде чем покупать всю краску.", "Отправь тому, кто сейчас выбирает цвет.", 29, 470000, 6100, "photo-1600210492486-724fe5c67fb0"],
    [3, "Что показать в первом видео магазина", "Покупателю важно увидеть это до оформления заказа.", "Покажи товар крупно, в движении и рядом с привычным предметом для масштаба.", "Сохрани как план для съёмки товара.", 32, 980000, 14200, "photo-1542291026-7eec264c27ff"],
    [3, "Упаковка заказа, которую досматривают", "Обычная упаковка может стать вашим лучшим контентом.", "Добавь понятный первый кадр, покажи детали товара и закончи готовым заказом.", "Какой товар упаковать следующим?", 26, 720000, 11800, "photo-1513475382585-d06e58bcb0e0"],
    [4, "Почему полезный ролик не приводит клиентов", "Просмотры есть, а заявок нет? Проверь финал ролика.", "Назови следующий шаг конкретно: куда перейти, что написать и что человек получит.", "Сохрани и проверь свой последний ролик.", 36, 1600000, 22100, "photo-1552664730-d307ca884978"],
    [4, "Контент-план на неделю за один вечер", "Не нужно придумывать семь тем с нуля.", "Возьми один вопрос клиента и раскрой его через ошибку, инструкцию и пример.", "Напиши «план», если нужен шаблон.", 44, 540000, 7300, "photo-1553877522-43269d4ea984"]
  ];
  const reels = items.map((item, index) => {
    const competitor = competitors.find((entry) => entry.id === item[0]);
    return {
      id: index + 1, competitor_id: competitor.id, platform_reel_id: `pages-demo-${index + 1}`,
      source_url: "https://www.instagram.com/", video_url: null,
      thumbnail_url: `https://images.unsplash.com/${item[8]}?auto=format&fit=crop&w=720&q=85`,
      title: item[1], description: `${item[2]} ${item[3]}`, hook_text: item[2], script_text: item[3], cta_text: item[4],
      duration_seconds: item[5], views_count: item[6], likes_count: item[7], comments_count: Math.round(item[7] * 0.07),
      shares_count: Math.round(item[7] * 0.04), is_favorite: index === 0 || index === 4, play_count: 0,
      media_status: "missing", hashtags: [], mentions: [], transcript: "", owner_username: competitor.instagram_handle.slice(1),
      owner_full_name: competitor.display_name, status: "ready", published_at: new Date(Date.now() - index * 86400000).toISOString(),
      last_synced_at: created, created_at: created, updated_at: created, instagram_handle: competitor.instagram_handle,
      competitor_name: competitor.display_name
    };
  });
  const scripts = reels.slice(0, 3).map((reel, index) => ({
    id: index + 1, reel_id: reel.id, title: reel.title, hook_text: reel.hook_text, script_text: reel.script_text,
    cta_text: reel.cta_text, status: index ? "draft" : "ready", created_at: created, updated_at: created,
    thumbnail_url: reel.thumbnail_url, duration_seconds: reel.duration_seconds, source_url: reel.source_url
  }));
  return { competitors, reels, scripts, nicheSearches: [], nextCompetitorId: 5, nextReelId: 9, nextScriptId: 4, nextSearchId: 1 };
}

function safeLoad(storage) {
  try {
    const value = JSON.parse(storage?.getItem(STORAGE_KEY));
    if (value && Array.isArray(value.reels) && Array.isArray(value.competitors) && Array.isArray(value.scripts)) return value;
  } catch { /* Start a fresh local demo when stored data is unavailable. */ }
  const seed = demoSeeds();
  try { storage.setItem(STORAGE_KEY, JSON.stringify(seed)); } catch { /* Browsing still works without persistence. */ }
  return seed;
}

function response(data, status = 200, headers = {}) {
  if (status === 204) return new Response(null, { status });
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...headers } });
}

function parseBody(init) {
  if (typeof init?.body !== "string") return {};
  try { return JSON.parse(init.body); } catch { return {}; }
}

function clone(value) { return JSON.parse(JSON.stringify(value)); }

export function createDemoApi({ storage, clock = nowIso } = {}) {
  let state = safeLoad(storage);
  const persist = () => { try { storage?.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* Keep the current session usable if storage is full. */ } };
  const stamp = () => clock();
  const reelById = (id) => state.reels.find((item) => String(item.id) === String(id));
  const scriptById = (id) => state.scripts.find((item) => String(item.id) === String(id));
  const scriptView = (script, withSource = false) => {
    const reel = state.reels.find((item) => String(item.id) === String(script.reel_id));
    return { ...script, thumbnail_url: reel?.thumbnail_url || script.thumbnail_url || null, duration_seconds: reel?.duration_seconds || 0, ...(withSource ? { source_url: reel?.source_url || null } : {}) };
  };

  async function fetchDemo(input, init = {}, nativeFetch = globalThis.fetch.bind(globalThis)) {
    const requestUrl = new URL(typeof input === "string" ? input : input.url, globalThis.location?.href || "https://artemev009.github.io/reels-producer/");
    if (!requestUrl.pathname.startsWith("/api/")) return nativeFetch(input, init);
    const method = String(init.method || (typeof input !== "string" ? input.method : "GET") || "GET").toUpperCase();
    const path = requestUrl.pathname;
    const body = parseBody(init);
    let data;

    if (path === "/api/auth/status" && method === "GET") return response({ data: { enabled: false, authenticated: true } });
    if (path === "/api/auth/login" || path === "/api/auth/logout") return response({ data: { enabled: false, authenticated: true } });
    if (path === "/api/reels" && method === "GET") {
      data = [...state.reels];
      if (requestUrl.searchParams.get("favorite") === "true") data = data.filter((reel) => reel.is_favorite);
      const competitorId = requestUrl.searchParams.get("competitor_id");
      if (competitorId) data = data.filter((reel) => String(reel.competitor_id) === competitorId);
      if (requestUrl.searchParams.get("search")) {
        const query = requestUrl.searchParams.get("search").toLowerCase();
        data = data.filter((reel) => `${reel.title} ${reel.description} ${reel.instagram_handle}`.toLowerCase().includes(query));
      }
      data.sort(requestUrl.searchParams.get("sort") === "views" ? (a, b) => b.views_count - a.views_count : (a, b) => new Date(b.published_at) - new Date(a.published_at));
      const offset = Number(requestUrl.searchParams.get("offset") || 0);
      const limit = Number(requestUrl.searchParams.get("limit") || 100);
      return response({ data: clone(data.slice(offset, offset + limit)) });
    }
    let match = path.match(/^\/api\/reels\/(\d+)(?:\/(cache-media))?$/);
    if (match) {
      const reel = reelById(match[1]);
      if (!reel) return response({ error: "Демо-ролик не найден" }, 404);
      if (match[2] && method === "POST") return response({ data: { reel: clone(reel), cached: false, message: "Видео не входит в статическую демо-версию" } });
      if (method === "GET") return response({ data: clone(reel) });
      if (method === "PATCH") {
        for (const key of ["title", "description", "hook_text", "script_text", "cta_text", "is_favorite"]) if (key in body) reel[key] = body[key];
        reel.updated_at = stamp(); persist(); return response({ data: clone(reel) });
      }
      if (method === "DELETE") { state.reels = state.reels.filter((item) => item.id !== reel.id); persist(); return response(null, 204); }
    }
    if (path === "/api/competitors" && method === "GET") {
      const data = state.competitors.map((competitor) => {
        const reels = state.reels.filter((reel) => String(reel.competitor_id) === String(competitor.id));
        return { ...competitor, reels_count: reels.length, total_views: reels.reduce((sum, reel) => sum + Number(reel.views_count), 0), stored_media_count: 0, external_media_count: 0, missing_media_count: reels.length, sync_run_id: null, sync_status: "succeeded", sync_imported_count: reels.length, sync_skipped_count: 0, sync_error: null, sync_next_available_at: null, sync_can_start: true, sync_hourly_remaining: 3, sync_daily_remaining: 10 };
      });
      return response({ data: clone(data) });
    }
    if (path === "/api/competitors" && method === "POST") {
      const raw = String(body.instagram || body.profile_url || "").trim();
      const handle = raw.match(/instagram\.com\/([^/?#]+)/i)?.[1] || raw.replace(/^@/, "");
      if (!/^[a-z\d._]{1,30}$/i.test(handle)) return response({ error: "Введите Instagram username или ссылку на профиль" }, 400);
      let competitor = state.competitors.find((item) => item.instagram_handle.toLowerCase() === `@${handle}`.toLowerCase());
      if (!competitor) {
        competitor = { id: state.nextCompetitorId++, instagram_handle: `@${handle}`, profile_url: "https://www.instagram.com/", display_name: `Демо-профиль ${handle}`, avatar_url: null, bio: "Локальный демонстрационный профиль", follower_count: 0, following_count: 0, posts_count: 0, last_synced_at: null, created_at: stamp(), updated_at: stamp() };
        state.competitors.unshift(competitor); persist();
      }
      return response({ data: clone(competitor) }, 201);
    }
    match = path.match(/^\/api\/competitors\/(\d+)(?:\/(sync))?$/);
    if (match) {
      const competitor = state.competitors.find((item) => String(item.id) === match[1]);
      if (!competitor) return response({ error: "Демо-профиль не найден" }, 404);
      if (match[2] && method === "POST") {
        competitor.last_synced_at = stamp(); persist();
        return response({ data: { id: Date.now(), competitor_id: competitor.id, status: "succeeded", imported_count: state.reels.filter((reel) => String(reel.competitor_id) === String(competitor.id)).length } }, 202);
      }
      if (method === "DELETE") {
        const deletedReelIds = new Set(state.reels.filter((item) => String(item.competitor_id) === String(competitor.id)).map((item) => item.id));
        state.competitors = state.competitors.filter((item) => item.id !== competitor.id);
        state.reels = state.reels.filter((item) => !deletedReelIds.has(item.id));
        state.scripts = state.scripts.filter((item) => !deletedReelIds.has(item.reel_id));
        persist(); return response(null, 204);
      }
    }
    if (path === "/api/niche-searches" && method === "POST") {
      const niche = String(body.niche || "").trim();
      if (!niche) return response({ error: "Введите нишу" }, 400);
      const words = niche.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((word) => word.length > 2);
      const matches = state.reels.map((reel) => {
        const haystack = `${reel.title} ${reel.description} ${reel.instagram_handle} ${state.competitors.find((item) => String(item.id) === String(reel.competitor_id))?.display_name || ""}`.toLowerCase();
        const matched = words.filter((word) => haystack.includes(word));
        return { ...reel, relevance_score: matched.length ? Math.min(98, 68 + matched.length * 9) : 58, matched_terms: matched };
      }).sort((a, b) => b.relevance_score - a.relevance_score || b.views_count - a.views_count).slice(0, 6);
      const search = { id: state.nextSearchId++, niche, status: "partial", imported_count: matches.length, error_message: "Демо-подбор: это примеры интерфейса. Поиск Instagram и загрузка реальных видео здесь не подключены.", started_at: stamp(), finished_at: stamp(), results: matches };
      state.nicheSearches.push(search); persist(); return response({ data: { id: search.id, niche, status: search.status } }, 202);
    }
    match = path.match(/^\/api\/niche-searches\/(\d+)(?:\/(results))?$/);
    if (match && method === "GET") {
      const search = state.nicheSearches.find((item) => String(item.id) === match[1]);
      if (!search) return response({ error: "Поиск не найден" }, 404);
      if (match[2]) return response({ data: { search: { id: search.id, niche: search.niche, status: search.status, imported_count: search.imported_count, error_message: search.error_message }, reels: clone(search.results) } });
      return response({ data: clone(search) });
    }
    if (path === "/api/scripts" && method === "GET") return response({ data: clone(state.scripts.map((script) => scriptView(script))) });
    if (path === "/api/scripts" && method === "POST") {
      const source = body.reel_id ? reelById(body.reel_id) : null;
      if (body.reel_id && !source) return response({ error: "Демо-ролик не найден" }, 404);
      const script = { id: state.nextScriptId++, reel_id: source?.id || null, title: body.title || source?.title || "Новый сценарий", hook_text: body.hook_text ?? source?.hook_text ?? "", script_text: body.script_text ?? source?.script_text ?? "", cta_text: body.cta_text ?? source?.cta_text ?? "", status: "draft", created_at: stamp(), updated_at: stamp(), thumbnail_url: source?.thumbnail_url || null, duration_seconds: source?.duration_seconds || 0, source_url: source?.source_url || null };
      state.scripts.unshift(script); persist(); return response({ data: clone(script) }, 201);
    }
    match = path.match(/^\/api\/scripts\/(\d+)$/);
    if (match) {
      const script = scriptById(match[1]);
      if (!script) return response({ error: "Сценарий не найден" }, 404);
      if (method === "GET") return response({ data: clone(scriptView(script, true)) });
      if (method === "PATCH") { for (const key of ["title", "hook_text", "script_text", "cta_text", "status"]) if (key in body) script[key] = body[key]; script.updated_at = stamp(); persist(); return response({ data: clone(script) }); }
      if (method === "DELETE") { state.scripts = state.scripts.filter((item) => item.id !== script.id); persist(); return response(null, 204); }
    }
    if (path === "/api/admin/backup" && method === "GET") return response({ generated_at: stamp(), demo: true, data: clone(state) }, 200, { "Content-Disposition": "attachment; filename=\"reels-finder-demo-backup.json\"" });
    if (path === "/api/export/reels.csv" && method === "GET") return new Response("id,title,views\r\n", { headers: { "Content-Type": "text/csv; charset=utf-8" } });
    return response({ error: "Эта функция недоступна в демонстрационном режиме" }, 501);
  }

  return { fetch: fetchDemo, getState: () => clone(state) };
}

export function installDemoApi() {
  const hostname = globalThis.location?.hostname;
  const forcedLocalDemo = ["localhost", "127.0.0.1"].includes(hostname) && new URLSearchParams(globalThis.location.search).has("demo");
  if (hostname !== DEMO_HOST && !hostname?.endsWith(`.${DEMO_HOST}`) && !forcedLocalDemo) return false;
  const nativeFetch = globalThis.fetch.bind(globalThis);
  const adapter = createDemoApi({ storage: globalThis.localStorage });
  globalThis.fetch = (input, init) => adapter.fetch(input, init, nativeFetch);
  document.body.classList.add("demo-mode");
  const banner = document.querySelector("#demo-banner");
  if (banner) banner.hidden = false;
  return true;
}
