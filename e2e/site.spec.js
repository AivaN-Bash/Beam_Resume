import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { contactInfo, pageMetadata } from "../src/data/portfolio.js";

const routes = Object.entries(pageMetadata);
const publicBaseUrl = "https://aivan-bash.github.io/Beam_Resume/";
const viewports = [
  { width: 320, height: 740, name: "small phone" },
  { width: 390, height: 844, name: "phone" },
  { width: 768, height: 1024, name: "tablet portrait" },
  { width: 1024, height: 768, name: "tablet landscape" },
  { width: 1440, height: 960, name: "desktop" },
];

function routeUrl(route) {
  return route === "/" ? "" : `${route.slice(1)}/`;
}

for (const [route, metadata] of routes) {
  test(`${route} loads directly with its own metadata and no horizontal overflow`, async ({ page }) => {
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      const response = await page.goto(routeUrl(route), { waitUntil: "domcontentloaded" });
      expect(response?.status(), `${route} should load at ${viewport.name}`).toBe(200);
      const staticHtml = await response.text();
      const canonicalUrl = route === "/"
        ? publicBaseUrl
        : new URL(route.slice(1), publicBaseUrl).href;
      expect(staticHtml).toContain(`<title>${metadata.title}</title>`);
      expect(staticHtml).toContain(`<link rel="canonical" href="${canonicalUrl}" />`);
      expect(staticHtml).toContain('href="/Beam_Resume/pt-mark.svg"');
      await expect(page.locator("main h1")).toBeVisible();
      await expect(page).toHaveTitle(metadata.title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", metadata.description);

      const dimensions = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(dimensions.scrollWidth, `${route} overflows at ${viewport.name}`).toBeLessThanOrEqual(dimensions.clientWidth + 1);
    }

    expect(pageErrors, `${route} should not throw browser errors`).toEqual([]);
  });
}

test("TAeOH, MONO/VAULT, Hall of Fame, and Hotel Self Check-in appear in featured order", async ({ page }) => {
  await page.goto(routeUrl("/projects"), { waitUntil: "domcontentloaded" });

  const taeohProject = page.locator(".timeline-item").first();
  await expect(taeohProject.locator("h2")).toHaveText("TAeOH テオ — VTuber Platform");
  await expect(taeohProject.getByRole("link", { name: /View live website/ }))
    .toHaveAttribute("href", "https://frontend-cdov.vercel.app");
  await expect(taeohProject.getByRole("link", { name: /View source on GitHub/ }))
    .toHaveAttribute("href", "https://github.com/AivaN-Bash/TAeOH");
  await expect(taeohProject.locator(".taeoh-studio-canvas"))
    .toBeVisible();

  const monoVaultProject = page.locator(".timeline-item").nth(1);
  await expect(monoVaultProject.locator("h2")).toHaveText("MONO/VAULT — Editorial Marketplace");
  await expect(monoVaultProject.getByRole("link", { name: /View live website/ }))
    .toHaveAttribute("href", "https://marketplacemono.vercel.app");
  await expect(monoVaultProject.getByRole("link", { name: /View source on GitHub/ }))
    .toHaveAttribute("href", "https://github.com/AivaN-Bash/Marketplace_MONO");
  await expect(monoVaultProject.locator(".mono-vault-canvas"))
    .toBeVisible();

  const hallOfFameProject = page.locator(".timeline-item").nth(2);
  await expect(hallOfFameProject.locator("h2")).toHaveText("Hall of Fame");
  await expect(hallOfFameProject.getByRole("link", { name: /View live website/ }))
    .toHaveAttribute("href", "https://web-two-theta-28.vercel.app");
  await expect(hallOfFameProject.getByRole("link", { name: /View source on GitHub/ }))
    .toHaveAttribute("href", "https://github.com/AivaN-Bash/Hall_of_Frame");
  await expect(hallOfFameProject.locator(".hall-of-fame-canvas"))
    .toBeVisible();

  const hotelProject = page.locator(".timeline-item").nth(3);
  await expect(hotelProject.locator("h2")).toHaveText("Hotel Self Check-in");
  await expect(hotelProject.getByRole("link", { name: /Try the hotel kiosk/ }))
    .toHaveAttribute("href", "https://frontend-nine-kohl-nzqk24mi4s.vercel.app/");
  await expect(hotelProject.getByRole("link", { name: /View source on GitHub/ }))
    .toHaveAttribute("href", "https://github.com/AivaN-Bash/Hotel_Checkin");
  await expect(hotelProject.locator(".hotel-checkin-canvas"))
    .toBeVisible();
});

test("mobile navigation opens, closes with Escape, and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("", { waitUntil: "domcontentloaded" });

  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  const closeToggle = page.getByRole("button", { name: "Close navigation" });
  await expect(closeToggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: /About/ })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
});

test("home parallax uses the existing portrait and skyline with a smaller phone range", async ({ page }) => {
  const portrait = page.locator(".hero-portrait img[data-scroll-parallax]");
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("", { waitUntil: "domcontentloaded" });
  await expect(portrait).toBeVisible();
  await page.evaluate(() => { document.scrollingElement.scrollTop = 550; });

  const readOffset = () => portrait.evaluate((element) => Number.parseFloat(
    getComputedStyle(element).getPropertyValue("--scroll-parallax-y"),
  ));
  await expect.poll(readOffset).toBeGreaterThan(5);
  const desktopOffset = await readOffset();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => { document.scrollingElement.scrollTop = 0; });
  await page.evaluate(() => { document.scrollingElement.scrollTop = 550; });
  await expect.poll(readOffset).toBeGreaterThan(0);
  expect(await readOffset()).toBeLessThan(desktopOffset);
});

test("reduced-motion mode renders a still canvas scene without starting its frame loop", async ({ page }) => {
  await page.addInitScript(() => {
    const originalFillText = CanvasRenderingContext2D.prototype.fillText;
    const originalRequestAnimationFrame = window.requestAnimationFrame;
    window.__canvasTextPaints = 0;
    window.__canvasFrameRequests = 0;
    CanvasRenderingContext2D.prototype.fillText = function (...args) {
      window.__canvasTextPaints += 1;
      return originalFillText.apply(this, args);
    };
    window.requestAnimationFrame = function (callback) {
      window.__canvasFrameRequests += 1;
      return originalRequestAnimationFrame.call(this, callback);
    };
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("", { waitUntil: "domcontentloaded" });
  await expect.poll(() => page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(true);
  await expect(page.locator(".hero-skyline-canvas")).toBeVisible();
  await expect(page.locator(".hero-portrait img")).toHaveCSS("transform", "none");
  await expect.poll(() => page.evaluate(() => window.__canvasTextPaints)).toBeGreaterThan(0);
  await page.waitForTimeout(1000);
  const activity = await page.evaluate(() => ({
    textPaints: window.__canvasTextPaints,
    frameRequests: window.__canvasFrameRequests,
  }));
  expect(activity.textPaints).toBeGreaterThan(0);
  expect(activity.frameRequests).toBeLessThan(3);
});

test("primary pages meet the automated WCAG 2.1 A and AA checks", async ({ page }) => {
  for (const route of ["/", "/about", "/experience", "/projects", "/skills", "/contact"]) {
    await page.goto(routeUrl(route), { waitUntil: "domcontentloaded" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations, `${route} accessibility violations`).toEqual([]);
  }
});

test("initial keyboard tab starts at skip link and route navigation focuses main", async ({ page }) => {
  await page.goto("", { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeAttached();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();

  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "About" }).click();
  await expect(page.locator("#main-content")).toBeFocused();
});

test("contact page renders centralized contact details", async ({ page }) => {
  await page.goto(routeUrl("/contact"), { waitUntil: "domcontentloaded" });
  await expect(page.getByRole("link", { name: /Email me/ })).toHaveAttribute("href", `mailto:${contactInfo.email}`);
  await expect(page.getByRole("link", { name: new RegExp(contactInfo.phoneDisplay) })).toHaveAttribute("href", contactInfo.phoneHref);
  await expect(page.getByText(contactInfo.location)).toBeVisible();
});

test("home closing section keeps mobile horizontal padding and stays within viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("", { waitUntil: "domcontentloaded" });

  const metrics = await page.locator(".closing").evaluate((section) => {
    const style = getComputedStyle(section);
    const heading = section.querySelector("h2")?.getBoundingClientRect();
    const button = section.querySelector(".button")?.getBoundingClientRect();
    return {
      paddingLeft: Number.parseFloat(style.paddingLeft),
      paddingRight: Number.parseFloat(style.paddingRight),
      headingLeft: heading?.left ?? 0,
      headingRight: heading?.right ?? 0,
      buttonLeft: button?.left ?? 0,
      viewportWidth: document.documentElement.clientWidth,
    };
  });

  expect(metrics.paddingLeft).toBeGreaterThanOrEqual(16);
  expect(metrics.paddingRight).toBeGreaterThanOrEqual(16);
  expect(metrics.headingLeft).toBeGreaterThanOrEqual(metrics.paddingLeft - 1);
  expect(metrics.headingRight).toBeLessThanOrEqual(metrics.viewportWidth - metrics.paddingRight + 1);
  expect(metrics.buttonLeft).toBeGreaterThanOrEqual(metrics.paddingLeft - 1);
});

test("site stays locked to its dark theme in both light and dark browser color schemes", async ({ page }) => {
  for (const colorScheme of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme });
    await page.goto("", { waitUntil: "domcontentloaded" });
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute("content", "only dark");
    const theme = await page.evaluate(() => ({
      htmlBg: getComputedStyle(document.documentElement).backgroundColor,
      bodyBg: getComputedStyle(document.body).backgroundColor,
      bodyColor: getComputedStyle(document.body).color,
      colorScheme: getComputedStyle(document.documentElement).colorScheme,
    }));
    expect(theme.htmlBg, `html bg in ${colorScheme} mode`).toBe("rgb(1, 4, 14)");
    expect(theme.bodyBg, `body bg in ${colorScheme} mode`).toBe("rgb(1, 4, 14)");
    expect(theme.bodyColor, `body ink in ${colorScheme} mode`).toBe("rgb(217, 226, 231)");
    expect(theme.colorScheme, `color-scheme in ${colorScheme} mode`).toContain("dark");
  }
});

test("home scroll-reveal replays when scrolled below viewport and stays visible above", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("", { waitUntil: "domcontentloaded" });

  const target = page.locator(".explore-header");
  await expect(target).toHaveClass(/scroll-reveal-pending/);
  await expect(target).not.toHaveClass(/scroll-reveal-visible/);

  await target.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(target).toHaveClass(/scroll-reveal-visible/);
  await expect(target).not.toHaveClass(/scroll-reveal-pending/);

  await page.evaluate(() => {
    document.scrollingElement.scrollTop = document.documentElement.scrollHeight;
  });
  await expect.poll(() => target.evaluate((el) => el.getBoundingClientRect().bottom)).toBeLessThan(0);
  await expect(target).toHaveClass(/scroll-reveal-visible/);
  await expect(target).not.toHaveClass(/scroll-reveal-pending/);

  await page.evaluate(() => {
    document.scrollingElement.scrollTop = 0;
  });
  await expect(target).toHaveClass(/scroll-reveal-pending/);
  await expect(target).not.toHaveClass(/scroll-reveal-visible/);

  await target.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(target).toHaveClass(/scroll-reveal-visible/);
  await expect(target).not.toHaveClass(/scroll-reveal-pending/);
});
