/**
 * Exercise 1 – let / const / var: Pick the Right One
 *
 * You are saving info about a small shop.
 * Use these values:
 *   - shopName = "TechZone"      (this value never changes)
 *   - itemsInStock = 40          (this value changes later)
 *
 * 1) Declare shopName and itemsInStock with the correct keyword
 *    (const or let), based on whether each one changes later.
 * 2) The shop sells 12 items. Subtract 12 from itemsInStock using "-=".
 * 3) Log shopName and itemsInStock together in one console.log.
 * 4) Log typeof shopName and typeof itemsInStock.
 */

// Answer:
const shopName = "TechZone";
let itemsInStock = 40;
const soldItems = 12;
itemsInStock -= soldItems;
console.log(shopName, itemsInStock);
console.log(typeof shopName, typeof itemsInStock);

/**
 * Exercise 2 – undefined vs null vs typeof null
 *
 * 1) Declare a variable called selectedCity, but do NOT give it a value.
 * 2) Log selectedCity and typeof selectedCity.
 * 3) Now set selectedCity = null.
 * 4) Log selectedCity and typeof selectedCity again.
 * 5) Which one of these is the correct typeof for null? Write only the
 *    correct letter in a comment:
 *      A) "null"        B) "object"        C) "undefined"
 */

// Answer:
let selectedCity;
console.log(selectedCity, typeof selectedCity);
selectedCity = null;
console.log(selectedCity, typeof selectedCity);
// جواب گزینه صحیح: B) "object"
/**
 * Exercise 3 – Operators + Increment/Decrement
 *
 * A small game tracks a player's lives:
 *   - lives = 5
 *
 * 1) The player loses a life. Decrease lives by 1 using "--".
 * 2) The player finds a bonus life. Increase lives by 1 using "++".
 * 3) The player loses 2 lives in a row. Decrease lives by 1 two times.
 * 4) Log the final value of lives.
 * 5) Create isGameOver: true if lives is equal to 0, otherwise false.
 *    (Use a comparison, not a hand-typed true/false.)
 * 6) Log isGameOver and typeof isGameOver.
 */

// Answer:
let lives = 5;
lives--;
lives++;
lives--;
lives--;
console.log(lives);
const isGameOver = lives === 0;
console.log(isGameOver, typeof isGameOver);

/**
 * Exercise 4 – Type Conversion from a Form
 *
 * Imagine a sign-up form. All values arrive as text (strings), even numbers:
 *   - ageText = "17"
 *   - nameText = "Sara"
 *
 * 1) Convert ageText into a real number called age, using Number().
 * 2) Log age and typeof age.
 * 3) Create isAdult: true if age is 18 or higher.
 * 4) Log isAdult.
 * 5) Now try converting nameText into a number, and log the result.
 *    Before running it, write your guess for the result in a comment.
 */

// Answer:
const ageText = "17";
const nameText = "Sara";

const age = Number(ageText);
console.log(age, typeof age);

const isAdult = age >= 18;
console.log(isAdult);

const nameNumber = Number(nameText);
console.log(nameNumber, typeof nameNumber);
/**
 * Exercise 5 – Truthy / Falsy Bug
 *
 * A wallet app shows a warning message based on the user's balance:
 *   - balance = 0
 *
 * 1) Write an if/else: if balance is truthy, log "You have money left."
 *    Otherwise log "Your wallet is empty."
 * 2) Run it with balance = 0. In a comment, write down which message
 *    gets printed.
 * 3) Fix the if/else so it checks balance correctly using a real
 *    comparison (hint: compare balance with 0 directly, instead of just
 *    writing "if (balance)").
 * 4) Run the fixed version with balance = 0 and log the message again.
 */

// Answer:
const balance = 0;
if (balance) {
  console.log("You have money left.");
} else {
  console.log("Your wallet is empty.");
}
if (balance > 0) {
  console.log("You have money left.");
} else {
  console.log("Your wallet is empty.");
}
/**
 * Exercise 6 – == vs === (Equality Trap)
 *
 * A login form receives the user's age as text:
 *   - inputAge = "20"
 *
 * 1) Compare inputAge with the number 20 using == and log the result.
 * 2) Compare inputAge with the number 20 using === and log the result.
 * 3) Also log the result of: null == undefined
 * 4) Also log the result of: null === undefined
 */

// Answer:
const inputAge = "20";
console.log(inputAge == 20);
console.log(inputAge === 20);
console.log(null == undefined);
console.log(null === undefined);
/**
 * Exercise 7 – Template Literals + Type Coercion
 *
 * A pizza shop receives an order. All numbers come in as strings
 * from the order form:
 *   - pizzaPriceText = "12.5"
 *   - pizzaCountText = "3"
 *
 * 1) Convert both values into real numbers (pizzaPrice and pizzaCount).
 * 2) Calculate totalPrice = pizzaPrice * pizzaCount.
 * 3) Create a message using a template literal:
 *    "You ordered X pizzas. Total: Y dollars."
 *    (Replace X and Y with the real values.)
 * 4) Log the message.
 * 5) Now log the result of: pizzaPriceText + pizzaCountText
 *    (without converting). Before running it, write your guess for the
 *    result in a comment.
 */

// Answer:
const pizzaPriceText = "12.5";
const pizzaCountText = "3";
const pizzaPrice = Number(pizzaPriceText);
const pizzaCount = Number(pizzaCountText);
const totalPrice = pizzaPrice * pizzaCount;
const message = `you orderd ${pizzaCount} pizzas. Total: ${totalPrice} dollars.`;
console.log(message);
console.log(pizzaPriceText + pizzaCountText);
/**
 * Exercise 8 – Logical Operators: Movie Night Rules
 *
 * A streaming app decides if a movie can be shown to a user.
 * Use these values:
 *   - hasSubscription = true
 *   - isOver18 = false
 *   - isWeekend = true
 *
 * 1) Declare all three variables with the correct keyword.
 * 2) Create canWatchAdultMovie: true only if hasSubscription AND isOver18
 *    are both true.
 * 3) Create canWatchKidsMovie: true if hasSubscription is true AND the
 *    user is NOT over 18 (use ! with isOver18).
 * 4) Log canWatchAdultMovie and canWatchKidsMovie.
 * 5) Using if / else, log "Free movie night!" if isWeekend is true OR
 *    hasSubscription is true. Otherwise log "No movie tonight.".
 */

// Answer:
const hasSubscription = true;
const isOver18 = false;
const isWeekend = true;
const canWatchAdultMovie = hasSubscription && isOver18;
const canWatchKidsMovie = hasSubscription && !isOver18;
console.log(canWatchAdultMovie, canWatchKidsMovie);
if (isWeekend || hasSubscription) {
  console.log("Free movie night!");
} else {
  console.log("No movie tonight.");
}
/**
 * Exercise 9 – Switch Statement: Coffee Shop Menu
 *
 * A coffee shop picks a drink price based on the drink name:
 *   - drinkName = "latte"
 *
 * Prices:
 *   - "espresso" → 3
 *   - "latte" or "cappuccino" → 4.5
 *   - "mocha" → 5
 *   - anything else → 0 (not available)
 *
 * 1) Declare drinkName and a variable drinkPrice (start it at 0).
 * 2) Use a switch statement on drinkName to set drinkPrice correctly,
 *    following the prices above. ("latte" and "cappuccino" should share
 *    the same case, just like "monday" and "tuesday" shared a case before.)
 * 3) Log drinkName and drinkPrice together in one console.log.
 * 4) Change drinkName to "tea" and run it again. Before running it, write
 *    your guess for drinkPrice in a comment.
 */

// Answer:
const drinkName = "latte";
let drinkPrice = 0;
switch (drinkName) {
  case "espresso":
    drinkPrice = 3;
    break;
  case "latte":
  case "cappuccino":
    drinkPrice = 4.5;
    break;
  case "mocha":
    drinkPrice = 5;
    break;
  default:
    drinkPrice = 0;
}
console.log(drinkName, drinkPrice);
/**
 * Exercise 10 – Ternary Operator: Ticket Pricing
 *
 * A cinema charges different prices based on age:
 *   - visitorAge = 12
 *
 * 1) Declare visitorAge with the correct keyword.
 * 2) Using a ternary operator (condition ? value1 : value2), create
 *    ticketPrice: 5 if visitorAge is under 13, otherwise 10.
 * 3) Log ticketPrice.
 * 4) Now create a message using a ternary operator INSIDE a template
 *    literal (just like we did with the coffee/water example):
 *    "Your ticket costs X dollars." (X is ticketPrice)
 * 5) Log the message.
 */

// Answer:
const visitorAge = 12;
/**
 * Exercise 11 – Mini Challenge: Movie Ticket System
 *
 * Use these values:
 *   - customerName = "Neda"
 *   - customerAge = 15
 *   - hasParentApproval = false
 *
 * Rules:
 *   - If customerAge >= 18, the customer can buy a ticket alone.
 *   - If customerAge is under 18 AND hasParentApproval is true,
 *     the customer can still buy a ticket.
 *   - Otherwise, the customer cannot buy a ticket.
 *
 * 1) Declare the three variables above with the correct keyword
 *    (const or let).
 * 2) Using if / else if / else, log ONE of these messages:
 *      - "NAME can buy a ticket."
 *      - "NAME cannot buy a ticket without approval."
 *    (Replace NAME with customerName, using a template literal.)
 * 3) Log typeof customerAge and typeof hasParentApproval.
 * 4) Change hasParentApproval to true and check that your code now
 *    logs the correct message.
 */

// Answer:
const customerName = "Neda";
const customerAge = 15;
let hasParentApproval = false;

if (customerAge >= 18) {
  console.log(`${customerName} can buy a ticket.`);
} else if (customerAge < 18 && hasParentApproval) {
  console.log(`${customerName} can buy a ticket.`);
} else {
  console.log(`${customerName} cannot buy a ticket without approval.`);
}

console.log(typeof customerAge, typeof hasParentApproval);
/**
 * Bonus 1 – Predict the Output (var Trap)
 *
 * Look at the code below. Do NOT run it yet.
 * In a comment, write down what you think each line will print.
 *
 *   console.log(score);
 *   var score = 10;
 *   console.log(score);
 *
 * After writing your prediction, copy this code into your file and run it.
 * 1) Was your prediction for the FIRST console.log correct? Write the
 *    actual result in a comment (hint: think about "let age;
 *    console.log(age);" from before age got a value).
 * 2) Now change "var score" to "let score" and run it again.
 *    In a comment, write down what happens this time: does it print a
 *    value, or does something else happen?
 */

// Answer:
console.log(score);
var score = 10;
console.log(score);
/**
 * Bonus 2 – Find and Fix the Bug (Operators + Logic)
 *
 * A store gives free shipping based on order total. Here is the code:
 *
 *   const orderTotalText = "85";
 *   const orderTotal = orderTotalText;
 *   const hasCoupon = true;
 *
 *   if (orderTotal > 50 || hasCoupon) {
 *     console.log("Free shipping!");
 *   } else {
 *     console.log("Shipping fee applies.");
 *   }
 *
 * 1) Before running it, write your prediction in a comment: which message
 *    gets logged?
 * 2) Run it and check your prediction.
 * 3) This code "works" here, but orderTotal was never converted into a
 *    real number — only used the way it came from the form (a string).
 *    Rewrite the code with a proper Number() conversion for orderTotal,
 *    using a new variable name, and keep the same if/else logic.
 * 4) Log typeof orderTotal from your original code AND typeof from your
 *    fixed version, one after another, so the difference is visible.
 */

// Answer:
const orderTotalText = "85";
const orderTotal = orderTotalText;
const hasCoupon = true;

if (orderTotal > 50 || hasCoupon) {
  console.log("Free shipping!");
} else {
  console.log("Shipping fee applies.");
}

const orderTotalNumber = Number(orderTotalText);

if (orderTotalNumber > 50 || hasCoupon) {
  console.log("Free shipping!");
} else {
  console.log("Shipping fee applies.");
}

console.log(typeof orderTotal);
console.log(typeof orderTotalNumber);
/**
 * Bonus 3 – Build It: User Registration Validator
 *
 * Combine everything you have learned so far into one task.
 *
 * Use this raw data, exactly as it would come from a sign-up form
 * (all values arrive as strings, except hasAcceptedTerms which is a
 * real boolean):
 *   - usernameRaw = "neda23"
 *   - ageRaw = "16"
 *   - hasAcceptedTerms = true
 *
 * 1) Declare every variable above with the correct keyword (const or let),
 *    based on whether you will change it later in this exercise.
 * 2) Convert ageRaw into a real number called age, using Number().
 * 3) Create isOldEnough: true if age is 18 or higher.
 * 4) Using if / else if / else, log ONE of these, based on the rules below:
 *      - if isOldEnough is true AND hasAcceptedTerms is true →
 *          log: "Welcome, USERNAME! Registration complete."
 *      - if isOldEnough is false AND hasAcceptedTerms is true →
 *          log: "Sorry USERNAME, you must be 18 or older to register."
 *      - otherwise →
 *          log: "USERNAME must accept the terms to continue."
 *    (Replace USERNAME with usernameRaw, using a template literal.)
 * 5) Log typeof usernameRaw, typeof age, typeof hasAcceptedTerms — all in
 *    ONE console.log call.
 * 6) Add one more line: create a variable statusMessage using a ternary
 *    operator, equal to "Adult" if isOldEnough is true, otherwise "Minor".
 *    Log statusMessage.
 */

// Answer:
const usernameRaw = "neda23";
const ageRaw = "16";
const hasAcceptedTerms = true;

const ageS = Number(ageRaw);
const isOldEnough = age >= 18;

if (isOldEnough && hasAcceptedTerms) {
  console.log(`Welcome, ${usernameRaw}! Registration complete.`);
} else if (!isOldEnough && hasAcceptedTerms) {
  console.log(`Sorry ${usernameRaw}, you must be 18 or older to register.`);
} else {
  console.log(`${usernameRaw} must accept the terms to continue.`);
}

console.log(typeof usernameRaw, typeof age, typeof hasAcceptedTerms);

const statusMessage = isOldEnough ? "Adult" : "Minor";
console.log(statusMessage);
