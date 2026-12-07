// Rent versus buy: compares net worth of a buyer and a renter who invests the difference.
function emi(principal, annualRatePct, years) {
  const n = years * 12, r = annualRatePct / 1200;
  if (principal <= 0) return 0;
  if (r === 0) return principal / n;
  const f = Math.pow(1 + r, n);
  return principal * r * f / (f - 1);
}
function simulate(p) {
  const down = p.price * p.downPct / 100, loan = p.price - down;
  const payment = emi(loan, p.rate, p.tenure);
  const rm = p.rate / 1200, gm = Math.pow(1 + p.invReturn / 100, 1 / 12) - 1;
  let bal = loan, rent = p.rent, renterPot = down + p.price * p.closingPct / 100, buyerPot = 0;
  const rows = []; let breakeven = null;
  for (let m = 1; m <= p.years * 12; m++) {
    const interest = bal * rm;
    const principalPaid = m <= p.tenure * 12 ? payment - interest : 0;
    const pay = m <= p.tenure * 12 ? payment : 0;
    bal = Math.max(bal - principalPaid, 0);
    const yearIdx = Math.floor((m - 1) / 12);
    const value = p.price * Math.pow(1 + p.appreciation / 100, m / 12);
    const holding = (p.price * Math.pow(1 + p.appreciation / 100, yearIdx)) * (p.maintPct + p.taxPct) / 100 / 12;
    const buyerOut = pay + holding;
    const renterOut = rent;
    renterPot *= 1 + gm; buyerPot *= 1 + gm;
    // whoever spends less invests the difference
    if (buyerOut > renterOut) renterPot += buyerOut - renterOut; else buyerPot += renterOut - buyerOut;
    if (m % 12 === 0) {
      const y = m / 12;
      const buyerNW = value * (1 - p.sellPct / 100) - bal + buyerPot;
      const renterNW = renterPot;
      if (breakeven === null && buyerNW > renterNW) breakeven = y;
      rows.push({ year: y, value, balance: bal, buyerNW, renterNW, rent });
      rent *= 1 + p.rentGrowth / 100;
    }
  }
  const last = rows[rows.length - 1];
  return { rows, payment, breakeven, buyerNW: last.buyerNW, renterNW: last.renterNW, winner: last.buyerNW > last.renterNW ? "buy" : "rent" };
}
if (typeof module !== "undefined") module.exports = { emi, simulate };
