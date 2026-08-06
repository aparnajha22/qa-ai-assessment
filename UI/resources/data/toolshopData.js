const { faker } = require("@faker-js/faker");

function buildUniqueUser() {
  const stamp = Date.now();
  return {
    firstName: faker.person.firstName().slice(0, 12),
    lastName: faker.person.lastName().slice(0, 12),
    email: `qa.toolshop.${stamp}@mail.com`,
    password: `Toolshop#Qa${stamp}`,
    dob: "1990-05-15",
    phone: "5551234567",
    street: "Test Street 1",
    houseNumber: "12",
    city: "New York",
    state: "NY",
    country: "US",
    postalCode: "10001",
  };
}

const invoiceBilling = {
  billing_street: "Zoey Shore",
  billing_city: "Hesselbury",
  billing_state: "Florida",
  billing_country: "TG",
  billing_postal_code: "1234AA",
  payment_method: "cash-on-delivery",
  payment_details: {},
};

const invalidInvoiceBilling = {
  billing_street: "123 Main St",
  billing_city: "New York",
  billing_state: "NY",
  billing_country: "US",
  billing_postal_code: "10001",
  payment_method: "cash-on-delivery",
  payment_details: {},
};

module.exports = {
  buildUniqueUser,
  invoiceBilling,
  invalidInvoiceBilling,
};
