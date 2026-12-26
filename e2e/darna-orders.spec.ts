import { expect, test } from "@playwright/test";
import { toDarnaOrder } from "../convex/darnaOrders";

// Pure-function test of the order sent to Electro Darna (no browser, no network).
const order: Parameters<typeof toDarnaOrder>[0] = {
  _creationTime: 1798250000000.4,
  number: "EC261226-AB12",
  fullName: "Client Test",
  phone: "0600000000",
  city: "Casablanca",
  address: "1 rue Test",
  subtotal: 398050,
  shippingFee: 4000,
  total: 402050,
  items: [{ name: "Four", sku: "FOUR-1", unitPrice: 199025, quantity: 2, lineTotal: 398050 }],
};

test("amounts are converted from centimes to MAD and empty fields are left out", () => {
  expect(JSON.parse(JSON.stringify(toDarnaOrder(order)))).toEqual({
    number: "EC261226-AB12",
    createdAt: 1798250000000,
    customer: { name: "Client Test", phone: "0600000000", city: "Casablanca", address: "1 rue Test" },
    items: [{ name: "Four", sku: "FOUR-1", quantity: 2, unitPrice: 1990.25, lineTotal: 3980.5 }],
    subtotal: 3980.5,
    discount: 0,
    deliveryFee: 40,
    total: 4020.5,
    paymentMethod: "cod",
  });
});

test("the customer's email and note are sent when present", () => {
  const { customer } = toDarnaOrder({ ...order, email: "client@example.com", customerNote: "Appeler avant" });
  expect(customer).toMatchObject({ email: "client@example.com", note: "Appeler avant" });
});
