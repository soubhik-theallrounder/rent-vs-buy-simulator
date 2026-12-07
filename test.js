const assert = require("assert");
const L = require("./logic.js");
const base = { price: 8000000, downPct: 20, closingPct: 7, rate: 8.75, tenure: 20, appreciation: 6, maintPct: 1, taxPct: 0.2, sellPct: 2, rent: 25000, rentGrowth: 5, invReturn: 10, years: 15 };
const r = L.simulate(base);
assert.strictEqual(r.rows.length, 15);
assert(Math.abs(L.emi(1000000, 9, 20) - 8997.26) < 0.01);
// strong appreciation and low investment return favour buying
const buyish = L.simulate({ ...base, appreciation: 10, invReturn: 6 });
assert.strictEqual(buyish.winner, "buy");
// flat prices and strong investment returns favour renting
const rentish = L.simulate({ ...base, appreciation: 1, invReturn: 12, rent: 15000 });
assert.strictEqual(rentish.winner, "rent");
// buyer's net worth improves with appreciation
assert(L.simulate({ ...base, appreciation: 8 }).buyerNW > r.buyerNW);
// renter's net worth improves with investment return
assert(L.simulate({ ...base, invReturn: 12 }).renterNW > r.renterNW);
// loan balance is zero once the tenure is over
assert(L.simulate({ ...base, years: 25 }).rows[24].balance < 1);
// higher rent helps the buyer
assert(L.simulate({ ...base, rent: 40000 }).buyerNW - L.simulate({ ...base, rent: 40000 }).renterNW > r.buyerNW - r.renterNW);
console.log("all rent vs buy tests passed");
