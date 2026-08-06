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
    await expect(page).toHaveURL(/auth\/login|\/#\/auth\/login/);
    await auth.login(user.email, user.password);
    await expect(auth.navMenu).toBeVisible({ timeout: 15000 });
    await auth.openMyAccount();
    await expect(page.getByText(user.firstName, { exact: false }).first()).toBeVisible();
    await expect(page.getByText(user.email, { exact: false }).first()).toBeVisible();
  });

  test("TC-UI-02 Home page shows product catalog @smoke @regression", async () => {
    await auth.gotoHome();
    await catalog.expectProductsVisible();
    await expect(catalog.productNames.first()).toBeVisible();
  });

  test("TC-UI-03 Login fails with incorrect password @regression", async ({ page }) => {
    const user = buildUniqueUser();
    await auth.registerUser(user);
    await auth.login(user.email, "WrongPass#999");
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
    await catalog.openFirstProduct();
    await catalog.addCurrentProductToCart();
    await page.waitForTimeout(1000);
    await catalog.goHome();
    await catalog.productNames.nth(1).click();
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
    await catalog.openFirstProduct();
    await catalog.addCurrentProductToCart();
    await page.waitForTimeout(1000);
    await checkout.openCart();
    await checkout.proceedToCheckoutSignedIn();
    await checkout.completeCashOnDelivery();
    await expect(page.getByText(/Thanks for your order|Payment was successful|invoice/i).first()).toBeVisible({
      timeout: 20000,
    });
    await checkout.openMyInvoices();
    await expect(page.locator("table tbody tr").first()).toBeVisible({ timeout: 15000 });
  });

  test("TC-UI-07 Open product detail from catalog @regression", async ({ page }) => {
    await auth.gotoHome();
    const name = await catalog.productNames.first().innerText();
    await catalog.openFirstProduct();
    await expect(page.getByRole("heading", { name })).toBeVisible();
    await expect(catalog.addToCart).toBeVisible();
  });
});
