const { toolshopAuthPage } = require("./toolshopAuthPage");
const { toolshopCatalogPage } = require("./toolshopCatalogPage");
const { toolshopCheckoutPage } = require("./toolshopCheckoutPage");

class ToolshopPOManager {
  constructor(page) {
    this.page = page;
    this.authPage = new toolshopAuthPage(page);
    this.catalogPage = new toolshopCatalogPage(page);
    this.checkoutPage = new toolshopCheckoutPage(page);
  }

  getAuthPage() {
    return this.authPage;
  }

  getCatalogPage() {
    return this.catalogPage;
  }

  getCheckoutPage() {
    return this.checkoutPage;
  }
}

module.exports = { ToolshopPOManager };
