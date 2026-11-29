import test from "node:test";
import assert from "node:assert/strict";
import { createDemoApi } from "../public/demo-api.js";

function makeStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
}

async function request(api, path, { method = "GET", body } = {}) {
  return api.fetch(`https://artemev009.github.io${path}`, {
    method,
    ...(body ? { body: JSON.stringify(body) } : {})
  });
}

test("Pages demo returns sample reels and filters favorites", async () => {
  const api = createDemoApi({ storage: makeStorage() });
  const all = await (await request(api, "/api/reels?limit=20")).json();
  const favorites = await (await request(api, "/api/reels?favorite=true")).json();

  assert.equal(all.data.length, 8);
  assert.ok(all.data.every((reel) => reel.video_url === null && reel.platform_reel_id.startsWith("pages-demo-")));
  assert.ok(favorites.data.length > 0);
  assert.ok(favorites.data.every((reel) => reel.is_favorite));
});

test("Pages demo persists reel edits and scripts in browser storage", async () => {
  const storage = makeStorage();
  const firstPage = createDemoApi({ storage });
  const updated = await request(firstPage, "/api/reels/1", { method: "PATCH", body: { is_favorite: false, hook_text: "Новый пример хука" } });
  assert.equal((await updated.json()).data.hook_text, "Новый пример хука");

  const created = await request(firstPage, "/api/scripts", { method: "POST", body: { reel_id: 1 } });
  const script = (await created.json()).data;
  assert.equal(script.title, "Как за 20 минут собрать ролик с нейросетью");

  const nextPage = createDemoApi({ storage });
  const reel = await (await request(nextPage, "/api/reels/1")).json();
  const scripts = await (await request(nextPage, "/api/scripts")).json();
  assert.equal(reel.data.is_favorite, false);
  assert.equal(scripts.data.length, 4);
});

test("niche search returns clearly labelled demo results", async () => {
  const api = createDemoApi({ storage: makeStorage() });
  const created = await request(api, "/api/niche-searches", { method: "POST", body: { niche: "ремонт и интерьер" } });
  assert.equal(created.status, 202);
  const { data: search } = await created.json();
  const result = await (await request(api, `/api/niche-searches/${search.id}/results`)).json();

  assert.equal(result.data.search.status, "partial");
  assert.match(result.data.search.error_message, /демо-подбор/i);
  assert.ok(result.data.reels.length > 0);
});

test("static assets are passed to the original fetch", async () => {
  const originalResponse = new Response("static asset");
  const api = createDemoApi({ storage: makeStorage() });
  const result = await api.fetch("https://artemev009.github.io/reels-producer/styles.css", {}, async () => originalResponse);

  assert.equal(await result.text(), "static asset");
});
