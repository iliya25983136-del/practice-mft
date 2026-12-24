/**
 * Exercise 1 – Function Declaration: Simple Calculator
 *
 * Write a function called addNumbers that takes two parameters
 * (numberOne and numberTwo) and returns their sum.
 *
 * 1) Declare the function using a normal function declaration
 *    (just like calcAge1 was written).
 * 2) Call addNumbers(15, 27) and store the result in a variable
 *    called sumResult.
 * 3) Log sumResult.
 * 4) Call addNumbers(100, 50) directly inside a console.log (no
 *    extra variable needed this time).
 */

// Answer:
function addNumbers(numberOne, numberTwo) {
  return numberOne + numberTwo;
}
const sumResult = addNumbers(15, 27);
console.log(sumResult);
console.log(addNumbers(100, 50));

/**
 * Exercise 2 – Function Expression: Discount Calculator
 *
 * Write a function expression called calculateDiscount that takes one
 * parameter (price) and returns price * 0.9 (a 10% discount).
 *
 * 1) Declare it as a function expression (just like calcAge2 was written).
 * 2) Call calculateDiscount(200) and store the result in discountedPrice.
 * 3) Log discountedPrice.
 */

// Answer:
const calculateDiscount = function (price) {
  return price * 0.9;
};
const discountedPrice = calculateDiscount(200);
console.log(discountedPrice);

/**
 * Exercise 3 – Arrow Function: Square a Number
 *
 * 1) Write an arrow function called squareNumber that takes one
 *    parameter (num) and returns num * num. Use the short arrow style
 *    (just like calcAge3 was written, with no curly braces).
 * 2) Call squareNumber(7) and log the result.
 * 3) Now write a SECOND arrow function called introduceStudent that takes
 *    two parameters (studentName and grade) and returns a sentence using
 *    a template literal: "NAME is in grade GRADE." This one needs curly
 *    braces and a return statement (just like yearsUntilRetirement).
 * 4) Log introduceStudent("Bahar", 9).
 */

// Answer:
const squareNumber = (num) => num * num;
console.log(squareNumber(7));

const introduceStudent = (studentName, grade) => {
  return `${studentName} is in grade ${grade}.`;
};
console.log(introduceStudent("Bahar", 9));

/**
 * Exercise 4 – Functions Calling Other Functions
 *
 * 1) Write a function called doubleNumber that takes one parameter (num)
 *    and returns num * 2.
 * 2) Write a SECOND function called describeDouble that takes one
 *    parameter (num). Inside it, call doubleNumber(num) and store the
 *    result in a variable called doubled. Then return a sentence using
 *    a template literal: "Double of NUM is DOUBLED."
 *    (just like juiceMakerWithPieces called fruitSlicer)
 * 3) Log the result of describeDouble(9).
 */

// Answer:
function doubleNumber(num) {
  return num * 2;
}
function describeDouble(num) {
  const doubled = doubleNumber(num);
  return `Double of ${num} is ${doubled}.`;
}
console.log(describeDouble(9));

/**
 * Exercise 5 – Arrays: Basic Access
 *
 * Use this array:
 *   const colors = ["red", "green", "blue", "yellow", "purple"];
 *
 * 1) Log the first item in the array.
 * 2) Log the last item in the array, using colors.length (not the number
 *    4 directly).
 * 3) Log how many items are in the array.
 * 4) Change the second item ("green") to "orange".
 * 5) Log the full array after the change.
 */

// Answer:
const colors = ["red", "green", "blue", "yellow", "purple"];
console.log(colors[0]);
console.log(colors[colors.length - 1]);
console.log(colors.length);
colors[1] = "orange";
console.log(colors);

/**
 * Exercise 6 – Arrays Inside Other Arrays/Objects
 *
 * Use this data:
 *   const studentName = "Armita";
 *   const studentGrade = 9;
 *   const studentSubjects = ["Math", "Science", "Art"];
 *
 * 1) Create an array called studentInfo that holds, in this order:
 *    studentName, studentGrade, studentSubjects (so one item in the
 *    array is itself another array — just like personalInfo held friends).
 * 2) Log studentInfo and studentInfo.length.
 * 3) Log only the FIRST subject from inside studentInfo (you will need
 *    two square brackets in a row to reach it).
 */

// Answer:
const studentName = "Armita";
const studentGrade = 9;
const studentSubjects = ["Math", "Science", "Art"];
const studentInfo = [studentName, studentGrade, studentSubjects];
console.log(studentInfo);
console.log(studentInfo.length);
console.log(studentInfo[2][0]);

/**
 * Exercise 7 – Array Methods: push / unshift / pop / shift
 *
 * Use this array:
 *   const tasks = ["wake up", "study", "sleep"];
 *
 * 1) Add "eat breakfast" to the END of tasks using push(). Log the new
 *    length that push() returns.
 * 2) Add "exercise" to the START of tasks using unshift(). Log the new
 *    length that unshift() returns.
 * 3) Remove the LAST item from tasks using pop(). Log the removed item.
 * 4) Remove the FIRST item from tasks using shift(). Log the removed item.
 * 5) Log the final tasks array.
 */

// Answer:
const tasks = ["wake up", "study", "sleep"];
console.log(tasks.push("eat breakfast"));
console.log(tasks.unshift("exercise"));
console.log(tasks.pop());
console.log(tasks.shift());
console.log(tasks);

/**
 * Exercise 8 – Array Methods: indexOf / includes
 *
 * Use this array:
 *   const skills = ["HTML", "CSS", "JavaScript", "Python"];
 *
 * 1) Log the index (position) of "JavaScript" in the array.
 * 2) Log the index of "Java" in the array (without quotes around Java,
 *    careful — it's not the same word as JavaScript).
 * 3) Log whether skills includes "CSS" (true/false).
 * 4) Log whether skills includes "Ruby" (true/false).
 * 5) Using an if statement, log "You know JavaScript!" only if the
 *    array includes "JavaScript".
 */

// Answer:
const skills = ["HTML", "CSS", "JavaScript", "Python"];
console.log(skills.indexOf("JavaScript"));
console.log(skills.indexOf("Java"));
console.log(skills.includes("CSS"));
console.log(skills.includes("Ruby"));
if (skills.includes("JavaScript")) {
  console.log("You know JavaScript!");
}

/**
 * Exercise 9 – Objects: Create and Access
 *
 * Create an object called bookInfo with these properties:
 *   - title: "Clean Code"
 *   - author: "Robert Martin"
 *   - pages: 464
 *   - isAvailable: true
 *
 * 1) Log bookInfo.title using dot notation.
 * 2) Log bookInfo["author"] using bracket notation.
 * 3) Add a NEW property to bookInfo called category, with the value
 *    "Programming" (add it after creating the object, like
 *    userInfoObject.location was added).
 * 4) Log the full bookInfo object using console.table().
 */

// Answer:
const bookInfo = {
  title: "Clean Code",
  author: "Robert Martin",
  pages: 464,
  isAvailable: true,
};
console.log(bookInfo.title);
console.log(bookInfo["author"]);
bookInfo.category = "Programming";
console.table(bookInfo);

/**
 * Exercise 10 – Objects: Computed Bracket Access
 *
 * Use this object:
 *   const carInfo = {
 *     carBrand: "Toyota",
 *     carModel: "Corolla",
 *     carYear: 2022,
 *   };
 *
 * 1) Create a variable called fieldKey with the value "Brand".
 * 2) Using bracket notation and fieldKey, log the value of carBrand
 *    WITHOUT typing "carBrand" directly — combine the string "car" with
 *    fieldKey inside the brackets (just like "first" + nameKey was used).
 * 3) Do the same thing again, but this time access carModel using a
 *    similar combined bracket expression.
 */

// Answer:
const carInfo = {
  carBrand: "Toyota",
  carModel: "Corolla",
  carYear: 2022,
};
const fieldKey = "Brand";
console.log(carInfo["car" + fieldKey]);
const modelKey = "Model";
console.log(carInfo["car" + modelKey]);

/**
 * Exercise 11 – Object Methods and "this"
 *
 * Create an object called petProfile with these properties:
 *   - name: "Rex"
 *   - species: "Dog"
 *   - birthYear: 2021
 *
 * 1) Add a method called calcAge to petProfile. Inside it, use "this" to
 *    access birthYear, and return 2026 - this.birthYear
 *    (just like userProfile.calcAge worked).
 * 2) Add a SECOND method called getSummary that returns a sentence using
 *    a template literal: "NAME the SPECIES is AGE years old."
 *    Inside getSummary, call this.calcAge() to get the age
 *    (just like getBio called this.calcAge()).
 * 3) Log the result of petProfile.getSummary().
 */

// Answer:
const petProfile = {
  name: "Rex",
  species: "Dog",
  birthYear: 2021,
  calcAge: function () {
    return 2026 - this.birthYear;
  },
  getSummary: function () {
    return `${this.name} the ${this.species} is ${this.calcAge()} years old.`;
  },
};
console.log(petProfile.getSummary());

/**
 * Exercise 12 – For Loop: Counting and Building an Array
 *
 * 1) Write a for loop that logs "Lap 1", "Lap 2", up to "Lap 5"
 *    (5 total lines), just like the push-up loop example.
 * 2) Create an empty array called squares.
 * 3) Write a SECOND for loop that goes from 1 to 5 (inclusive) and
 *    pushes the square of each number (i * i) into squares.
 * 4) Log squares after the loop finishes.
 */

// Answer:
for (let lap = 1; lap <= 5; lap++) {
  console.log(`Lap ${lap}`);
}
const squares = [];
for (let i = 1; i <= 5; i++) {
  squares.push(i * i);
}
console.log(squares);

/**
 * Exercise 13 – For Loop Over an Array + typeof
 *
 * Use this array:
 *   const mixedData = ["Neda", 23, true, "teacher", 99];
 *
 * 1) Write a for loop that goes through mixedData from start to end.
 * 2) Inside the loop, log each item together with its typeof
 *    (just like the userInfoArray loop did).
 * 3) Create an empty array called numberItems.
 * 4) Inside the SAME loop (or a new one, your choice), push only the
 *    items whose typeof is "number" into numberItems.
 * 5) Log numberItems after the loop.
 */

// Answer:
const mixedData = ["Neda", 23, true, "teacher", 99];
const numberItems = [];
for (let i = 0; i < mixedData.length; i++) {
  console.log(mixedData[i], typeof mixedData[i]);
  if (typeof mixedData[i] === "number") {
    numberItems.push(mixedData[i]);
  }
}
console.log(numberItems);

/**
 * Exercise 14 – Continue and Break
 *
 * Use this array:
 *   const mixedValues = [5, "hello", 10, "world", 0, 15];
 *
 * 1) Write a for loop over mixedValues. Use "continue" to SKIP any item
 *    that is NOT a number (just like the "Strings Only" example skipped
 *    non-strings). Log every number you don't skip.
 * 2) Write a SECOND, separate for loop over mixedValues. This time, use
 *    "break" to STOP the loop completely the first time you reach the
 *    string "world" (just like the "Stop at Number" example). Log every
 *    item before that point.
 */

// Answer:
const mixedValues = [5, "hello", 10, "world", 0, 15];
for (let i = 0; i < mixedValues.length; i++) {
  if (typeof mixedValues[i] !== "number") continue;
  console.log(mixedValues[i]);
}
for (let i = 0; i < mixedValues.length; i++) {
  if (mixedValues[i] === "world") break;
  console.log(mixedValues[i]);
}

/**
 * Exercise 15 – Nested Loops: Multiplication Mini-Table
 *
 * 1) Write a nested for loop: the outer loop (i) goes from 1 to 3, and
 *    the inner loop (j) goes from 1 to 3.
 * 2) Inside the inner loop, log a line like this for every combination:
 *    "1 * 1 : 1" (use a template literal, just like the multiplication
 *    table example: `${i} * ${j} :`, i * j).
 * 3) After both loops, you should have 9 total lines logged.
 */

// Answer:
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`${i} * ${j} :`, i * j);
  }
}

/**
 * Exercise 16 – While and Do-While: Countdown
 *
 * 1) Using a while loop, log a countdown from 5 down to 1
 *    ("5", "4", "3", "2", "1" — five separate console.log lines),
 *    just like the push-up while loop example, but counting DOWN
 *    instead of up.
 * 2) Using a do-while loop, log "Attempt 1" through "Attempt 3"
 *    (three separate lines), just like the push-up do-while example.
 */

// Answer:
let countdown = 5;
while (countdown >= 1) {
  console.log(countdown);
  countdown--;
}
let attempt = 1;
do {
  console.log(`Attempt ${attempt}`);
  attempt++;
} while (attempt <= 3);

/**
 * Bonus 1 – Predict the Output (Function + Array Combo)
 *
 * Look at the code below. Do NOT run it yet. In a comment, write your
 * prediction for what gets logged.
 *
 *   function getFirstAndLast(arr) {
 *     return [arr[0], arr[arr.length - 1]];
 *   }
 *
 *   const numbers = [4, 8, 15, 16, 23, 42];
 *   const result = getFirstAndLast(numbers);
 *   console.log(result);
 *   console.log(result.length);
 *
 * 1) Run the code and check your prediction in a comment.
 * 2) Now call getFirstAndLast with an array that only has ONE item
 *    in it, for example [7]. Before running it, write your guess for
 *    the result in a comment. Then run it and confirm.
 */

// Answer:
function getFirstAndLast(arr) {
  return [arr[0], arr[arr.length - 1]];
}
const numbers = [4, 8, 15, 16, 23, 42];
const result = getFirstAndLast(numbers);
console.log(result);
console.log(result.length);
const singleResult = getFirstAndLast([7]);
console.log(singleResult);

/**
 * Bonus 2 – Find and Fix the Bug (Object + this)
 *
 * Here is a broken object:
 *
 *   const wallet = {
 *     balance: 100,
 *     addMoney: function (amount) {
 *       balance = balance + amount; // missing "this."
 *       return balance;
 *     },
 *   };
 *
 *   console.log(wallet.addMoney(50));
 *
 * 1) Before running it, write your prediction in a comment: will this
 *    work, or will it cause an error? (hint: think about how userProfile
 *    used "this.birthYear", not just "birthYear", inside its method).
 * 2) Run it and check your prediction.
 * 3) Fix the addMoney method by correctly using "this.balance" everywhere
 *    it's needed, so it works properly.
 * 4) Log wallet.addMoney(50) again using the fixed version, and also log
 *    wallet.balance right after, to confirm the value was actually saved.
 */

// Answer:
const wallet = {
  balance: 100,
  addMoney: function (amount) {
    this.balance = this.balance + amount;
    return this.balance;
  },
};
console.log(wallet.addMoney(50));
console.log(wallet.balance);

/**
 * Bonus 3 – Build It: Grade Report Generator
 *
 * Combine functions, arrays, objects, and loops into one task.
 *
 * Use this data:
 *   const studentScores = [70, 85, 60, 95, 40];
 *
 * 1) Write a function called getLetterGrade that takes one parameter
 *    (score) and returns a letter using these rules:
 *      - 90 or higher → "A"
 *      - 70 to 89 → "B"
 *      - 50 to 69 → "C"
 *      - below 50 → "F"
 *    (you can use if / else if / else inside the function)
 * 2) Create an empty array called gradeReport.
 * 3) Write a for loop over studentScores. For each score, call
 *    getLetterGrade(score) and push the result into gradeReport.
 * 4) Log gradeReport after the loop (it should be an array of letters).
 * 5) Create an object called classSummary with two properties:
 *      - totalStudents: studentScores.length
 *      - grades: gradeReport
 * 6) Log classSummary using console.table().
 */

// Answer:
const studentScores = [70, 85, 60, 95, 40];

function getLetterGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 50) {
    return "C";
  } else {
    return "F";
  }
}

const gradeReport = [];
for (let i = 0; i < studentScores.length; i++) {
  gradeReport.push(getLetterGrade(studentScores[i]));
}
console.log(gradeReport);

const classSummary = {
  totalStudents: studentScores.length,
  grades: gradeReport,
};
console.table(classSummary);
