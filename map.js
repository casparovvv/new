// const nums = [2, 4, 6];
// const res = nums.map(n => n + 1);
// console.log(res); // [3, 5, 7]

// const users = [
//   { name: "Hex", age: 16 },
//   { name: "Ali", age: 20 },
// ];

// const names = users.map(({name}) => name);
// console.log(names);

const students = [
  { name: "A", scores: [10, 20, 30] },
  { name: "B", scores: [80, 90, 100] },
];

const totelScores = students.map(({scores}) => scores.reduce((a, b) => a + b, 0));
console.log(totelScores);