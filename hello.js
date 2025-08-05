// --- String Manipulation Functions ---

// 1. Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}
// Example:
console.log(reverseString("hello")); // "olleh"

// 2. Count Characters
function countCharacters(str) {
  return str.length;
}
// Example:
console.log(countCharacters("hello world")); // 11

// 3. Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
// Example:
console.log(capitalizeWords("hello world from chatgpt")); // "Hello World From Chatgpt"


// --- Array Functions ---

// 4a. Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}
// Example:
console.log(findMax([5, 3, 9, 1])); // 9

// 4b. Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}
// Example:
console.log(findMin([5, 3, 9, 1])); // 1

// 5. Sum of Array
function sumArray(arr) {
  return arr.reduce((sum, val) => sum + val, 0);
}
// Example:
console.log(sumArray([1, 2, 3, 4])); // 10

// 6. Filter Array (filter out elements based on condition function)
function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}
// Example: Filter out even numbers
console.log(filterArray([1,2,3,4,5], x => x % 2 !== 0)); // [1, 3, 5]


// --- Mathematical Functions ---

// 7. Factorial (using recursion)
function factorial(n) {
  if (n < 0) return undefined; // Factorial undefined for negatives
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
// Example:
console.log(factorial(5)); // 120

// 8. Prime Number Check
function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}
// Example:
console.log(isPrime(11)); // true
console.log(isPrime(15)); // false

// 9. Fibonacci Sequence (up to n terms)
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const fibSeq = [0, 1];
  while (fibSeq.length < n) {
    fibSeq.push(fibSeq[fibSeq.length - 1] + fibSeq[fibSeq.length - 2]);
  }
  return fibSeq;
}
// Example:
console.log(fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]
