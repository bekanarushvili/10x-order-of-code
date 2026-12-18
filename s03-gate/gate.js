const age = 17;
const isMember = true;
const itemCount = 7;
const baseFee = 3;
const entryFee = 10;
const bundleSize = 4;
const coinsText = "25";

// 1) isAdult - Check if age is 18 or older
// Prediction: false, because 17 is less than 18 - matched
const isAdult = age >= 18;
console.log("სრულწლოვანია (isAdult):", isAdult);

// 2) canDiscount - Discount applies if adult and member
// Prediction: false, because isAdult is false and && requires both operands to be true - matched
const canDiscount = isAdult && isMember;
console.log("ფასდაკლება ეკუთვნის (canDiscount):", canDiscount);

// 3) freeEntry - Free entry if not adult or member
// Prediction: true, because !isAdult is true and || requires at least one operand to be true - matched
const freeEntry = !isAdult || isMember;
console.log("უფასოდ შედის (freeEntry):", freeEntry);

// 4) itemsFee - Fee for items: itemCount * baseFee
// Prediction: 21, because 7 * 3 equals 21 - matched
const itemsFee = itemCount * baseFee;
console.log("ხარკი ნივთებზე (itemsFee):", itemsFee);

// 5) leftover - Remaining items after grouping by bundleSize (%)
// Prediction: 3, because 7 divided by 4 leaves a remainder of 3 - matched
const leftover = itemCount % bundleSize;
console.log("დარჩენილი ნივთები (leftover):", leftover);

// 6) fullBundles - Number of full bundles using leftover and parentheses
// Prediction: 1, because (7 - 3) / 4 equals 1 - matched
const fullBundles = (itemCount - leftover) / bundleSize;
console.log("სრული შეკვრები (fullBundles):", fullBundles);

// 7) totalFee - entryFee plus items fee with explicit parentheses
// Prediction: 31, because 10 + (7 * 3) equals 31 - matched
const totalFee = entryFee + (itemCount * baseFee);
console.log("ჯამური ხარკი (totalFee):", totalFee);

// 8) isEvenCount - Check if itemCount is even using strict equality (===)
// Prediction: false, because 7 % 2 is 1, not 0 - matched
const isEvenCount = itemCount % 2 === 0;
console.log("ნივთების რაოდენობა ლუწია (isEvenCount):", isEvenCount);

// === Type conversions ===

// Prediction: "255" and 30, because coinsText is a string so + concatenates into "255", while Number(coinsText) converts to 25 before adding 5 - matched
console.log("coinsText + 5:", coinsText + 5);
console.log("Number(coinsText) + 5:", Number(coinsText) + 5);

// Prediction: "7", because String() converts a number to a string - matched
console.log("String(itemCount):", String(itemCount));

// Prediction: 12, because parseInt() truncates the decimal part - matched
console.log('parseInt("12.9"):', parseInt("12.9"));