class toolshopCheckoutPage {
  constructor(page) {
    this.page = page;
    this.navCart = page.locator('[data-test="nav-cart"]');
    this.productQuantity = page.locator('[data-test="product-quantity"]');
    this.productTitle = page.locator('[data-test="product-title"]');
    this.proceed1 = page.locator('[data-test="proceed-1"]');
    this.proceed2 = page.locator('[data-test="proceed-2"]');
    this.proceed3 = page.locator('[data-test="proceed-3"]');
    this.paymentMethod = page.locator('[data-test="payment-method"]');
    this.finish = page.locator('[data-test="finish"]');
    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.navMyInvoices = page.locator('[data-test="nav-my-invoices"]');
    this.street = page.locator('[data-test="street"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.checkoutEmail = page.locator('[data-test="email"]');
    this.checkoutPassword = page.locator('[data-test="password"]');
    this.checkoutLogin = page.locator('[data-test="login-submit"]');
  }

  async openCart() {
    await this.navCart.click();
    await this.productTitle.first().waitFor({ state: "visible", timeout: 15000 });
  }

  async updateFirstItemQuantity(value) {
    const qty = this.productQuantity.first();
    await qty.fill(String(value));
    await qty.blur();
  }

  async proceedSignedInAndPayCOD(user) {
    await this.proceed1.click();

    // Checkout sign-in step (if session not carried)
    if (await this.checkoutLogin.isVisible().catch(() => false)) {
      await this.checkoutEmail.fill(user.email);
      await this.checkoutPassword.fill(user.password);
      await this.checkoutLogin.click();
    }

    await this.proceed2.waitFor({ state: "visible", timeout: 20000 });
    await this.proceed2.click();

    if (await this.country.isVisible().catch(() => false)) {
      await this.country.selectOption(user.country);
    }
    await this.postalCode.fill(user.postalCode);
    await this.houseNumber.fill(user.houseNumber || "12");
    await this.page.waitForTimeout(1000);
    await this.houseNumber.fill(user.houseNumber || "12");
    if (!(await this.street.inputValue())) {
      await this.street.fill(user.street);
    }
    if (!(await this.city.inputValue())) {
      await this.city.fill(user.city);
    }
    if (!(await this.state.inputValue())) {
      await this.state.fill(user.state);
    }
    await this.proceed3.click({ timeout: 20000 });
    await this.paymentMethod.selectOption("cash-on-delivery");
    await this.finish.click();
    await this.page.getByText(/Payment was successful/i).waitFor({ state: "visible", timeout: 15000 });
    await this.finish.click();
    await this.page.getByText(/Thanks for your order|invoice number/i).waitFor({
      state: "visible",
      timeout: 20000,
    });
  }

  async openMyInvoices() {
    await this.navMenu.click();
    await this.navMyInvoices.click();
  }
}

module.exports = { toolshopCheckoutPage };
