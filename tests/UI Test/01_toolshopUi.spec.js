const { test, expect } = require("@playwright/test");
const { ToolshopPOManager } = require("../../UI/pageobjects/ToolshopPOManager");
const { buildUniqueUser } = require("../../UI/resources/data/toolshopData");

test.describe("Toolshop UI flows", () => {
  /** @type {import('../../UI/pageobjects/ToolshopPOManager').ToolshopPOManager} */
  let pom;
  let auth;
  let catalog;
  let checkout;

  test.beforeEach(async ({ page }) => {
    pom = new ToolshopPOManager(page);
    auth = pom.getAuthPage();
    catalog = pom.getCatalogPage();
    checkout = pom.getCheckoutPage();
  });

  test("TC-UI-01 Register, login and open profile @smoke @regression", async ({ page }) => {
    const user = buildUniqueUser();
    await auth.registerUser(user);
    await expect(page).toHaveURL(/auth\/login/);
    await auth.login(user.email, user.password);
    await expect(auth.navMenu).toBeVisible({ timeout: 15000 });
    await auth.openProfile();
    await expect(page.locator('[data-test="email"], input[type="email"]').first()).toHaveValue(user.email);
    await expect(page.getByText(user.firstName, { exact: false }).first()).toBeVisible();
  });

  test("TC-UI-02 Home page shows product catalog @smoke @regression", async () => {
    await auth.gotoHome();
    await catalog.expectProductsVisible();
    await expect(catalog.productNames.first()).toBeVisible();
  });

  test("TC-UI-03 Login fails with incorrect password @regression", async ({ page }) => {
    const user = buildUniqueUser();
    await auth.registerUser(user);
    await auth.loginExpectFailure(user.email, "WrongPass#999");
    await expect(auth.loginError).toBeVisible({ timeout: 10000 });
  });

  test("TC-UI-04 Search products by keyword @regression", async ({ page }) => {
    await auth.gotoHome();
    await catalog.search("pliers");
    await catalog.expectProductsVisible();
    const names = await catalog.productNames.allTextContents();
    expect(names.some((n) => /plier/i.test(n))).toBeTruthy();
  });

  test("TC-UI-05 Add product to cart and update quantity @smoke @regression", async ({ page }) => {
    const user = buildUniqueUser();
    await auth.registerUser(user);
    await auth.login(user.email, user.password);
    await auth.gotoHome();
    await catalog.expectProductsVisible();
    await catalog.openInStockProduct();
    await catalog.addCurrentProductToCart();
    await page.locator('[data-test="nav-cart"]').waitFor({ state: "visible", timeout: 10000 });
    await catalog.goHome();
    await catalog.expectProductsVisible();
    await catalog.openInStockProduct();
    await catalog.addCurrentProductToCart();
    await checkout.openCart();
    await checkout.updateFirstItemQuantity(3);
    await expect(page.locator('[data-test="product-quantity"]').first()).toHaveValue("3");
  });

  test("TC-UI-06 COD checkout with double confirm shows invoice @smoke @regression", async ({ page }) => {
    const user = buildUniqueUser();
    await auth.registerUser(user);
    await auth.login(user.email, user.password);
    await auth.gotoHome();
    await catalog.expectProductsVisible();
    await catalog.openInStockProduct();
    await catalog.addCurrentProductToCart();
    await page.locator('[data-test="nav-cart"]').waitFor({ state: "visible", timeout: 10000 });
    await checkout.openCart();
    await checkout.proceedSignedInAndPayCOD(user);
    await expect(page.getByText(/Thanks for your order|invoice number/i).first()).toBeVisible({
      timeout: 5000,
    });
    await checkout.openMyInvoices();
    await expect(page.locator("table tbody tr").first()).toBeVisible({ timeout: 15000 });
  });

  test("TC-UI-07 Open in-stock product detail from catalog @regression", async ({ page }) => {
    await auth.gotoHome();
    await catalog.expectProductsVisible();
    await catalog.openInStockProduct();
    await expect(page.locator('[data-test="product-name"]')).toBeVisible();
    await expect(catalog.addToCart).toBeEnabled();
  });
});
