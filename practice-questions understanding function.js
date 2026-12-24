/**
 * Exercise 1 – Default Parameters
 *
 * Write a function called createOrder that takes three parameters:
 *   - productName (no default)
 *   - quantity    (default: 1)
 *   - price       (default: 10 * quantity)
 *
 * Inside the function, create an object with those three properties
 * (using ES6 shorthand) and log it.
 *
 * 1) Call createOrder("Laptop").
 * 2) Call createOrder("Phone", 3).
 * 3) Call createOrder("Tablet", 2, 250).
 * 4) Call createOrder("Headset", undefined, 80).
 *    Before running step 4, write your prediction for quantity in
 *    a comment — what value will it have?
 */

// Answer:
{
  function createOrder(productName, quantity = 1, price = 10 * quantity) {
    const order = { productName, quantity, price };
    console.log(order);
  }

  createOrder("Laptop");
  createOrder("Phone", 3);
  createOrder("Tablet", 2, 250);
  // prediction: quantity = 1
  createOrder("Headset", undefined, 80);
}

/**
 * Exercise 2 – Pass by Value vs Pass by Reference
 *
 * Use these variables:
 *   let city = "Tehran";
 *   const person = { name: "Neda", age: 22 };
 *
 * 1) Write a function called changeData that takes two parameters:
 *    cityParam and personParam.
 *    Inside the function:
 *      - Reassign cityParam to "Isfahan".
 *      - Change personParam.name to "Sara".
 * 2) Call changeData(city, person).
 * 3) Log city and person.name after the call.
 *    Before running step 3, write your predictions in a comment:
 *    will city have changed? will person.name have changed?
 */

// Answer:
{
  let city = "Tehran";
  const person = { name: "Neda", age: 22 };

  function changeData(cityParam, personParam) {
    cityParam = "Isfahan";
    personParam.name = "Sara";
  }

  changeData(city, person);
  // prediction: city stays "Tehran", person.name changes to "Sara"
  console.log(city);
  console.log(person.name);
}

/**
 * Exercise 3 – Higher-Order Functions: Passing a Callback
 *
 * 1) Write a function called shoutText that takes a string and returns
 *    it in uppercase with "!!!" at the end.
 *    Example: shoutText("hello") → "HELLO!!!"
 * 2) Write a function called whisperText that takes a string and returns
 *    it in lowercase with "..." at the end.
 *    Example: whisperText("HELLO") → "hello..."
 * 3) Write a higher-order function called applyStyle that takes two
 *    parameters: text and callback. Inside it, log:
 *      - the original text
 *      - the result of calling callback(text)
 *      - the name of the callback function (using callback.name)
 * 4) Call applyStyle("JavaScript", shoutText).
 * 5) Call applyStyle("JavaScript", whisperText).
 */

// Answer:
{
  function shoutText(text) {
    return text.toUpperCase() + "!!!";
  }

  function whisperText(text) {
    return text.toLowerCase() + "...";
  }

  function applyStyle(text, callback) {
    console.log(text);
    console.log(callback(text));
    console.log(callback.name);
  }

  applyStyle("JavaScript", shoutText);
  applyStyle("JavaScript", whisperText);
}

/**
 * Exercise 4 – Functions Returning Functions
 *
 * 1) Write a function called makeMultiplier that takes one parameter
 *    (factor) and returns a NEW function. The returned function takes
 *    one parameter (number) and returns number * factor.
 * 2) Use makeMultiplier to create:
 *      - double: a function that multiplies by 2
 *      - triple: a function that multiplies by 3
 * 3) Log double(5) and triple(5).
 * 4) Also call makeMultiplier(10)(7) directly (without storing it in
 *    a variable) and log the result.
 */

// Answer:
{
  function makeMultiplier(factor) {
    return function (number) {
      return number * factor;
    };
  }

  const double = makeMultiplier(2);
  const triple = makeMultiplier(3);

  console.log(double(5));
  console.log(triple(5));
  console.log(makeMultiplier(10)(7));
}

/**
 * Exercise 5 – Functions Returning Functions: Arrow Style
 *
 * Rewrite makeMultiplier from Exercise 4 using arrow functions only
 * (both the outer and the inner function must be arrows), in ONE line.
 * Call it makeMultiplierArrow.
 *
 * 1) Write makeMultiplierArrow as a one-line arrow function that
 *    returns another arrow function.
 * 2) Call makeMultiplierArrow(4)(6) and log the result.
 */

// Answer:
{
  const makeMultiplierArrow = (factor) => (number) => number * factor;

  console.log(makeMultiplierArrow(4)(6));
}

/**
 * Exercise 6 – call Method
 *
 * Use these two objects:
 *   const teamA = {
 *     name: "Lions",
 *     players: [],
 *     addPlayer(playerName) {
 *       console.log(`${playerName} joined ${this.name}`);
 *       this.players.push(playerName);
 *     },
 *   };
 *
 *   const teamB = { name: "Eagles", players: [] };
 *
 * 1) Call teamA.addPlayer("Hossein") normally.
 * 2) Store the addPlayer method in a variable called addPlayer
 *    (separate from the object).
 * 3) Use .call() to add "Neda" to teamB using the addPlayer variable.
 * 4) Log teamA.players and teamB.players.
 */

// Answer:
{
  const teamA = {
    name: "Lions",
    players: [],
    addPlayer(playerName) {
      console.log(`${playerName} joined ${this.name}`);
      this.players.push(playerName);
    },
  };

  const teamB = { name: "Eagles", players: [] };

  teamA.addPlayer("Hossein");

  const addPlayer = teamA.addPlayer;

  addPlayer.call(teamB, "Neda");

  console.log(teamA.players);
  console.log(teamB.players);
}

/**
 * Exercise 7 – apply and bind Methods
 *
 * Continue using the teamA / teamB setup from Exercise 6
 * (redefine them here, they are the same objects).
 *
 * 1) Use .apply() to add "Armita" to teamB, passing the arguments
 *    as an array: ["Armita"].
 * 2) Use .bind() to create a new function called addToTeamB that is
 *    always bound to teamB.
 * 3) Call addToTeamB("Bahar") and log teamB.players.
 */

// Answer:
{
  const teamA = {
    name: "Lions",
    players: [],
    addPlayer(playerName) {
      console.log(`${playerName} joined ${this.name}`);
      this.players.push(playerName);
    },
  };

  const teamB = { name: "Eagles", players: [] };

  teamA.addPlayer.apply(teamB, ["Armita"]);

  const addToTeamB = teamA.addPlayer.bind(teamB);

  addToTeamB("Bahar");
  console.log(teamB.players);
}

/**
 * Exercise 8 – Partial Application with bind
 *
 * Use this function:
 *   const calculateShipping = (rate, weight) => weight * rate;
 *
 * 1) Use .bind() to create a new function called expressShipping
 *    where rate is already fixed at 5 (partial application, just like
 *    bookPersiaJet23 fixed the flight number).
 * 2) Call expressShipping(10) and log the result (should be 50).
 * 3) Call expressShipping(25) and log the result (should be 125).
 */

// Answer:
{
  const calculateShipping = (rate, weight) => weight * rate;

  const expressShipping = calculateShipping.bind(null, 5);

  console.log(expressShipping(10));
  console.log(expressShipping(25));
}

/**
 * Exercise 9 – IIFE (Immediately Invoked Function Expression)
 *
 * 1) Write an IIFE using a function expression (wrapped in parentheses
 *    and called immediately) that logs "App started!" inside.
 * 2) Write a second IIFE using an arrow function that logs
 *    "Arrow IIFE running!".
 * 3) Inside the first IIFE, declare a const called secret = 42.
 *    After the IIFE ends, try to log secret outside it.
 *    Before running it, write your prediction in a comment: will it
 *    work, or will something happen?
 */

// Answer:
{
  (function () {
    console.log("App started!");
    const secret = 42;
  })();

  (() => {
    console.log("Arrow IIFE running!");
  })();

  // prediction: ReferenceError, secret is not defined
  try {
    console.log(secret);
  } catch (error) {
    console.log(error.message);
  }
}

/**
 * Exercise 10 – Block Scoping: var vs const
 *
 * 1) Write a block (just curly braces {}) that contains:
 *      - const blockVar = "I am block-scoped";
 *      - var leakedVar = "I leaked out";
 * 2) After the block, try to log blockVar and leakedVar.
 *    Before running it, write your prediction in a comment for EACH:
 *    will it work, or will something happen?
 */

// Answer:
{
  {
    const blockVar = "I am block-scoped";
    var leakedVar = "I leaked out";
  }

  // prediction blockVar: ReferenceError, blockVar is not defined
  try {
    console.log(blockVar);
  } catch (error) {
    console.log(error.message);
  }

  // prediction leakedVar: works, logs "I leaked out"
  console.log(leakedVar);
}

/**
 * Exercise 11 – Closures: Counter
 *
 * 1) Write a function called createCounter that:
 *      - Declares a variable count = 0 inside.
 *      - Returns a new function that increases count by 1 each time
 *        it is called, then logs count.
 * 2) Create two separate counters: counterA and counterB, each from
 *    createCounter().
 * 3) Call counterA() three times and counterB() two times.
 * 4) Confirm in a comment that the two counters are independent (they
 *    do not share the same count).
 */

// Answer:
{
  function createCounter() {
    let count = 0;
    return function () {
      count++;
      console.log(count);
    };
  }

  const counterA = createCounter();
  const counterB = createCounter();

  counterA();
  counterA();
  counterA();

  counterB();
  counterB();

  // confirmed: counterA logs 1, 2, 3 and counterB logs 1, 2,
  // so each counter has its own separate count
}

/**
 * Exercise 12 – Closures: Function That Returns a Configured Function
 *
 * 1) Write a function called createGreeter that takes one parameter
 *    (greeting) and returns a new function. The returned function takes
 *    one parameter (name) and logs: "GREETING, NAME!"
 *    (just like the greet function from the code).
 * 2) Use createGreeter to create:
 *      - sayHello: greeting is "Hello"
 *      - sayGoodMorning: greeting is "Good morning"
 * 3) Call sayHello("Neda") and sayGoodMorning("Hossein").
 * 4) Also call createGreeter("Hey")("Bahar") directly and log it.
 */

// Answer:
{
  function createGreeter(greeting) {
    return function (name) {
      console.log(`${greeting}, ${name}!`.toUpperCase());
    };
  }

  const sayHello = createGreeter("Hello");
  const sayGoodMorning = createGreeter("Good morning");

  sayHello("Neda");
  sayGoodMorning("Hossein");
  createGreeter("Hey")("Bahar");
}

/**
 * Bonus 1 – Predict the Output (Closure Memory)
 *
 * Look at this code. Do NOT run it yet.
 * In a comment, write your prediction for what gets logged.
 *
 *   const makeAdder = function (x) {
 *     return function (y) {
 *       return x + y;
 *     };
 *   };
 *
 *   const add5 = makeAdder(5);
 *   const add10 = makeAdder(10);
 *
 *   console.log(add5(3));
 *   console.log(add10(3));
 *   console.log(add5(add10(1)));
 *
 * After writing your prediction, run the code and check it.
 */

// Answer:
{
  // prediction: 8, then 13, then 16
  const makeAdder = function (x) {
    return function (y) {
      return x + y;
    };
  };

  const add5 = makeAdder(5);
  const add10 = makeAdder(10);

  console.log(add5(3));
  console.log(add10(3));
  console.log(add5(add10(1)));
}

/**
 * Bonus 2 – Find and Fix the Bug (call / this)
 *
 * Here is a broken piece of code:
 *
 *   const printer = {
 *     brand: "HP",
 *     print(docName) {
 *       console.log(`${this.brand} is printing: ${docName}`);
 *     },
 *   };
 *
 *   const scanner = { brand: "Canon" };
 *
 *   const print = printer.print;
 *   print("Report.pdf");
 *
 * 1) Before running it, write your prediction in a comment: will
 *    this.brand have a value, or will it be undefined?
 * 2) Run it and check.
 * 3) Fix the last line using .call() so that print uses scanner as
 *    its "this" and logs: "Canon is printing: Report.pdf".
 */

// Answer:
{
  // prediction: this.brand will be undefined
  const printer = {
    brand: "HP",
    print(docName) {
      console.log(`${this.brand} is printing: ${docName}`);
    },
  };

  const scanner = { brand: "Canon" };

  const print = printer.print;
  print.call(scanner, "Report.pdf");
}

/**
 * Bonus 3 – Build It: Configurable Discount System
 *
 * Combine default parameters, closures, and partial application.
 *
 * 1) Write a function called createDiscountCalculator that takes one
 *    parameter (discountRate). It returns a new function that takes
 *    one parameter (price) and returns the price after the discount
 *    is applied: price - (price * discountRate).
 * 2) Use createDiscountCalculator to create:
 *      - studentDiscount: 20% discount (rate: 0.2)
 *      - vipDiscount: 35% discount (rate: 0.35)
 * 3) Log studentDiscount(100) and vipDiscount(100).
 * 4) Write a second function called applyToAll that takes two parameters:
 *    prices (an array) and discountFn (a discount function). It returns
 *    a new array with the discount applied to each price, using a for
 *    loop and push.
 * 5) Log applyToAll([100, 200, 50], studentDiscount).
 * 6) Log applyToAll([100, 200, 50], vipDiscount).
 */

// Answer:
{
  function createDiscountCalculator(discountRate) {
    return function (price) {
      return price - price * discountRate;
    };
  }

  const studentDiscount = createDiscountCalculator(0.2);
  const vipDiscount = createDiscountCalculator(0.35);

  console.log(studentDiscount(100));
  console.log(vipDiscount(100));

  function applyToAll(prices, discountFn) {
    const result = [];
    for (let i = 0; i < prices.length; i++) {
      result.push(discountFn(prices[i]));
    }
    return result;
  }

  console.log(applyToAll([100, 200, 50], studentDiscount));
  console.log(applyToAll([100, 200, 50], vipDiscount));
}
