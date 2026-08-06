class toolshopCatalogPage {
  constructor(page) {
    this.page = page;
    this.searchQuery = page.locator('[data-test="search-query"]');
    this.searchSubmit = page.locator('[data-test="search-submit"]');
    this.productNames = page.locator('[data-test="product-name"]');
    this.addToCart = page.locator('[data-test="add-to-cart"]');
    this.quantity = page.locator('[data-test="quantity"]');
    this.navHome = page.locator('[data-test="nav-home"]');
  }

  async expectProductsVisible() {
    await this.productNames.first().waitFor({ state: "visible" });
  }

  async openFirstProduct() {
    await this.productNames.first().click();
  }

  async search(keyword) {
    await this.searchQuery.fill(keyword);
    await this.searchSubmit.click();
  }

  async setQuantity(value) {
    await this.quantity.fill(String(value));
  }

  async addCurrentProductToCart() {
    await this.addToCart.click();
  }

  async goHome() {
    await this.navHome.click();
  }
}

module.exports = { toolshopCatalogPage };
