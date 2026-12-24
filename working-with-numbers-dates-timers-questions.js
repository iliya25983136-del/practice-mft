/**
 * Exercise 1 – Number Conversion and Type Checking
 *
 * Use these values:
 *   const strNum  = "42";
 *   const strPx   = "42px";
 *   const strText = "hello";
 *
 * 1) Convert strNum to a number using the + operator. Log the result
 *    and typeof result.
 * 2) Use Number.isNaN to check strPx converted with +. Log the result.
 *    Before running it, write your prediction in a comment.
 * 3) Use Number.isFinite to check strNum converted with +. Log it.
 * 4) Use Number.isFinite to check 10 / 0. Log it.
 *    Before running it, write your prediction in a comment.
 * 5) Use Number.isInteger to check 23. Log it.
 * 6) Use Number.isInteger to check 23.5. Log it.
 */

// Answer:
const strNum = "42";
const strPx = "42px";
const strText = "hello";

const convertedNum = +strNum;
console.log(convertedNum, typeof convertedNum);

console.log(Number.isNaN(+strPx));

console.log(Number.isFinite(+strNum));

console.log(Number.isFinite(10 / 0));

console.log(Number.isInteger(23));
console.log(Number.isInteger(23.5));

/**
 * Exercise 2 – parseInt and parseFloat
 *
 * 1) Use Number.parseInt to parse "50px" and log the result.
 * 2) Use Number.parseInt to parse "px50" and log the result.
 *    Before running it, write your prediction in a comment.
 * 3) Use Number.parseFloat to parse "3.75rem" and log the result.
 * 4) Use Number.parseInt to parse "11" in base 2 (binary).
 *    Log the result.
 *    Before running it, write your prediction in a comment.
 */

// Answer:
console.log(Number.parseInt("50px"));

console.log(Number.parseInt("px50"));

console.log(Number.parseFloat("3.75rem"));

console.log(Number.parseInt("11", 2));

/**
 * Exercise 3 – Math Methods
 *
 * 1) Log the square root of 144 using Math.sqrt.
 * 2) Log the cube root of 27 using the ** operator (not Math.sqrt).
 * 3) Log the largest value from: 5, 18, 3, 27, 11 using Math.max.
 * 4) Log the smallest value from: 5, 18, 3, 27, 11 using Math.min.
 * 5) Calculate the area of a circle with radius 7 using Math.PI.
 *    Formula: area = Math.PI * radius ** 2. Log the result.
 */

// Answer:
console.log(Math.sqrt(144));
console.log(27 ** (1 / 3));

console.log(Math.max(5, 18, 3, 27, 11));
console.log(Math.min(5, 18, 3, 27, 11));

const circleRadius = 7;
const circleArea = Math.PI * circleRadius ** 2;
console.log(circleArea);

/**
 * Exercise 4 – Rounding Methods
 *
 * Use this value: const rawValue = 6.5;
 *
 * 1) Log Math.round(rawValue).
 * 2) Log Math.ceil(rawValue).
 * 3) Log Math.floor(rawValue).
 * 4) Log Math.trunc(rawValue).
 * 5) Now use: const negValue = -6.5;
 *    Log Math.floor(negValue) AND Math.trunc(negValue).
 *    Before running them, write your prediction for EACH in a comment.
 */

// Answer:
const rawValue = 6.5;

console.log(Math.round(rawValue));
console.log(Math.ceil(rawValue));
console.log(Math.floor(rawValue));
console.log(Math.trunc(rawValue));

const negValue = -6.5;

console.log(Math.floor(negValue));
console.log(Math.trunc(negValue));

/**
 * Exercise 5 – toFixed and Remainder
 *
 * 1) Use toFixed to format the number 3.14159:
 *      - Log it rounded to 2 decimal places.
 *      - Log it rounded to 4 decimal places.
 *      - Convert the result to a real number using + and log it.
 * 2) Use the remainder operator % to:
 *      - Check if 17 is even or odd. Log "Even" or "Odd".
 *      - Check if 24 is even or odd. Log "Even" or "Odd".
 * 3) Write an arrow function called isEven that takes one number
 *    and returns true if it is even, using %. Log isEven(10) and
 *    isEven(7).
 */

// Answer:
console.log((3.14159).toFixed(2));
console.log((3.14159).toFixed(4));
console.log(+(3.14159).toFixed(4));

console.log(17 % 2 === 0 ? "Even" : "Odd");
console.log(24 % 2 === 0 ? "Even" : "Odd");

const isEven = (n) => n % 2 === 0;
console.log(isEven(10));
console.log(isEven(7));

/**
 * Exercise 6 – Random Number Generator
 *
 * Write an arrow function called randomInt that takes two parameters
 * (min, max) and returns a random whole number between min and max
 * (inclusive on both ends).
 * Use this formula from the lesson:
 *   Math.floor(Math.random() * (max - min) + 1) + min
 *
 * 1) Call randomInt(1, 6) three separate times (like rolling a dice)
 *    and log each result.
 * 2) Call randomInt(100, 200) and log the result.
 */

// Answer:
const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min) + 1) + min;

console.log(randomInt(1, 6));
console.log(randomInt(1, 6));
console.log(randomInt(1, 6));
console.log(randomInt(100, 200));

/**
 * Exercise 7 – Numeric Separator
 *
 * 1) Declare a constant called worldPopulation using the numeric
 *    separator (_) to make it readable:
 *    value = 8100000000 (8 billion, 100 million).
 *    Log it.
 * 2) Declare a constant called productCode = 4_230 and log it.
 * 3) Try converting the string "4_230" to a number with Number()
 *    and log it. Before running it, write your prediction in a comment.
 * 4) Try converting the string "4_230" with Number.parseInt()
 *    and log it. Before running it, write your prediction in a comment.
 */

// Answer:
const worldPopulation = 8_100_000_000;
console.log(worldPopulation);

const productCode = 4_230;
console.log(productCode);

console.log(Number("4_230"));

console.log(Number.parseInt("4_230"));

/**
 * Exercise 8 – BigInt
 *
 * 1) Log Number.MAX_SAFE_INTEGER.
 * 2) Create a BigInt literal called bigA = 9007199254740993n.
 *    Log bigA.
 * 3) Create a BigInt from a regular number:
 *    const smallNum = 1000;
 *    const bigB = BigInt(smallNum);
 *    Log bigB.
 * 4) Add bigA + bigB and log the result.
 * 5) Divide 10n / 3n and log the result. Before running it,
 *    write your prediction in a comment.
 * 6) Compare 20n == 20 and 20n === 20 and log both results.
 *    Before running them, write your prediction for each in a comment.
 */

// Answer:
console.log(Number.MAX_SAFE_INTEGER);

const bigA = 9007199254740993n;
console.log(bigA);

const smallNum = 1000;
const bigB = BigInt(smallNum);
console.log(bigB);

console.log(bigA + bigB);

console.log(10n / 3n);

console.log(20n == 20);
console.log(20n === 20);

/**
 * Exercise 9 – Creating Dates
 *
 * 1) Create a Date for today (right now) and log it.
 * 2) Create a Date for your own birth date using the
 *    (year, month, day) format. Remember: months are 0-based
 *    (January = 0, December = 11). Log it.
 * 3) Create a Date from the string "May 13, 2003" and log it.
 * 4) Create a Date for the Unix epoch start (timestamp 0) and log it.
 */

// Answer:
const todayDate = new Date();
console.log(todayDate);

const birthDate = new Date(2003, 4, 13);
console.log(birthDate);

const dateFromString = new Date("May 13, 2003");
console.log(dateFromString);

const epochStart = new Date(0);
console.log(epochStart);

/**
 * Exercise 10 – Reading Date Components
 *
 * Use this date:
 *   const eventDate = new Date(2026, 8, 15, 10, 30, 0);
 *   (Year: 2026, Month: September (8), Day: 15, Hour: 10, Minute: 30)
 *
 * 1) Log the full year using getFullYear().
 * 2) Log the month using getMonth().
 *    Before running it, write your prediction in a comment.
 * 3) Log the day of the month using getDate().
 * 4) Log the day of the week using getDay().
 *    (0 = Sunday, 1 = Monday, … 6 = Saturday)
 * 5) Log the hours and minutes using getHours() and getMinutes().
 * 6) Log the ISO string using toISOString().
 * 7) Log the timestamp in milliseconds using getTime().
 */

// Answer:
const eventDate = new Date(2026, 8, 15, 10, 30, 0);

console.log(eventDate.getFullYear());

console.log(eventDate.getMonth());

console.log(eventDate.getDate());
console.log(eventDate.getDay());

console.log(eventDate.getHours());
console.log(eventDate.getMinutes());
console.log(eventDate.toISOString());
console.log(eventDate.getTime());

/**
 * Exercise 11 – Calculating Days Between Two Dates
 *
 * Write an arrow function called daysBetween that takes two Date
 * objects and returns how many days are between them as a whole
 * number (always positive, use Math.abs and Math.round).
 *
 * Formula: Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24))
 *
 * 1) Call daysBetween with:
 *      new Date(2026, 0, 1) and new Date(2026, 0, 15)
 *    Log the result.
 * 2) Call daysBetween with:
 *      new Date(2026, 0, 1) and new Date(2026, 11, 31)
 *    Log the result.
 */

// Answer:
const daysBetween = (dateA, dateB) =>
  Math.round(Math.abs(dateB - dateA) / (1000 * 60 * 60 * 24));

console.log(daysBetween(new Date(2026, 0, 1), new Date(2026, 0, 15)));
console.log(daysBetween(new Date(2026, 0, 1), new Date(2026, 11, 31)));

/**
 * Exercise 12 – Intl.NumberFormat
 *
 * Use this value: const budget = 1500000.75;
 *
 * 1) Format budget as US dollar currency ("en-US", currency: "USD")
 *    and log it.
 * 2) Format budget as Euro currency ("de-DE", currency: "EUR")
 *    and log it.
 * 3) Format budget as a plain number with grouping enabled
 *    ("en-US", style: "decimal") and log it.
 */

// Answer:
const budget = 1_500_000.75;

console.log(
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    budget,
  ),
);

console.log(
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(
    budget,
  ),
);

console.log(
  new Intl.NumberFormat("en-US", {
    style: "decimal",
    useGrouping: true,
  }).format(budget),
);

/**
 * Exercise 13 – Intl.DateTimeFormat
 *
 * Use this date:
 *   const eventDay = new Date(2026, 4, 13, 9, 0, 0);
 *
 * 1) Format eventDay using "en-US" locale with these options:
 *      { day: "numeric", month: "long", year: "numeric" }
 *    Log the result.
 * 2) Format eventDay using "fa-IR" locale with the same options.
 *    Log the result.
 */

// Answer:
const eventDay = new Date(2026, 4, 13, 9, 0, 0);

const dateFormatOptions = { day: "numeric", month: "long", year: "numeric" };

console.log(
  new Intl.DateTimeFormat("en-US", dateFormatOptions).format(eventDay),
);

console.log(
  new Intl.DateTimeFormat("fa-IR", dateFormatOptions).format(eventDay),
);

/**
 * Exercise 14 – setTimeout and clearTimeout
 *
 * 1) Use setTimeout to log "Order ready!" after 2 seconds (2000ms).
 * 2) Log "Waiting for order..." right after the setTimeout line
 *    (outside the callback). Confirm this logs BEFORE "Order ready!".
 * 3) Now create a second setTimeout that logs "Cancelled order!"
 *    after 1 second (1000ms), but cancel it immediately using
 *    clearTimeout before it runs. Confirm nothing is logged.
 */

// Answer:
setTimeout(() => console.log("Order ready!"), 2000);

console.log("Waiting for order...");

const cancelledTimer = setTimeout(() => console.log("Cancelled order!"), 1000);
clearTimeout(cancelledTimer);

/**
 * Exercise 15 – setInterval
 *
 * 1) Write a variable called tickCount = 0.
 * 2) Use setInterval to run a function every 1000ms. Inside it:
 *      - Increase tickCount by 1.
 *      - Log: "Tick: 1", "Tick: 2", etc.
 *      - Stop the interval automatically when tickCount reaches 5
 *        by calling clearInterval inside the callback.
 *        (store the interval id in a variable to clear it)
 */

// Answer:
let tickCount = 0;

const tickTimer = setInterval(function () {
  tickCount++;
  console.log(`Tick: ${tickCount}`);

  if (tickCount === 5) clearInterval(tickTimer);
}, 1000);

/**
 * Bonus 1 – Predict the Output (Number edge cases)
 *
 * Look at these lines. Do NOT run them yet.
 * In a comment, write your prediction for each one.
 *
 *   console.log(0.1 + 0.2 === 0.3);
 *   console.log(Number.isNaN(23 / 0));
 *   console.log(Number.isFinite(23 / 0));
 *   console.log(Math.floor(-7.3));
 *   console.log(Math.trunc(-7.3));
 *   console.log(+"42px");
 *
 * After writing your predictions, run the code and check.
 */

// Answer:

console.log(0.1 + 0.2 === 0.3);

console.log(Number.isNaN(23 / 0));

console.log(Number.isFinite(23 / 0));

console.log(Math.floor(-7.3));

console.log(Math.trunc(-7.3));

console.log(+"42px");

/**
 * Bonus 2 – Find and Fix the Bug (BigInt)
 *
 * Here is broken code:
 *
 *   const bigNum = 9007199254740993n;
 *   const regularNum = 50;
 *   const mixedResult = bigNum + regularNum;
 *   console.log(mixedResult);
 *
 * 1) Before running it, write your prediction in a comment:
 *    will this work, or will something happen?
 * 2) Run it and check.
 * 3) Fix it so the addition works correctly and log the result.
 */

// Answer:

const bigNum = 9007199254740993n;
const regularNum = 50;
const fixedResult = bigNum + BigInt(regularNum);
console.log(fixedResult);

/**
 * Bonus 3 – Build It: Order Timer System
 *
 * Combine Dates, Intl, and Timers into one task.
 *
 * Use this data:
 *   const orderDate = new Date(2026, 0, 1, 9, 0, 0);
 *   const deliveryDate = new Date(2026, 0, 6, 14, 30, 0);
 *
 * 1) Use daysBetween (from Exercise 11) to calculate how many days
 *    the delivery takes. Log: "Delivery time: X days."
 * 2) Format orderDate using Intl.DateTimeFormat with "en-US" locale
 *    and options: { day:"numeric", month:"long", year:"numeric",
 *    hour:"numeric", minute:"numeric" }. Log the formatted date.
 * 3) Format the total order cost (const orderCost = 750.5) as USD
 *    using Intl.NumberFormat "en-US" with style "currency" and
 *    currency "USD". Log it.
 * 4) Use setTimeout to log "Your order has been dispatched!"
 *    after 3 seconds (3000ms).
 * 5) Log "Checkout complete. Awaiting dispatch..." right after the
 *    setTimeout call (this must appear BEFORE the dispatched message).
 */

// Answer:
const orderDate = new Date(2026, 0, 1, 9, 0, 0);
const deliveryDate = new Date(2026, 0, 6, 14, 30, 0);

const deliveryDays = daysBetween(orderDate, deliveryDate);
console.log(`Delivery time: ${deliveryDays} days.`);

const orderDateFormatted = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "numeric",
  minute: "numeric",
}).format(orderDate);
console.log(orderDateFormatted);

const orderCost = 750.5;
const formattedCost = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
}).format(orderCost);
console.log(formattedCost);

setTimeout(() => console.log("Your order has been dispatched!"), 3000);

console.log("Checkout complete. Awaiting dispatch...");
