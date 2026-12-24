import { test, expect } from "@playwright/test";
for (const width of [1440, 820, 375])
  test("Website at " + width, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.route("https://www.google.com/**", (r) =>
      r.fulfill({ body: "" }),
    );
    await page.setViewportSize({ width, height: 925 });
    for (const route of ["/about", "/orders", "/contact", "/"]) {
      await page.goto(route);
      await page.locator("h2").first().waitFor();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
    await page.locator(".hero img").evaluate((img) => img.decode());
    await page.waitForTimeout(500);
    await page.screenshot({ path: "test-results/home" + width + ".png" });
    await page.getByLabel("Next photo").click();
    await expect(page.locator(".hero img")).toHaveAttribute(
      "src",
      /green-divided/,
    );
    await page.getByLabel("Previous photo").click();
    await expect(page.locator(".hero img")).toHaveAttribute(
      "src",
      /assortment/,
    );
    await page.getByText("Explore Products").click();
    await expect(page.locator("article")).toHaveCount(11);
    const images = await page
      .locator("article img")
      .evaluateAll((nodes) => nodes.map((img) => img.src));
    expect(new Set(images).size).toBe(images.length);
    await page.getByRole("button", { name: "Cups & Glasses" }).click();
    await expect(page.locator("article")).toHaveCount(1);
    await page.locator("article select").selectOption("Tea Cup 80ml");
    await expect(page.locator("article a")).toHaveAttribute("href", /80ml/);
    await page.getByRole("searchbox").fill("65ml");
    await page.locator("article button").click();
    await expect(page.locator("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    expect(
      decodeURIComponent(await page.locator("article a").getAttribute("href")),
    ).toContain(
      "917499093367?text=Hello Nirvighna Paperware, I am interested in Tea Cup 65ml",
    );
    await page.getByText("Get a Quote").first().click();
    await page.evaluate(() => (window.open = (url) => (window.enquiry = url)));
    await page.locator("form button").click();
    expect(await page.evaluate(() => window.enquiry)).toBeUndefined();
    for (const [field, value] of Object.entries({
      "Customer Name": "Test",
      "Mobile Number": "9000000000",
      "Required Quantity": "150",
      "Delivery Location": "Karjat",
    }))
      await page.getByLabel(field).fill(value);
    await page.getByLabel("Product Selection").selectOption("Glass");
    await page.locator("form button").click();
    expect(
      decodeURIComponent(await page.evaluate(() => window.enquiry)),
    ).toContain(
      "Product: Glass\nRequired Quantity: 150\nDelivery Location: Karjat",
    );
    expect(errors).toEqual([]);
  });
