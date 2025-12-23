// function fibonacci(n) {
//   const res = [0, 1];

//   for (let i = 2; i < n; i++) {
//     res.push(res[i - 1] + res[i - 2]);
//   }

//   return res;
// }

// console.log(fibonacci(10));

function multiply(A, B) {
  return [
    [
      A[0][0] * B[0][0] + A[0][1] * B[1][0],
      A[0][0] * B[0][1] + A[0][1] * B[1][1]
    ],
    [
      A[1][0] * B[0][0] + A[1][1] * B[1][0],
      A[1][0] * B[0][1] + A[1][1] * B[1][1]
    ]
  ];
}

function power(matrix, n) {
  if (n === 0) return [[1, 0], [0, 1]]; // Identity matrix — FIX
  if (n === 1) return matrix;

  if (n % 2 === 0) {
    const half = power(matrix, n / 2);
    return multiply(half, half);
  } else {
    return multiply(matrix, power(matrix, n - 1));
  }
}

function fib(n) {
  if (n === 0) return 0;
  const F = [[1, 1], [1, 0]];
  const result = power(F, n - 1);
  return result[0][0];
}

const out = [];
for (let i = 1; i <= 20; i++) {
  out.push(fib(i));
}

console.log(out);



