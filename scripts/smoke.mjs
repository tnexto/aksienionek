import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { preview } from "vite";
import { languages, locales, origin } from "../src/seo.ts";
const server = await preview({
  base: "/aksienionek/",
  preview: { host: "127.0.0.1", port: 4178 },
});
let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const base = server.resolvedUrls.local[0];
  const staticPage = await browser.newPage({ javaScriptEnabled: false });
  const robots = await (
    await staticPage.request.get(base + "robots.txt")
  ).text();
  assert.ok(robots.includes("Disallow: /photos/"));
  assert.ok(robots.includes("Sitemap: " + origin + "sitemap.xml"));
  const sitemap = await (
    await staticPage.request.get(base + "sitemap.xml")
  ).text();
  assert.deepEqual(
    Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]),
    locales.map((code) => origin + languages[code].path),
  );
  for (const lang of locales) {
    const { path, title, description, intro } = languages[lang];
    await staticPage.goto(base + path);
    assert.equal(await staticPage.locator("html").getAttribute("lang"), lang);
    assert.equal(await staticPage.title(), title);
    assert.equal(
      await staticPage.locator(".archive-intro").textContent(),
      intro,
    );
    const attr = (selector, key) =>
      staticPage.locator(selector).getAttribute(key);
    assert.equal(
      await attr('meta[name="robots"]', "content"),
      "index,follow,noimageindex",
    );
    assert.equal(
      await attr('meta[name="description"]', "content"),
      description,
    );
    assert.equal(await attr('link[rel="canonical"]', "href"), origin + path);
    assert.equal(
      await attr('meta[property="og:image"]', "content"),
      origin + "lake.webp",
    );
    for (const code of locales) {
      assert.equal(
        await attr(`link[hreflang="${code}"]`, "href"),
        origin + languages[code].path,
      );
    }
    const json = await staticPage
      .locator('script[type="application/ld+json"]')
      .textContent();
    assert.equal(JSON.parse(json).url, origin);
  }
  await staticPage.close();
  const failures = [];
  const page = await browser.newPage({ locale: "ru-RU" });
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => failures.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) failures.push(r.url());
  });
  const check = async () =>
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      "Overflow: " + page.url(),
    );
  await page.goto(base + "#tree/piotr");
  assert.equal(await page.locator(".lang select").inputValue(), "pl");
  assert.equal(page.url(), base + "#tree/piotr");
  await page.selectOption(".lang select", "ru");
  await page.locator('html[lang="ru"]').waitFor();
  await page.goto(base + "#tree/piotr");
  assert.equal(await page.locator(".lang select").inputValue(), "ru");
  await page.goto(base + "pl.html#tree/piotr");
  assert.equal(await page.locator(".lang select").inputValue(), "pl");
  await page.waitForURL(base + "#tree/piotr");
  for (const width of [1440, 1024, 390, 320]) {
    await page.setViewportSize({ width, height: 880 });
    for (const lang of ["pl", "uk", "ru"]) {
      const hash = new URL(page.url()).hash;
      await page.selectOption(".lang select", lang);
      await page.locator('html[lang="' + lang + '"]').waitFor();
      assert.equal(page.url(), base + languages[lang].path + hash);
      assert.equal(
        await page.locator('link[rel="canonical"]').getAttribute("href"),
        origin + languages[lang].path,
      );
      assert.equal(
        await page.locator(".lang span").innerText(),
        lang.toUpperCase(),
      );
      const contact = page.locator("footer a");
      assert.equal(await contact.innerText(), "aksenenokdanil@gmail.com");
      assert.equal(
        await contact.getAttribute("href"),
        "mailto:aksenenokdanil@gmail.com",
      );
      const family = lang === "pl" ? "Aksienionek" : "Аксеньонок";
      const henryk = lang === "pl" ? "Henryk" : "Генріх Петрович";
      const anna = lang === "pl" ? "Anna" : "Ганна Іванівна";
      const annaLast = lang === "pl" ? "Kołodyńska" : "Колодинська";
      assert.equal(await page.locator(".brand").innerText(), family);
      for (const tab of ["tree", "time", "map", "questions", "docs"]) {
        await page.locator('nav a[href="#' + tab + '"]').click();
        await page
          .locator('nav a[aria-current][href="#' + tab + '"]')
          .waitFor();
        await check();
        if (tab === "tree") {
          assert.equal(await page.title(), languages[lang].title);
          assert.equal(await page.locator(".node").count(), 18);
          assert.deepEqual(await page.locator(".stats b").allTextContents(), [
            "18",
            "7",
            "27",
          ]);
          assert.equal(
            await page
              .locator('[data-edge="antoni-jan"]')
              .getAttribute("stroke-dasharray"),
            null,
          );
          assert.equal(
            await page
              .locator('[data-edge="jan-adam"]')
              .getAttribute("stroke-dasharray"),
            "6 5",
          );
          const marker = page.locator(".kinship");
          assert.equal(
            await marker.innerText(),
            {
              ru: "Предполагаемое родство",
              pl: "Przypuszczalne pokrewieństwo",
              uk: "Ймовірна спорідненість",
            }[lang],
          );
          assert.equal(await marker.getAttribute("href"), "#questions");
          assert.equal(
            await page.locator(".node.active strong").textContent(),
            "Piotr",
          );
          for (const [id, name, last] of [
            ["genrik", henryk, family],
            ["halyna", lang === "pl" ? "Halina" : "Галина Яківна", family],
            ["serhii", lang === "pl" ? "Sergiusz" : "Сергій", family],
            [
              "inna",
              lang === "pl" ? "Inna" : "Інна Ігорівна",
              lang === "pl" ? "Bereżna" : "Бережна",
            ],
            ["danil", lang === "pl" ? "Daniel" : "Данил", family],
            [
              "liubov",
              lang === "pl" ? "Lubow" : "Любов",
              lang === "pl" ? "Perminowa" : "Пермінова",
            ],
            ["vitalii", lang === "pl" ? "Witalij" : "Віталій", family],
            ["anna", anna, annaLast],
          ]) {
            const node = page.locator(`.node[href="#tree/${id}"]`);
            assert.equal(
              await node.locator("strong").textContent(),
              name.split(" ")[0],
            );
            assert.equal(await node.locator("small").textContent(), last);
            await node.click();
            await page.locator(`a.active[href="#tree/${id}"]`).waitFor();
            assert.equal(
              await page.locator("#profile h2").innerText(),
              name + "\n" + last,
            );
            const relatives = await page
              .locator('#profile a[href^="#tree/"]')
              .evaluateAll((links) => links.map((link) => link.hash.slice(6)));
            assert.deepEqual(
              relatives,
              {
                genrik: ["serhii", "vitalii"],
                halyna: ["serhii"],
                serhii: ["genrik", "halyna", "danil"],
                inna: ["danil"],
                danil: ["serhii", "inna"],
                liubov: ["vitalii"],
                vitalii: ["genrik", "liubov"],
                anna: [],
              }[id],
            );
            await check();
          }
          assert.equal(
            await page.locator("#profile .aliases p").textContent(),
            anna + " " + family,
          );
          await page.locator(".zoom button:last-child").click();
          assert.ok(
            await page
              .locator(".canvas")
              .evaluate(
                (el) =>
                  el.scrollHeight <= el.clientHeight + 1 &&
                  el.scrollWidth <= el.clientWidth + 1,
              ),
          );
        }
        if (tab === "time") {
          const timeline = await page.locator(".timeline").innerText();
          assert.ok(timeline.includes(henryk + " " + family));
          assert.ok(timeline.includes(anna + " " + family));
        }
        if (tab === "questions") {
          assert.ok(
            (await page.locator(".questions").innerText()).includes(
              anna + " " + annaLast,
            ),
          );
        }
        if (tab === "map") await page.locator(".pin2").click();
      }
    }
  }
  for (const name of [
    "Аксеньонок",
    "Генрик",
    "Генріх Аксеньонок",
    "Henryk Aksienionek",
    "Ганна Іванівна",
    "Anna Kołodyńska",
  ]) {
    await page.fill("input", name);
    await page.locator('.scan img[src$="/27.webp"]').waitFor();
  }
  await page.fill("input", "27");
  assert.equal(await page.locator(".scan").count(), 1);
  await page.locator(".scan").click();
  await page.locator("dialog img").waitFor();
  for (const [id, name] of [
    ["genrik", "Генріх Петрович Аксеньонок"],
    ["anna", "Ганна Іванівна Колодинська"],
  ]) {
    assert.equal(
      (await page.locator(`dialog a[href="#tree/${id}"]`).textContent()).trim(),
      name,
    );
  }
  assert.equal(
    await page.locator("dialog .privacy-note").textContent(),
    "Часть данных скрыта",
  );
  await page.keyboard.press("ArrowRight");
  await page.locator('dialog img[src$="/1.jpg"]').waitFor();
  assert.equal(await page.locator("dialog .privacy-note").count(), 0);
  await page.keyboard.press("Escape");
  await page.locator("dialog").waitFor({ state: "detached" });
  await page.locator('nav a[href="#tree"]').click();
  await page.selectOption(".picker select", "1");
  await page.locator('a.active[href="#tree/jan"]').waitFor();
  await page.locator(".kinship-note").waitFor();
  await page.locator(".kinship").click();
  await page.locator(".questions").waitFor();
  await page.goBack();
  await page.locator('a.active[href="#tree/jan"]').waitFor();
  await page.selectOption(".lang select", "pl");
  await page.reload();
  await page.locator('html[lang="pl"] .node.active').waitFor();
  assert.equal(await page.locator(".node.active strong").textContent(), "Jan");
  await page.selectOption(".picker select", "2");
  await page.locator('a[href="#tree/walenty"]').waitFor();
  assert.equal(await page.locator(".node").count(), 3);
  assert.equal(await page.locator(".kinship").count(), 0);
  assert.deepEqual(failures, []);
  console.log(
    "Passed subpath, 3 locales, 4 widths, 5 sections, gallery and branch checks",
  );
} finally {
  await browser?.close();
  await server.close();
}
