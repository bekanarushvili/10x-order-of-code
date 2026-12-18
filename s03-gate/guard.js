const hasKey = true;
const isNight = false;
const isBlocked = false;

// canOpen - Can open the door if has key and not blocked
const canOpen = hasKey && !isBlocked;
console.log("კარი იღება:", canOpen);

// nightPass - Can pass the night path if has key and it is night
const nightPass = hasKey && isNight;
console.log("ღამის ბილიკი:", nightPass);

// canEnter - Can enter if has key or it is night
const canEnter = hasKey || isNight;
console.log("შედის:", canEnter);

// mustWait - Must wait if neither has key nor it is night
const mustWait = !hasKey && !isNight;
console.log("ელოდება:", mustWait);