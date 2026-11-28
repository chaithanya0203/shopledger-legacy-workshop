const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');

test('invoice applies the booked discount before HSN tax', () => {
  const order = {
    items: [{ id: 1, price: 2000, qty: 1, hsn: '1006' }],
    coupon: 'SAVE10', discount: 150
  };
  const printed = invoice.computeInvoiceFigures(order);
  assert.equal(printed.discount, 150);
  assert.equal(printed.tax, 92.50);
  assert.equal(printed.total, 1942.50);
});
