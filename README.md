# rent-vs-buy-simulator

A web app that answers the rent or buy question with numbers instead of opinion. The buyer pays the EMI, maintenance and property tax, and owns a home that grows in value. The renter pays rent and invests the down payment plus whatever they save each month compared with the buyer. The app tracks both net worths year by year and shows when, if ever, buying pulls ahead.

**Live app:** https://soubhik-theallrounder.github.io/rent-vs-buy-simulator/

## Things worth knowing
- The result swings a lot with home price growth and the return you assume on investments. Try a few values.
- No income tax benefits on the home loan are included, and all assumptions stay constant over the period.

## Run it
Open `index.html` in a browser. The maths is in `logic.js`, and `node test.js` runs the tests.

MIT licensed.
