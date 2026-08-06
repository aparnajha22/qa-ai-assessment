require("dotenv").config();

class toolshopAuthPage {
  constructor(page) {
    this.page = page;
    this.navSignIn = page.locator('[data-test="nav-sign-in"]');
    this.email = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');
    this.loginSubmit = page.locator('[data-test="login-submit"]');
    this.registerLink = page.locator('[data-test="register-link"]');
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.dob = page.locator('[data-test="dob"]');
    this.street = page.locator('[data-test="street"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.country = page.locator('[data-test="country"]');
    this.phone = page.locator('[data-test="phone"]');
    this.registerSubmit = page.locator('[data-test="register-submit"]');
    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.navMyAccount = page.locator('[data-test="nav-my-account"]');
    this.pageTitle = page.locator('[data-test="page-title"]');
    this.loginError = page.locator('[data-test="login-error"]');
  }

  async gotoHome() {
    await this.page.goto(process.env.BASE_URL);
  }

  async openSignIn() {
    await this.gotoHome();
    await this.navSignIn.click();
  }

  async registerUser(user) {
    await this.openSignIn();
    await this.registerLink.click();
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.dob.fill(user.dob);
    await this.postalCode.fill(user.postalCode);
    await this.houseNumber.fill(user.houseNumber || "12");
    await this.street.fill(user.street);
    await this.city.fill(user.city);
    await this.state.fill(user.state);
    await this.country.selectOption(user.country);
    await this.phone.fill(user.phone);
    await this.email.fill(user.email);
    await this.password.fill(user.password);
    await this.registerSubmit.click();
    await this.page.waitForURL(/auth\/login/, { timeout: 15000 });
  }

  async login(email, password) {
    await this.openSignIn();
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginSubmit.click();
    await this.navMenu.waitFor({ state: "visible", timeout: 20000 });
  }

  async loginExpectFailure(email, password) {
    await this.openSignIn();
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginSubmit.click();
  }

  async openMyAccount() {
    await this.navMenu.click();
    await this.navMyAccount.click();
  }

  async openProfile() {
    await this.navMenu.click();
    await this.page.locator('[data-test="nav-my-profile"]').click();
  }
}

module.exports = { toolshopAuthPage };
