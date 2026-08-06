class toolshopCheckoutPage {
  constructor(page) {
    this.page = page;
    this.navCart = page.locator('[data-test="nav-cart"]');
    this.productQuantity = page.locator('[data-test="product-quantity"]');
    this.cartQuantities = page.locator('input[data-test="product-quantity"], [data-test="product-quantity"]');
    this.proceed1 = page.locator('[data-test="proceed-1"]');
    this.proceed2 = page.locator('[data-test="proceed-2"]');
    this.proceed3 = page.locator('[data-test="proceed-3"]');
    this.paymentMethod = page.locator('[data-test="payment-method"]');
    this.finish = page.locator('[data-test="finish"]');
    this.paymentSuccess = page.locator('[data-test="payment-success-message"]');
    this.orderSuccess = page.getByText(/Thanks for your order|invoice number/i);
    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.navMyInvoices = page.locator('[data-test="nav-my-invoices"]');
    this.invoiceRows = page.locator("table tbody tr, [data-test='invoice-number']");
    this.street = page.locator('[data-test="street"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
  }

  async openCart() {
    await this.navCart.click();
  }

  async updateFirstItemQuantity(value) {
    const qty = this.page.locator('[data-test="product-quantity"]').first();
    await qty.fill(String(value));
    await qty.blur();
  }

  async proceedToCheckoutSignedIn() {
    await this.proceed1.click();
    await this.proceed2.click();
  }

  async fillBillingIfNeeded(user) {
    if (await this.street.isVisible().catch(() => false)) {
      await this.street.fill(user.street);
      await this.city.fill(user.city);
      await this.state.fill(user.state);
      await this.country.selectOption(user.country);
      await this.postalCode.fill(user.postalCode);
    }
  }

  async completeCashOnDelivery() {
    await this.proceed3.click();
    await this.paymentMethod.selectOption("cash-on-delivery");
    await this.finish.click();
    await this.finish.click();
  }

  async openMyInvoices() {
    await this.navMenu.click();
    await this.navMyInvoices.click();
  }
}

module.exports = { toolshopCheckoutPage };
