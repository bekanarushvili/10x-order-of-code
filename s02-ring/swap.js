let leftHand = "ხმალი";
let rightHand = "ფარი";

console.log(`მარცხენა: ${leftHand}, მარჯვენა: ${rightHand}`);

// Store leftHand in temp before overwriting so "ხმალი" is not lost;
// direct leftHand = rightHand would overwrite leftHand and lose its original value.
const temp = leftHand;
leftHand = rightHand;
rightHand = temp;

console.log(`მარცხენა: ${leftHand}, მარჯვენა: ${rightHand}`);