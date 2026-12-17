import { preview } from "vite";
let server = await preview({
  preview: { host: "127.0.0.1", port: 4187, strictPort: true },
});
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
let browser = await chromium.launch({ channel: "msedge", headless: true }),
  page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
try {
  page.setDefaultTimeout(4500);
  let errors = [];
  page.on("pageerror", (x) => {
    console.log(x.message);
    errors.push(x.message);
  });
  await page.goto("http://127.0.0.1:4187/");
  await page.waitForSelector("#cy canvas");
  await page.screenshot({ path: "home.png" });
  await page.goto("http://127.0.0.1:4187/#p=1&filters=1");
  await page.locator(".definition").first().waitFor({state:"attached"});
  assert.ok(await page.locator(".definition").count()>=165);
  await page.locator(".definition").first().locator("xpath=..").locator("summary").click();
  await page.locator(".definition").first().waitFor();
  await page.getByText("收起释义",{exact:true}).click();
  await page.getByText("显示释义",{exact:true}).waitFor();
  await page.goto("http://127.0.0.1:4187/#p=1&id=NaVILA");
  await page.locator(".reading").waitFor();
  assert.match(await page.getByText("▶ 演示视频 ↗").getAttribute("href"),/^https:\/\//);
  await page.goto("http://127.0.0.1:4187/#p=1&id=ANCHOR");
  await page.getByRole("heading",{name:/ANCHOR/}).first().waitFor();
  await page.locator(".reading").waitFor();
  await page.locator(".annotation summary").first().click();
  await page.locator(".annotation blockquote").first().waitFor();
  assert.match(await page.locator(".reading").innerText(),/阅读评注/);
  assert.match(await page.locator('.reading a').last().getAttribute('href'),/alphaxiv.org\/abs\/2612.02981/);
  await page.locator(".nav").first().click();
  for (let i of [1, 2, 3, 4, 5, 6, 7, 0]) {
    await page
      .locator(".nav")
      .nth(i ? i + 1 : 0)
      .click();
    await page.waitForTimeout(200);
    console.log(i, (await page.locator(".wrap").innerText()).slice(0, 25));
    if (i === 2 || i === 3) {
      await page
        .locator(".explorer")
        .screenshot({ path: "graph" + i + ".png" });
      const scale = async () =>
        parseInt(await page.locator(".scale").innerText());
      const before = await scale();
      await page.locator("#cy").hover();
      await page.mouse.wheel(0, -100);
      await page.waitForTimeout(200);
      const after = await scale();
      console.log("wheel", before, after);
      assert.ok(after / before > 1.42 && after / before < 1.57);
      await page.mouse.wheel(0, 100);
      await page.waitForTimeout(200);
      assert.ok(Math.abs((await scale()) - before) <= 1);
    }
    if (i === 2) {
      for (let view of ["dag", "time", ""]) {
        await page.selectOption("[data-key=layout]", view);
        await page.waitForSelector("#cy canvas");
      }
      await page.fill("#lookup", "ABot-N1");
      await page.press("#lookup", "Enter");
      await page.waitForSelector("#info h2 a");
    }
    if (i === 3) {
      await page.fill("#lookup", "ABot-N1");
      await page.press("#lookup", "Enter");
      await page.locator("#info h2 a").click();
      await page.waitForSelector("textarea");
    }
  }
  await page.locator(".nav").nth(5).click();
  for (let n of ["ABot-N1", "ABot-N0"])
    await page.getByRole("button", { name: n, exact: true }).click();
  assert.ok((await page.locator("table").innerText()).includes("Slow-Fast"));
  for (let format of ["CSV", "JSON", "Markdown"]) {
    const pending = page.waitForEvent("download");
    await page.getByRole("button", { name: format, exact: true }).click();
    assert.ok((await pending).suggestedFilename().startsWith("comparison"));
  }
  await page.locator(".nav").nth(2).click();
  await page
    .locator(".cards button.chip")
    .filter({ hasText: "Pixel Goal" })
    .first()
    .click();
  await page.waitForURL(/tags=/);
  await page.reload();
  await page.waitForSelector(".cards h2");
  assert.equal(await page.locator(".cards h2").count(), 1);
  await page.getByRole("link", { name: "科研日报" }).click();
  await page.waitForSelector(".candidate");
  await page.screenshot({ path: "daily.png" });
  await page.goto("http://127.0.0.1:4187/#p=8&day=2026-12-16");
  await page.waitForSelector(".takeaway");
  assert.equal(await page.locator(".gist").count(),12);
  await page.getByText("近七天对读",{exact:true}).click();
  await page.waitForSelector(".weekly a");
  assert.equal(await page.locator(".weekly a").count(),12)
  await page.locator(".weekly a").filter({hasText:"NavDATA"}).click();
  await page.waitForSelector(".takeaway")
  assert.match(await page.locator(".takeaway").innerText(),/动作标签/)
  await page.locator(".candidate").filter({ hasText: "NavDATA" }).click();
  await page.locator(".reviewNote summary").click();
  if (await page.locator('[data-decision="approved"]').count()) {
    await page.locator('[data-decision="approved"]').click();
    await page.waitForSelector("#downloadPaper");
    await page.reload();
    await page.waitForSelector("#downloadPaper");
    await page.evaluate(() => {
      window.open = (href) => {
        window.pending = href;
      };
    });
    await page.locator("#submitPaper").click();
    const target = await page.evaluate(() => window.pending);
    assert.ok(
      target.startsWith(
        "https://github.com/zhuzhichao03-ops/Robotics-Navigation-Wiki/issues/new?",
      ),
    );
    assert.match(new URL(target).searchParams.get("body"), /2612.24029/);
    const paper = page.waitForEvent("download");
    await page.locator("#downloadPaper").click();
    assert.equal((await paper).suggestedFilename(), "NavDATA.md");
  }
  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= 390),
  );
  await page.screenshot({ path: "daily-mobile.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".nav").first().click();
  await page.waitForSelector("#cy canvas");
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= 390),
  );
  await page.goto("http://127.0.0.1:4187/#p=9");
  await page.locator("#example").click();
  await page.locator("#provider").selectOption("qwen");
  await page.locator("#ids").fill("DUET,NaVILA");
  const taskUrl = new URL(await page.locator("#launch").getAttribute("href"));
  const task = JSON.parse(taskUrl.searchParams.get("body").split("\n").slice(1,-1).join("\n"));
  assert.equal(task.provider,"qwen");
  assert.deepEqual(task.scope,["DUET","NaVILA"]);
  assert.equal(task.agent,"paper-reader");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=390));
  await page.locator("#agent").selectOption("wiki-maintainer");
  await page.locator("#files").waitFor();
  await page.locator("#example").click();
  assert.match(await page.locator("#launch").getAttribute("href"), /wiki-maintainer/);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.httpServer.close();
}
