/**
 * Exercise 1 – slice and at
 *
 * Use this array:
 *   const stationery = ["pen", "book", "ruler", "eraser", "scissors"];
 *
 * 1) Slice from index 2 to the end and log the result.
 * 2) Slice from index 1 to index 3 (not including 3) and log the result.
 * 3) Slice the last 2 items using a negative index and log the result.
 * 4) Slice from index 1 to -2 and log the result.
 * 5) Log the first item using .at(0).
 * 6) Log the last item using .at(-1).
 * 7) Create a copy of stationery using .slice() with no arguments and log it.
 */

// Answer:
const stationery = ["pen", "book", "ruler", "eraser", "scissors"];

console.log(stationery.slice(2));
console.log(stationery.slice(1, 3));
console.log(stationery.slice(-2));
console.log(stationery.slice(1, -2));
console.log(stationery.at(0));
console.log(stationery.at(-1));
console.log(stationery.slice());

/**
 * Exercise 2 – splice
 *
 * Use this array:
 *   let fruitList = ["apple", "banana", "cherry", "date", "elderberry"];
 *
 * 1) Use splice to extract and log the LAST item (use a negative index).
 *    Log the remaining array after removal.
 * 2) Use splice to remove the FIRST item (index 0, remove 1 item).
 *    Log the remaining array.
 * 3) Before running each step, write your prediction for what the
 *    array will look like in a comment.
 */

// Answer:
let fruitList = ["apple", "banana", "cherry", "date", "elderberry"];

const removedFruit = fruitList.splice(-1);
console.log(removedFruit);
console.log(fruitList);

fruitList.splice(0, 1);
console.log(fruitList);

/**
 * Exercise 3 – reverse, concat, join
 *
 * 1) Use this array:
 *      const groupAlpha = ["Ali", "Neda", "Bahar"];
 *    Create a copy using spread, then reverse the copy and log it.
 *    Log the original groupAlpha to confirm it did NOT change.
 * 2) Create a second array:
 *      const groupBeta = ["Hossein", "Armita"];
 *    Combine groupAlpha and groupBeta into allMembers using concat().
 * 3) Log allMembers joined with " - " as the separator.
 */

// Answer:
const groupAlpha = ["Ali", "Neda", "Bahar"];

const groupAlphaCopy = [...groupAlpha];
groupAlphaCopy.reverse();
console.log(groupAlphaCopy);
console.log(groupAlpha);

const groupBeta = ["Hossein", "Armita"];
const allMembers = groupAlpha.concat(groupBeta);
console.log(allMembers.join(" - "));

/**
 * Exercise 4 – forEach on Array (with index)
 *
 * Use this array:
 *   const bankMovements = [500, -200, 300, -50, 800];
 *
 * Use forEach to loop through bankMovements. For each item:
 * 1) If the value is positive, log:
 *    "Transaction 1: Deposit: 500"
 * 2) If the value is negative, log:
 *    "Transaction 2: Withdrawal: 200"
 *    (use Math.abs() for the value, and i + 1 for the number)
 */

// Answer:
const bankMovements = [500, -200, 300, -50, 800];

bankMovements.forEach(function (mov, i) {
  if (mov > 0) {
    console.log(`Transaction ${i + 1}: Deposit: ${mov}`);
  } else {
    console.log(`Transaction ${i + 1}: Withdrawal: ${Math.abs(mov)}`);
  }
});

/**
 * Exercise 5 – forEach on Map and Set
 *
 * 1) Create a Map called currencyMap with these entries:
 *      "USD" → "US Dollar"
 *      "EUR" → "Euro"
 *      "IRR" → "Iranian Rial"
 *    Use forEach to log each entry in this format: "USD: US Dollar"
 *
 * 2) Create a Set called roleSet from this array (it has duplicates):
 *      ["admin", "user", "admin", "editor", "user"]
 *    Use forEach to log each unique role.
 */

// Answer:
const currencyMap = new Map([
  ["USD", "US Dollar"],
  ["EUR", "Euro"],
  ["IRR", "Iranian Rial"],
]);

currencyMap.forEach(function (value, key) {
  console.log(`${key}: ${value}`);
});

const roleSet = new Set(["admin", "user", "admin", "editor", "user"]);

roleSet.forEach(function (value) {
  console.log(value);
});

/**
 * Exercise 6 – map Method
 *
 * Use this array:
 *   const productPrices = [100, 250, 80, 320, 60];
 *
 * 1) Use map to create discountedPrices where every price is
 *    reduced by 10% (multiply by 0.9). Log productPrices and discountedPrices.
 * 2) Use map to create priceLabels: an array of strings like
 *    "Item 1: $100", "Item 2: $250", etc. (use the index inside map)
 * 3) Log priceLabels.
 */

// Answer:
const productPrices = [100, 250, 80, 320, 60];

const discountedPrices = productPrices.map((price) => price * 0.9);
console.log(productPrices);
console.log(discountedPrices);

const priceLabels = productPrices.map((price, i) => `Item ${i + 1}: $${price}`);
console.log(priceLabels);

/**
 * Exercise 7 – filter Method
 *
 * Use this array:
 *   const userAges = [12, 25, 17, 33, 15, 40, 8, 22];
 *
 * 1) Use filter to create adultAges: ages that are 18 or more.
 * 2) Use filter to create minorAges: ages that are under 18.
 * 3) Log adultAges and minorAges.
 */

// Answer:
const userAges = [12, 25, 17, 33, 15, 40, 8, 22];

const adultAges = userAges.filter((age) => age >= 18);
const minorAges = userAges.filter((age) => age < 18);

console.log(adultAges);
console.log(minorAges);

/**
 * Exercise 8 – reduce Method
 *
 * Use this array:
 *   const monthlySales = [120, 340, 80, 210, 560];
 *
 * 1) Use reduce to calculate the total of all sales. Log the total.
 * 2) Use reduce to find the HIGHEST sale value. Log it.
 *    (compare acc with cur and keep the larger one — just like
 *    maxMovement used: acc > mov ? acc : mov)
 * 3) Use reduce to find the LOWEST sale value. Log it.
 */

// Answer:
const monthlySales = [120, 340, 80, 210, 560];

const totalSales = monthlySales.reduce((acc, cur) => acc + cur, 0);
console.log(totalSales);

const maxSale = monthlySales.reduce((acc, cur) => (acc > cur ? acc : cur), monthlySales[0]);
console.log(maxSale);

const minSale = monthlySales.reduce((acc, cur) => (acc < cur ? acc : cur), monthlySales[0]);
console.log(minSale);

/**
 * Exercise 9 – Chaining: filter + map + reduce
 *
 * Use this array:
 *   const examScores = [45, 80, 30, 90, 55, 70, 20, 95];
 *
 * In ONE chained expression:
 * 1) Filter only scores that are 50 or above.
 * 2) Map each passing score to: score * 1.1 (a 10% bonus).
 * 3) Reduce to find the total of all boosted passing scores.
 * 4) Log the final total.
 */

// Answer:
const examScores = [45, 80, 30, 90, 55, 70, 20, 95];

const boostedTotal = examScores
  .filter((score) => score >= 50)
  .map((score) => score * 1.1)
  .reduce((acc, score) => acc + score, 0);

console.log(boostedTotal);

/**
 * Exercise 10 – find, findIndex, findLast
 *
 * Use this array:
 *   const shopItems = [
 *     { name: "Laptop",  price: 1200 },
 *     { name: "Phone",   price: 800  },
 *     { name: "Tablet",  price: 450  },
 *     { name: "Monitor", price: 350  },
 *   ];
 *
 * 1) Use find to get the FIRST item with a price below 500.
 *    Log the whole object.
 * 2) Use findIndex to get the index of the item named "Phone".
 *    Log the index.
 * 3) Use findLast to get the LAST item with a price above 400.
 *    Log the whole object.
 */

// Answer:
const shopItems = [
  { name: "Laptop", price: 1200 },
  { name: "Phone", price: 800 },
  { name: "Tablet", price: 450 },
  { name: "Monitor", price: 350 },
];

const firstCheapItem = shopItems.find((item) => item.price < 500);
console.log(firstCheapItem);

const phoneIdx = shopItems.findIndex((item) => item.name === "Phone");
console.log(phoneIdx);

const lastPriceyItem = shopItems.findLast((item) => item.price > 400);
console.log(lastPriceyItem);

/**
 * Exercise 11 – includes, some, every
 *
 * Use this array:
 *   const starRatings = [3, 5, 4, 2, 5, 1, 4];
 *
 * 1) Use includes to check if the exact value 5 is in starRatings. Log it.
 * 2) Use some to check if ANY rating is below 2. Log the result.
 * 3) Use every to check if ALL ratings are above 0. Log the result.
 * 4) Write a separate arrow function called isHighRating that returns
 *    true if a rating is 4 or higher. Use it with some, every, and
 *    filter, and log all three results.
 */

// Answer:
const starRatings = [3, 5, 4, 2, 5, 1, 4];

console.log(starRatings.includes(5));
console.log(starRatings.some((r) => r < 2));
console.log(starRatings.every((r) => r > 0));

const isHighRating = (r) => r >= 4;

console.log(starRatings.some(isHighRating));
console.log(starRatings.every(isHighRating));
console.log(starRatings.filter(isHighRating));

/**
 * Exercise 12 – flat and flatMap
 *
 * 1) Use this nested array:
 *      const nestedPairs = [[1, 2], [3, 4], [5, 6]];
 *    Use flat() to flatten it by one level and log the result.
 *
 * 2) Use this deeply nested array:
 *      const deepNested = [[[1, 2], 3], [[4, 5], 6]];
 *    Use flat(2) to flatten it fully and log the result.
 *
 * 3) Use this array of objects:
 *      const valueGroups = [
 *        { label: "A", values: [10, 20, 30] },
 *        { label: "B", values: [40, 50, 60] },
 *      ];
 *    Use flatMap to get one flat array of all values. Log it.
 *    Then use reduce on the result to get the total. Log it.
 */

// Answer:
const nestedPairs = [
  [1, 2],
  [3, 4],
  [5, 6],
];
console.log(nestedPairs.flat());

const deepNested = [
  [[1, 2], 3],
  [[4, 5], 6],
];
console.log(deepNested.flat(2));

const valueGroups = [
  { label: "A", values: [10, 20, 30] },
  { label: "B", values: [40, 50, 60] },
];

const flatValues = valueGroups.flatMap((g) => g.values);
console.log(flatValues);

const flatTotal = flatValues.reduce((acc, n) => acc + n, 0);
console.log(flatTotal);

/**
 * Exercise 13 – sort: Strings and Numbers
 *
 * 1) Use this array:
 *      const playerNames = ["Bahar", "Ali", "Neda", "Hossein", "Armita"];
 *    Sort playerNames alphabetically and log the result.
 *
 * 2) Use this array:
 *      const scoreList = [40, 5, 200, 1, 99, 30];
 *    Sort scoreList in ASCENDING order (smallest first) using:
 *    (a, b) => a - b. Log the result.
 *
 * 3) Sort scoreList in DESCENDING order using (a, b) => b - a.
 *    Log the result.
 */

// Answer:
const playerNames = ["Bahar", "Ali", "Neda", "Hossein", "Armita"];
console.log(playerNames.sort());

const scoreList = [40, 5, 200, 1, 99, 30];
scoreList.sort((a, b) => a - b);
console.log(scoreList);

scoreList.sort((a, b) => b - a);
console.log(scoreList);

/**
 * Exercise 14 – Object.groupBy
 *
 * Use this array:
 *   const personList = [
 *     { name: "Neda",    age: 17 },
 *     { name: "Ali",     age: 25 },
 *     { name: "Bahar",   age: 15 },
 *     { name: "Hossein", age: 30 },
 *     { name: "Armita",  age: 16 },
 *   ];
 *
 * 1) Use Object.groupBy to group personList into:
 *      - "adult" if age >= 18
 *      - "minor" if age < 18
 * 2) Log the result.
 */

// Answer:
const personList = [
  { name: "Neda", age: 17 },
  { name: "Ali", age: 25 },
  { name: "Bahar", age: 15 },
  { name: "Hossein", age: 30 },
  { name: "Armita", age: 16 },
];

const ageGrouped = Object.groupBy(personList, (p) => (p.age >= 18 ? "adult" : "minor"));
console.log(ageGrouped);

/**
 * Exercise 15 – fill and Array.from
 *
 * 1) Create a new array of 5 empty slots using new Array(5), then
 *    fill it with 0 using .fill(). Log it.
 * 2) Fill positions 1 to 3 (not including 3) of that array with 9.
 *    Log it again.
 * 3) Use Array.from to create an array called countUpArr with 6 items:
 *    [1, 2, 3, 4, 5, 6] (use the index in the callback: i + 1).
 *    Log countUpArr.
 */

// Answer:
const filledArr = new Array(5).fill(0);
console.log(filledArr);

filledArr.fill(9, 1, 3);
console.log(filledArr);

const countUpArr = Array.from({ length: 6 }, (_, i) => i + 1);
console.log(countUpArr);

/**
 * Exercise 16 – with, toSpliced, toReversed, toSorted
 *
 * Use this array:
 *   const baseNums = [10, 20, 30, 40, 50];
 *
 * For each step below, the ORIGINAL baseNums must stay unchanged.
 * Log the new result AND baseNums after each step to confirm.
 *
 * 1) Use .with(2, 99) to create withResult where index 2 is 99.
 * 2) Use .toSpliced(1, 2) to create splicedResult with 2 items
 *    removed starting at index 1.
 * 3) Use .toReversed() to create reversedResult.
 * 4) Create a new array: const shuffled = [40, 10, 50, 20, 30];
 *    Use .toSorted((a, b) => a - b) on shuffled to create sortedResult.
 *    Log sortedResult and confirm shuffled did NOT change.
 */

// Answer:
const baseNums = [10, 20, 30, 40, 50];

const withResult = baseNums.with(2, 99);
console.log(withResult);
console.log(baseNums);

const splicedResult = baseNums.toSpliced(1, 2);
console.log(splicedResult);
console.log(baseNums);

const reversedResult = baseNums.toReversed();
console.log(reversedResult);
console.log(baseNums);

const shuffled = [40, 10, 50, 20, 30];
const sortedResult = shuffled.toSorted((a, b) => a - b);
console.log(sortedResult);
console.log(shuffled);

/**
 * Bonus 1 – Predict the Output (splice vs slice)
 *
 * Look at this code. Do NOT run it yet.
 * In a comment, write your prediction for each console.log.
 *
 *   const letters = ["a", "b", "c", "d", "e"];
 *
 *   const slicedPart = letters.slice(1, 3);
 *   console.log(slicedPart);
 *   console.log(letters);
 *
 *   const splicedPart = letters.splice(1, 2);
 *   console.log(splicedPart);
 *   console.log(letters);
 *
 * After writing your predictions, run the code and check.
 */

// Answer:
const letters = ["a", "b", "c", "d", "e"];

const slicedPart = letters.slice(1, 3);
console.log(slicedPart);
console.log(letters);

const splicedPart = letters.splice(1, 2);
console.log(splicedPart);
console.log(letters);

/**
 * Bonus 2 – Find and Fix the Bug (chaining)
 *
 * Here is a broken chain:
 *
 *   const rawData = [10, -5, 20, -3, 15, -8, 30];
 *
 *   const chainResult = rawData
 *     .filter((n) => n > 0)
 *     .reduce((acc, n) => acc + n)
 *     .map((n) => n * 2);
 *
 *   console.log(chainResult);
 *
 * 1) Before running it, write your prediction in a comment: will this
 *    work, or will something happen?
 * 2) Run it and check.
 * 3) Fix the chain so it:
 *      - filters only positive numbers
 *      - maps each one to double its value
 *      - then reduces to a total
 * 4) Log the correct final total.
 */

// Answer:

const rawData = [10, -5, 20, -3, 15, -8, 30];

const chainResult = rawData
  .filter((n) => n > 0)
  .map((n) => n * 2)
  .reduce((acc, n) => acc + n, 0);

console.log(chainResult);

/**
 * Bonus 3 – Build It: Student Report
 *
 * Combine map, filter, reduce, find, some, every, and Object.groupBy.
 *
 * Use this data:
 *   const classData = [
 *     { name: "Neda",    scores: [80, 90, 70] },
 *     { name: "Ali",     scores: [50, 60, 55] },
 *     { name: "Bahar",   scores: [95, 88, 92] },
 *     { name: "Hossein", scores: [40, 45, 50] },
 *   ];
 *
 * 1) Use map to create studentAverages. Each item should be an object:
 *    { name, average } where average = sum of scores / number of scores.
 *    Use reduce inside map to calculate the sum.
 * 2) Log studentAverages.
 * 3) Use filter to get passingStudents: only those with average >= 60.
 *    Log the names of passingStudents.
 * 4) Use toSorted to sort studentAverages by average descending, then
 *    take the first item to find the top student. Log it.
 * 5) Use some to check if ANY student has an average above 90. Log it.
 * 6) Use every to check if ALL students have at least one score above 40.
 *    Log it.
 * 7) Use Object.groupBy to group studentAverages into "pass" or "fail".
 *    Log the result.
 */

// Answer:
const classData = [
  { name: "Neda", scores: [80, 90, 70] },
  { name: "Ali", scores: [50, 60, 55] },
  { name: "Bahar", scores: [95, 88, 92] },
  { name: "Hossein", scores: [40, 45, 50] },
];

const studentAverages = classData.map((student) => {
  const scoreSum = student.scores.reduce((acc, s) => acc + s, 0);
  const average = scoreSum / student.scores.length;
  return { name: student.name, average };
});
console.log(studentAverages);

const passingStudents = studentAverages.filter((s) => s.average >= 60);
console.log(passingStudents.map((s) => s.name));

const topStudent = studentAverages.toSorted((a, b) => b.average - a.average).at(0);
console.log(topStudent);

const anyAbove90 = studentAverages.some((s) => s.average > 90);
console.log(anyAbove90);

const allHaveHighScore = classData.every((s) => s.scores.some((score) => score > 40));
console.log(allHaveHighScore);

const gradeGroups = Object.groupBy(studentAverages, (s) => (s.average >= 60 ? "pass" : "fail"));
console.log(gradeGroups);