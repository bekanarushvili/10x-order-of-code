const students = 23;
const roomSize = 4;
const totalDays = 45;

// Subtract remainder first so integer division mimics floor without Math
const leftover = students % roomSize;
const fullRooms = (students - leftover) / roomSize;
const isExactSplit =  leftover === 0;

const daysPerWeek = 7;
const extraDays = totalDays % daysPerWeek;
const weeks = (totalDays - extraDays) / daysPerWeek;

console.log("სრული ოთახი:", fullRooms);
console.log("დარჩა:", leftover);
console.log("ზუსტად ნაწილდება:", isExactSplit);
console.log("კვირა:", weeks);
console.log("დამატებითი დღე:", extraDays);