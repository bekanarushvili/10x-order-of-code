const price = 20;
const count = 3;
const tax = 5;
// Bug: multiplication ran before addition (20 + 15 = 35) instead of adding tax to price first
const total = (price + tax) * count;
// Bug: division ran before addition (20 + 2.5 = 22.5) instead of averaging price + tax
const avg = (price + tax) / 2;
const coinsText = "10";
// Bug: + with a string concatenated "10" and 3 into "103" instead of numeric addition
const allCoins = Number(coinsText) + count;
// Bug: used loose equality (==) instead of strict equality (===)
const isExact = allCoins === 13;
console.log(total, avg, allCoins, isExact);