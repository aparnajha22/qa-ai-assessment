require("dotenv").config();
const { request, expect } = require("@playwright/test");
const {
  buildUniqueUser,
  invoiceBilling,
  invalidInvoiceBilling,
} = require("../../UI/resources/data/toolshopData");

class toolshopApi {
  constructor() {
    this.baseURL = process.env.API_URL || process.env.URL;
    this.context = null;
    this.token = null;
    this.user = null;
    this.cartId = null;
  }

  async init() {
    this.context = await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
  }

  authHeaders() {
    return {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${this.token}`,
    };
  }

  async register(user = buildUniqueUser()) {
    this.user = user;
    const response = await this.context.post("/users/register", {
      data: {
        first_name: user.firstName,
        last_name: user.lastName,
        email: user.email,
        password: user.password,
        dob: user.dob,
        phone: user.phone,
        address: {
          street: user.street,
          city: user.city,
          state: user.state,
          country: user.country,
          postal_code: user.postalCode,
        },
      },
    });
    return response;
  }

  async login(email = this.user?.email, password = this.user?.password) {
    const response = await this.context.post("/users/login", {
      data: { email, password },
    });
    if (response.ok()) {
      const body = await response.json();
      this.token = body.access_token;
    }
    return response;
  }

  async createCart() {
    const response = await this.context.post("/carts", {
      headers: this.authHeaders(),
    });
    if (response.ok()) {
      const body = await response.json();
      this.cartId = body.id;
    }
    return response;
  }

  async getProducts() {
    return this.context.get("/products?page=1");
  }

  async addProductToCart(productId, quantity = 1, cartId = this.cartId) {
    return this.context.post(`/carts/${cartId}`, {
      headers: this.authHeaders(),
      data: { product_id: productId, quantity },
    });
  }

  async getCart(cartId = this.cartId) {
    return this.context.get(`/carts/${cartId}`, {
      headers: this.authHeaders(),
    });
  }

  async createInvoice(cartId = this.cartId, billing = invoiceBilling) {
    return this.context.post("/invoices", {
      headers: this.authHeaders(),
      data: {
        ...billing,
        cart_id: cartId,
      },
    });
  }

  async createInvoiceUnauthorized(cartId, billing = invoiceBilling) {
    return this.context.post("/invoices", {
      data: {
        ...billing,
        cart_id: cartId,
      },
    });
  }

  getInvalidBilling() {
    return invalidInvoiceBilling;
  }

  async dispose() {
    if (this.context) {
      await this.context.dispose();
    }
  }
}

module.exports = { toolshopApi, expect };
