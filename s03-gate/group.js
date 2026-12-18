// IMPORTANT NOTE: This single group.js file covers both the Hard practice ("The Group Toll") and the Team Challenge (+40 XP)

const groupSize = 7;
const pricePerPerson = 10;

// JavaScript converts booleans to numbers: Number(true) becomes 1 and Number(false) becomes 0.
// Multiplying 10 by that result gives 10% discount when groupSize > 5, and 0% otherwise.
const discountPercent = Number(groupSize > 5) * 10;

const totalBeforeDiscount = groupSize * pricePerPerson;
const discountAmount = totalBeforeDiscount * (discountPercent / 100);
const totalAfterDiscount = totalBeforeDiscount - discountAmount;

console.log(`ჯგუფი: ${groupSize} კაცი`);
console.log(`ფასდაკლება: ${discountPercent}%`);
console.log(`ხარკი ფასდაკლებამდე: ${totalBeforeDiscount}`);
console.log(`ხარკი ფასდაკლების შემდეგ: ${totalAfterDiscount}`);