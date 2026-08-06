const { test, expect } = require("@playwright/test");
const { toolshopApi } = require("../../API/pageobjects/toolshopApi");
const { buildUniqueUser } = require("../../UI/resources/data/toolshopData");

test.describe("Toolshop API lifecycle", () => {
  /** @type {toolshopApi} */
  let api;

  test.beforeEach(async () => {
    api = new toolshopApi();
    await api.init();
  });

  test.afterEach(async () => {
    await api.dispose();
  });

  test("TC-API-01 Register new user successfully @smoke @regression", async () => {
    const response = await api.register(buildUniqueUser());
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.email).toBe(api.user.email);
    expect(body.id).toBeTruthy();
  });

  test("TC-API-02 Login returns bearer token @smoke @regression", async () => {
    await api.register(buildUniqueUser());
    const response = await api.login();
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.access_token).toBeTruthy();
    expect(body.token_type).toBe("bearer");
  });

  test("TC-API-03 Create cart with valid token @smoke @regression", async () => {
    await api.register(buildUniqueUser());
    await api.login();
    const response = await api.createCart();
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.id).toBeTruthy();
  });

  test("TC-API-04 List products and add item to cart @smoke @regression", async () => {
    await api.register(buildUniqueUser());
    await api.login();
    await api.createCart();

    const productsResp = await api.getProducts();
    expect(productsResp.status()).toBe(200);
    const products = await productsResp.json();
    const productId = products.data[0].id;

    const addResp = await api.addProductToCart(productId, 2);
    expect(addResp.status()).toBe(200);
    const addBody = await addResp.json();
    expect(addBody.result).toMatch(/added|updated/i);
  });

  test("TC-API-05 Verify cart contents after add @smoke @regression", async () => {
    await api.register(buildUniqueUser());
    await api.login();
    await api.createCart();
    const products = await (await api.getProducts()).json();
    const productId = products.data[0].id;
    await api.addProductToCart(productId, 2);

    const cartResp = await api.getCart();
    expect(cartResp.status()).toBe(200);
    const cart = await cartResp.json();
    expect(cart.cart_items.length).toBeGreaterThan(0);
    expect(cart.cart_items[0].quantity).toBe(2);
    expect(cart.cart_items[0].product_id).toBe(productId);
  });

  test("TC-API-06 Generate COD invoice for cart @smoke @regression", async () => {
    await api.register(buildUniqueUser());
    await api.login();
    await api.createCart();
    const products = await (await api.getProducts()).json();
    await api.addProductToCart(products.data[0].id, 1);

    const invResp = await api.createInvoice();
    expect(invResp.status()).toBe(201);
    const invoice = await invResp.json();
    expect(invoice.invoice_number).toMatch(/^INV-/);
    expect(invoice.id).toBeTruthy();
  });

  test("TC-API-07 Login fails with invalid password @regression", async () => {
    await api.register(buildUniqueUser());
    const response = await api.login(api.user.email, "WrongPass#999");
    expect(response.status()).toBe(401);
  });

  test("TC-API-08 Invoice fails for invalid billing country combo @regression", async () => {
    await api.register(buildUniqueUser());
    await api.login();
    await api.createCart();
    const products = await (await api.getProducts()).json();
    await api.addProductToCart(products.data[0].id, 1);

    const invResp = await api.createInvoice(api.cartId, api.getInvalidBilling());
    expect(invResp.status()).toBe(422);
  });
});
