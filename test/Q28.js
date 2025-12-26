function nairaToUSD(nairaAmount) {
  const exchangeRate = 0.00069;
  return nairaAmount * exchangeRate;
}

let usd1 = nairaToUSD(1500);
console.log(usd1);
