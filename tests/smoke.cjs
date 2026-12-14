const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const http = require("node:http");
const path = require("node:path");
const { readFile } = require("node:fs/promises");
const sharp = require("sharp");
const sirv = require("sirv");
const { once } = require("node:events");
const issues = [];
const server = http.createServer(sirv(path.resolve(__dirname, "../public"), { dev: true }));
async function checkAppIcons(page) {
  const manifestUrl = await page.locator('link[rel="manifest"]').evaluate((link) => link.href);
  const response = await page.request.get(manifestUrl);
  assert(response.ok());
  const manifest = await response.json();
  assert.equal(manifest.display, "standalone");
  assert.equal(new URL(manifest.start_url, manifestUrl).href, page.url());
  assert.equal(
    await page.getAttribute('meta[name="apple-mobile-web-app-title"]', "content"),
    manifest.short_name,
  );
  const touch = await page.locator('link[rel="apple-touch-icon"]').evaluate((link) => link.href);
  const favicon = await page.locator('link[rel="icon"]').evaluate((link) => link.href);
  for (const icon of [
    { src: touch, sizes: "180x180" },
    { src: favicon, sizes: "32x32" },
    ...manifest.icons,
  ]) {
    const file = await page.request.get(new URL(icon.src, manifestUrl).href);
    assert(file.ok(), icon.src);
    const info = await sharp(await file.body()).metadata();
    assert.equal(info.format, "png");
    assert.equal(`${info.width}x${info.height}`, icon.sizes);
    assert.equal(info.hasAlpha, false);
  }
}
async function check(browser, width) {
  const page = await browser.newPage({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(6500);
  page.on("pageerror", (e) => issues.push(e.message));
  page.on("response", (response) => {
    if (response.status() >= 400) issues.push([response.url(), response.status()]);
  });
  const root = "http://127.0.0.1:" + server.address().port + "/";
  await page.goto(root);
  if (width === 390) await checkAppIcons(page);
  await page.evaluate(() => document.fonts.ready);
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const audit = async (label) => {
    const problems = await page.evaluate(async () => {
      const audit = await window.axe.run();
      return audit.violations.map((v) => [v.id, v.nodes.slice(0, 3).map((n) => n.target)]);
    });
    if (problems.length) issues.push([width, label, problems]);
    assert(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
      "Overflow on " + label + " at " + width,
    );
  };
  await audit("Home");
  const linkedIn = "https://www.linkedin.com/in/dwight-angelo-sabandal-b2463b247";
  for (const section of [".hero", "#about", "#contact"]) {
    assert.equal(await page.locator(section + ' a[href="' + linkedIn + '"]').count(), 1);
    const github = page.locator(section + ' a[href="https://github.com/daas-me"]');
    assert.equal(await github.getAttribute("target"), "_blank");
    assert(await github.isVisible());
  }
  const resumeFile = "Dwight_Angelo_Sabandal_Resume.pdf";
  const resume = await readFile(path.resolve(__dirname, "../public", resumeFile));
  for (const section of [".hero", "#about", "#experience", "#contact"]) {
    const link = page.locator(section + ' a[href="' + resumeFile + '"]');
    if (section === ".hero" || section === "#contact") {
      assert.notEqual(await link.getAttribute("download"), null);
    } else {
      assert.equal(await link.getAttribute("target"), "_blank");
      assert.equal(await link.getAttribute("download"), null);
    }
  }
  assert.match(await page.innerText(".education"), /BS Information Technology/);
  assert.equal(await page.locator(".jobs details").count(), 5);
  assert.equal(await page.locator(".jobs summary").filter({ hasText: "Dreamer’s Point" }).count(), 2);
  assert.equal(
    await page.locator(".education dt", { hasText: "BS Information Technology" }).locator("+ dd").innerText(),
    "Aug 2023 – Present",
  );
  assert.deepEqual(
    await page
      .locator(".education dt")
      .evaluateAll((items) => items.map((el) => el.firstChild.textContent.trim())),
    ["BS Information Technology", "Senior High School · STEM, with honors", "Junior High School"],
  );
  assert.equal(await page.locator(".jobs .responsibilities").count(), 5);
  const markers = await page
    .locator(".responsibilities li svg path")
    .evaluateAll((paths) => paths.map((el) => el.getAttribute("d")));
  assert.equal(new Set(markers).size, 15);
  assert.equal(await page.locator(".credentials a, .training li").count(), 14);
  assert.equal(await page.locator('a[href*="/edit/"], a[href*="/overlay/"]').count(), 0);
  await page.locator(".credential-list summary").click();
  assert.match(await page.innerText(".credential-list"), /Expired May 2026/);
  await audit("Credentials");
  await page.locator(".credential-list summary").click();
  if (width <= 760) {
    await page.click(".hamburger");
    await page.click('nav a[href="#work"]');
    assert.equal(await page.getAttribute(".hamburger", "aria-expanded"), "false");
  } else await page.click('.hero a[href="#work"]');
  await page.click('[data-layout="list"]');
  await page.waitForSelector("#gallery.list");
  await page.mouse.move(0, 0);
  const rows = await page.locator("#gallery.list .words").evaluateAll((items) =>
    items.map((row) => {
      const title = row.querySelector("h3");
      const card = row.querySelector(".card").getBoundingClientRect();
      const bounds = row.getBoundingClientRect();
      return [
        getComputedStyle(title).fontSize,
        getComputedStyle(title).textAlign,
        title.offsetLeft,
        card.left,
        Math.round(card.top + card.height / 2 - (bounds.top + bounds.height / 2)),
      ];
    }),
  );
  assert.equal(rows.length, 10);
  for (const row of rows) assert.deepEqual(row, rows[0], "Index columns and arrows must align at " + width);
  await page.click('[data-layout="grid"]');
  const cards = page.locator("#gallery .card");
  assert.equal(await cards.count(), 10);
  await page.click('.sharehub .pager [data-slide="1"]');
  await page.locator('.sharehub img[src$="02-sign-in.png"]').evaluate((img) => img.decode());
  await page.click('.sharehub .pager [data-slide="-1"]');
  await page.waitForSelector(".sharehub .sprint-preview");
  const studyCover = page.locator(".studysync .front img");
  assert.match(await studyCover.getAttribute("src"), /studysync\/01-welcome\.jpeg$/);
  await page.click('.studysync .pager [data-slide="1"]');
  assert.match(await studyCover.getAttribute("src"), /studysync\/02-schedule\.jpeg$/);
  await page.click('.studysync .pager [data-slide="-1"]');
  for (let i = 0; i < 10; i++) {
    const card = cards.nth(i);
    const id = (await card.getAttribute("href")).split("/")[1];
    await card.click();
    await page.waitForSelector(".case-" + id);
    await page.evaluate(async () => {
      await Promise.all(
        [...document.querySelectorAll(".case img")].map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    await audit(id);
    if (id === "readlr") {
      assert.match(await page.innerText(".conference"), /Best AI-Assisted EdTech Innovation/);
      assert.doesNotMatch(await page.innerText(".case-readlr"), /4[.]77/);
      assert.equal(await page.locator(".proof img").count(), 3);
      assert.equal(await page.locator(".outcomes tbody tr").count(), 3);
      assert.match(await page.innerText(".outcomes"), /66.7%/);
    }
    if (["navu", "hangout", "lexicon"].includes(id)) {
      assert.match(
        await page.getAttribute(".case-title .launch", "href"),
        /^https:\/\/www\.figma\.com\/design\//,
      );
    }
    if (id === "lexicon") {
      const film = page.locator("#lex-pitch");
      await page.click(".pitch-link");
      await page.waitForFunction(() => document.querySelector("#lex-pitch").currentTime > 0);
      assert(await film.evaluate((v) => v.muted && v.videoWidth === 1920 && v.duration > 30));
      await page.locator('.film-chapters [data-start="19"]').click();
      await page.waitForSelector('.film-chapters [data-start="19"][aria-current="true"]');
      assert(await film.evaluate((v) => v.currentTime >= 19));
      await film.evaluate((v) => v.pause());
      for (const [i, key] of ["brand", "lexCover", "lexPosition"].entries()) {
        await page.locator(".brand-art button[data-index]").nth(i).click();
        await page.locator('.brand-art [data-zoom="' + key + '"] img').evaluate((img) => img.decode());
      }
    }
    if (id === "brlo") {
      assert.match(await page.innerText(".case-title"), /Business Registration & Licensing Office/);
      await page.click('[data-move="1"]');
      assert.match(await page.innerText(".demo .caption"), /About/);
    }
    if (id === "yonder") {
      assert.equal(await page.innerText("#per-person"), "₱5,725");
      await page.check(".cancel-ride input");
      assert.equal(await page.innerText("#trip-total"), "₱19,700");
      await page.locator("#party-size").press("ArrowRight");
      assert.equal(await page.innerText("#per-person"), "₱3,940");
    }
    if (id === "sharehub") {
      assert.equal(await page.locator(".sprint-chart button").count(), 5);
      assert.equal(await page.locator('[data-zoom="standup"] img').count(), 1);
      await page.click(".access-preview");
      assert.equal(
        await page.locator("#viewer .full-image img").evaluate(async (img) => {
          await img.decode();
          return img.naturalWidth;
        }),
        2559,
      );
      await page.keyboard.press("Escape");
      await page.click('.sprint-chart [data-index="1"]');
      assert.equal(await page.locator(".access-preview").count(), 0);
    }
    for (const button of await page.locator(".demo [data-index], [data-move]").all()) {
      await button.click();
      if ((await button.getAttribute("data-index")) !== null)
        assert.equal(await button.getAttribute("aria-pressed"), "true");
    }
    if (id === "routago") await page.click(".reset");
    if (id === "studysync") {
      const tour = page.locator(".study-tour");
      const logo = await tour.locator(".study-logo img").getAttribute("src");
      assert.equal(logo, await studyCover.getAttribute("src"));
      const visit = async (selector, key) => {
        await tour.locator(selector).click();
        const shot = tour.locator('[data-zoom="' + key + '"] img');
        assert.deepEqual(
          await shot.evaluate(async (img) => {
            await img.decode();
            return [img.naturalWidth, img.naturalHeight];
          }),
          [1080, 2340],
        );
        assert.equal(await tour.locator('[aria-pressed="true"]').count(), 1);
      };
      await visit('[data-index="0"]', "studyWelcome");
      assert.equal(await tour.locator(".device img").getAttribute("src"), logo);
      await visit(".sign-in", "studySchedule");
      await visit('[data-screen="studyTasks"]', "studyTasks");
      assert.match(await tour.locator(".caption").innerText(), /0\/0/);
      await visit('[data-index="3"]', "studySteps");
      assert.match(await tour.locator(".caption").innerText(), /0\/2/);
      await visit('[data-screen="studyJournal"]', "studyJournal");
      await visit('[data-screen="studySettings"]', "studySettings");
      await visit(".about-team", "studyTeam");
      await visit(".back", "studySettings");
      await visit(".back", "studyJournal");
      await page.locator(".checkpoint input").first().check();
      assert.equal(await page.innerText(".checkpoint output"), "1 / 2 complete");
      await page.locator('.checkpoint [data-index="1"]').click();
      assert.equal(await page.innerText(".checkpoint output"), "0 / 4 complete");
      await page.locator('.checkpoint [data-index="0"]').click();
      assert.equal(await page.innerText(".checkpoint output"), "1 / 2 complete");
      await page.locator(".checkpoint input").last().check();
      assert.equal(await page.innerText(".checkpoint output"), "2 / 2 complete");
      await page.locator(".checkpoint input").first().uncheck();
      assert.equal(await page.innerText(".checkpoint output"), "1 / 2 complete");
    }
    for (const player of await page.locator("video").all()) {
      const played = await player.evaluate(async (v) => {
        await v.play();
        v.pause();
        return v.videoWidth > 0;
      });
      assert(played);
    }
    const photo = page.locator("button.still").first();
    if (await photo.count()) {
      await photo.click();
      await page.click("#magnify");
      await page.waitForSelector(".magnified img");
      await page.keyboard.press("Escape");
    }
    await page.click(".case-top a");
    await page.waitForSelector("#gallery");
    assert(await card.evaluate((el) => el.getBoundingClientRect().top < window.innerHeight));
  }
  for (const role of await page.locator(".jobs summary").all()) await role.click();
  assert.equal(await page.locator(".jobs details[open] li").count(), 15);
  await audit("Experience");
  // Keep parallel tests independent and leave the system clipboard untouched.
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value) => {
          window.copiedText = value;
        },
      },
    });
  });
  await page.click("#copy-email");
  await page.waitForFunction(() => document.querySelector("#notice").textContent === "Email copied");
  assert.equal(await page.evaluate(() => window.copiedText), "sabandaldwightangelo@gmail.com");
  const phone = page.locator('#contact a[href^="tel:"]');
  assert.equal(await phone.getAttribute("href"), "tel:+639560954120");
  assert.equal((await phone.innerText()).trim(), "+63 956 095 4120");
  await page.click("#copy-phone");
  await page.waitForFunction(() => document.querySelector("#notice").textContent === "Phone number copied");
  assert.equal(await page.evaluate(() => window.copiedText), "+639560954120");
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("Clipboard unavailable"));
  });
  await page.click("#copy-phone");
  assert.equal(await page.evaluate(() => window.getSelection().toString()), "+63 956 095 4120");
  for (const selector of [".resume", "#contact a[download]"]) {
    const downloading = page.waitForEvent("download");
    await page.click(selector);
    const download = await downloading;
    assert.equal(download.suggestedFilename(), resumeFile);
    assert((await readFile(await download.path())).equals(resume), "Downloaded résumé must match the PDF");
  }
  await page.goto(root + "#project/yonder");
  await page.reload();
  await page.waitForSelector(".case-yonder");
  await page.click(".case .next");
  await page.waitForSelector(".case-navu");
  await page.close();
  console.log("Checked all projects at " + width + "px");
}
(async () => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "chrome" });
  try {
    await Promise.all([390, 1366].map((w) => check(browser, w)));
    assert.deepEqual(issues, []);
  } finally {
    await browser.close();
  }
})()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => server.close());
