const nums = [1, 5, 7, 10, 12];

const res = nums.filter(n => n >= 6);

console.log(res);

const users = [
  { name: "Hex", age: 16 },
  { name: "Ali", age: 20 },
  { name: "Zara", age: 17 }
];

const age = users .filter(u => u.age >= 18);
 
console.log(age);

const students = [
  { name: "A", scores: [10, 50, 70] },
  { name: "B", scores: [90, 100, 80] },
  { name: "C", scores: [40, 20, 10] }
];

const totalScore = students.filter(s => s.scores.every(sc => sc > 50));

console.log(totalScore);
