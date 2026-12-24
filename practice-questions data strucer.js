/**
 * Exercise 1 – Array Destructuring: Basic
 *
 * Use this array:
 *   const scores = [95, 78, 62];
 *
 * 1) Destructure scores into three variables: first, second, third.
 * 2) Log first, second, third.
 * 3) Now create a second array: const colors = ["red", "green", "blue", "yellow"];
 * 4) Destructure it, but SKIP the second item ("green").
 *    Only get firstColor and thirdColor.
 * 5) Log firstColor and thirdColor.
 */

// Answer:
{
  const scores = [95, 78, 62];
  const [first, second, third] = scores;
  console.log(first, second, third);

  const colors = ["red", "green", "blue", "yellow"];
  const [firstColor, , thirdColor] = colors;
  console.log(firstColor, thirdColor);
}

/**
 * Exercise 2 – Array Destructuring: Swap Variables
 *
 * 1) Declare two variables:
 *      let teamA = "Barcelona";
 *      let teamB = "Real Madrid";
 * 2) Log teamA and teamB.
 * 3) Swap their values using array destructuring in ONE line
 *    (just like [first, third] = [third, first] was used).
 * 4) Log teamA and teamB again to confirm the swap.
 */

// Answer:
{
  let teamA = "Barcelona";
  let teamB = "Real Madrid";
  console.log(teamA, teamB);
  [teamA, teamB] = [teamB, teamA];
  console.log(teamA, teamB);
}

/**
 * Exercise 3 – Array Destructuring: Nested + Default Values
 *
 * 1) Use this array:
 *      const data = [10, [20, 30]];
 *    Destructure it to get three separate variables: numA, numB, numC.
 *    (numA = 10, numB = 20, numC = 30)
 * 2) Log numA, numB, numC.
 * 3) Now use this shorter array:
 *      const [x = 5, y = 5, z = 5] = [1, 2];
 *    Before running it, write your prediction for x, y, z in a comment.
 *    Then log x, y, z.
 */

// Answer:
{
  const data = [10, [20, 30]];
  const [numA, [numB, numC]] = data;
  console.log(numA, numB, numC);

  // prediction: x = 1, y = 2, z = 5
  const [x = 5, y = 5, z = 5] = [1, 2];
  console.log(x, y, z);
}

/**
 * Exercise 4 – Object Destructuring: Basic + Rename
 *
 * Use this object:
 *   const movie = {
 *     title: "Interstellar",
 *     director: "Christopher Nolan",
 *     year: 2014,
 *   };
 *
 * 1) Destructure title and year from movie using their original names.
 * 2) Log title and year.
 * 3) Destructure director, but rename it to movieDirector.
 * 4) Log movieDirector.
 * 5) Destructure a property called rating from movie with a default
 *    value of "Not rated". Log rating.
 */

// Answer:
{
  const movie = {
    title: "Interstellar",
    director: "Christopher Nolan",
    year: 2014,
  };

  const { title, year } = movie;
  console.log(title, year);

  const { director: movieDirector } = movie;
  console.log(movieDirector);

  const { rating = "Not rated" } = movie;
  console.log(rating);
}

/**
 * Exercise 5 – Object Destructuring: Nested Object
 *
 * Use this object:
 *   const user = {
 *     name: "Neda",
 *     address: {
 *       city: "Tehran",
 *       zip: "12345",
 *     },
 *   };
 *
 * 1) Destructure name, city, and zip from user in ONE destructuring
 *    statement (just like fri: { open, close } was done).
 * 2) Log name, city, and zip.
 */

// Answer:
{
  const user = {
    name: "Neda",
    address: {
      city: "Tehran",
      zip: "12345",
    },
  };

  const {
    name,
    address: { city, zip },
  } = user;
  console.log(name, city, zip);
}

/**
 * Exercise 6 – Spread Operator: Arrays + Strings
 *
 * 1) Use these two arrays:
 *      const fruits = ["apple", "banana"];
 *      const veggies = ["carrot", "potato"];
 *    Create a new array called allFood that combines them using
 *    the spread operator.
 * 2) Log allFood.
 * 3) Create a copy of fruits called fruitsCopy using the spread
 *    operator, then add "mango" to the END of fruitsCopy using push().
 * 4) Log fruitsCopy and fruits (the original must NOT have "mango").
 * 5) Spread the string "Hello" into an array called letters and log it.
 */

// Answer:
{
  const fruits = ["apple", "banana"];
  const veggies = ["carrot", "potato"];
  const allFood = [...fruits, ...veggies];
  console.log(allFood);

  const fruitsCopy = [...fruits];
  fruitsCopy.push("mango");
  console.log(fruitsCopy);
  console.log(fruits);

  const letters = [..."Hello"];
  console.log(letters);
}

/**
 * Exercise 7 – Rest Operator: Arrays + Function Parameters
 *
 * 1) Use this destructuring:
 *      const [top, second, ...rest] = [1, 2, 3, 4, 5];
 *    Log top, second, and rest.
 * 2) Write a function called sumAll that uses the rest operator to
 *    accept any number of arguments (...numbers) and returns their sum
 *    using a for loop (just like the add function example).
 * 3) Call sumAll(1, 2, 3) and log the result.
 * 4) Call sumAll(10, 20, 30, 40) and log the result.
 */

// Answer:
{
  const [top, second, ...rest] = [1, 2, 3, 4, 5];
  console.log(top, second, rest);

  function sumAll(...numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
      total += numbers[i];
    }
    return total;
  }

  console.log(sumAll(1, 2, 3));
  console.log(sumAll(10, 20, 30, 40));
}

/**
 * Exercise 8 – Short-Circuit Evaluation: || and &&
 *
 * 1) Log the result of: "Hossein" || "Default"
 *    Before running it, write your prediction in a comment.
 * 2) Log the result of: "" || "Default"
 *    Before running it, write your prediction in a comment.
 * 3) Log the result of: 0 && "Hello"
 *    Before running it, write your prediction in a comment.
 * 4) Log the result of: "Hi" && "Hello"
 *    Before running it, write your prediction in a comment.
 * 5) Use this object:
 *      const profile = { name: "Sara" };
 *    Use || short-circuit to get profile.age, or fall back to 18 if
 *    it doesn't exist. Store the result in userAge and log it.
 */

// Answer:
{
  // prediction: Hossein
  console.log("Hossein" || "Default");
  // prediction: Default
  console.log("" || "Default");
  // prediction: 0
  console.log(0 && "Hello");
  // prediction: Hello
  console.log("Hi" && "Hello");

  const profile = { name: "Sara" };
  const userAge = profile.age || 18;
  console.log(userAge);
}

/**
 * Exercise 9 – Nullish Coalescing Operator (??)
 *
 * 1) Use this object:
 *      const settings = { volume: 0, brightness: null };
 *    Use || to get settings.volume, falling back to 50. Log the result.
 *    Before running it, write your prediction in a comment.
 * 2) Now use ?? instead of || for the same thing. Log the result.
 *    Before running it, write your prediction in a comment.
 * 3) Use ?? to get settings.brightness, falling back to 100. Log the result.
 */

// Answer:
{
  const settings = { volume: 0, brightness: null };
  // prediction: 50
  console.log(settings.volume || 50);
  // prediction: 0
  console.log(settings.volume ?? 50);
  console.log(settings.brightness ?? 100);
}

/**
 * Exercise 10 – Logical Assignment Operators (||=, ??=, &&=)
 *
 * Use these two objects:
 *   const storeA = { name: "ShopA", stock: 0 };
 *   const storeB = { name: "ShopB" };
 *
 * 1) Apply ||= to set stock to 10 on BOTH stores if their current
 *    stock is falsy. Log storeA.stock and storeB.stock.
 * 2) Apply ??= to set stock to 99 on BOTH stores if their current
 *    stock is null or undefined. Log both again.
 * 3) Add owner: "Ali" to storeA only (not storeB).
 *    Apply &&= to set owner to "Anonymous" on BOTH stores if they
 *    have an owner. Log storeA.owner and storeB.owner.
 */

// Answer:
{
  const storeA = { name: "ShopA", stock: 0 };
  const storeB = { name: "ShopB" };

  storeA.stock ||= 10;
  storeB.stock ||= 10;
  console.log(storeA.stock, storeB.stock);

  storeA.stock ??= 99;
  storeB.stock ??= 99;
  console.log(storeA.stock, storeB.stock);

  storeA.owner = "Ali";
  storeA.owner &&= "Anonymous";
  storeB.owner &&= "Anonymous";
  console.log(storeA.owner, storeB.owner);
}

/**
 * Exercise 11 – for...of Loop
 *
 * Use this array:
 *   const cities = ["Tehran", "Isfahan", "Tabriz", "Shiraz"];
 *
 * 1) Use a for...of loop to log each city.
 * 2) Use a for...of loop with .entries() to log each city with its
 *    index (position number), in this format: "0: Tehran".
 */

// Answer:
{
  const cities = ["Tehran", "Isfahan", "Tabriz", "Shiraz"];

  for (const city of cities) {
    console.log(city);
  }

  for (const [index, city] of cities.entries()) {
    console.log(`${index}: ${city}`);
  }
}

/**
 * Exercise 12 – Optional Chaining (?.)
 *
 * Use this object:
 *   const company = {
 *     name: "TechCo",
 *     ceo: { name: "Ali", age: 40 },
 *   };
 *
 * 1) Access company.ceo.name using optional chaining (?.) and log it.
 * 2) Access company.cfo?.name using optional chaining and log it.
 *    Before running it, write your prediction in a comment.
 * 3) Use ?? after the optional chain so that if the result is undefined,
 *    it falls back to "No CFO assigned". Log the result.
 */

// Answer:
{
  const company = {
    name: "TechCo",
    ceo: { name: "Ali", age: 40 },
  };

  console.log(company.ceo?.name);
  // prediction: undefined
  console.log(company.cfo?.name);
  console.log(company.cfo?.name ?? "No CFO assigned");
}

/**
 * Exercise 13 – Object.keys / Object.values / Object.entries
 *
 * Use this object:
 *   const laptop = {
 *     brand: "Dell",
 *     ram: 16,
 *     storage: 512,
 *   };
 *
 * 1) Use Object.keys(laptop) to log all the property names.
 * 2) Use Object.values(laptop) to log all the values.
 * 3) Use Object.entries(laptop) with a for...of loop to log each
 *    entry in this format: "brand: Dell".
 *    (destructure [key, value] inside the loop).
 */

// Answer:
{
  const laptop = {
    brand: "Dell",
    ram: 16,
    storage: 512,
  };

  console.log(Object.keys(laptop));
  console.log(Object.values(laptop));

  for (const [key, value] of Object.entries(laptop)) {
    console.log(`${key}: ${value}`);
  }
}

/**
 * Exercise 14 – Sets: Create, Access, Modify
 *
 * 1) Create a Set called uniqueTags from this array (which has
 *    duplicates):
 *      ["js", "css", "js", "html", "css", "js"]
 * 2) Log uniqueTags and its size.
 * 3) Check if "css" is in the set using .has() and log the result.
 * 4) Add "react" to the set using .add() and log the set again.
 * 5) Delete "html" from the set using .delete() and log the set.
 * 6) Convert uniqueTags to a regular array called tagsArray using
 *    the spread operator and log tagsArray.
 */

// Answer:
{
  const uniqueTags = new Set(["js", "css", "js", "html", "css", "js"]);
  console.log(uniqueTags, uniqueTags.size);
  console.log(uniqueTags.has("css"));
  uniqueTags.add("react");
  console.log(uniqueTags);
  uniqueTags.delete("html");
  console.log(uniqueTags);
  const tagsArray = [...uniqueTags];
  console.log(tagsArray);
}

/**
 * Exercise 15 – Maps: Create and Use
 *
 * 1) Create a new empty Map called productMap.
 * 2) Add these entries using .set():
 *      "name" → "Laptop"
 *      "price" → 999
 *      "inStock" → true
 * 3) Get and log the value for "name".
 * 4) Get and log the value for "price".
 * 5) Log productMap.size.
 * 6) Use a for...of loop on productMap to log each key and value in
 *    this format: "name: Laptop".
 */

// Answer:
{
  const productMap = new Map();
  productMap.set("name", "Laptop");
  productMap.set("price", 999);
  productMap.set("inStock", true);

  console.log(productMap.get("name"));
  console.log(productMap.get("price"));
  console.log(productMap.size);

  for (const [key, value] of productMap) {
    console.log(`${key}: ${value}`);
  }
}

/**
 * Exercise 16 – String Methods: indexOf, slice, toUpperCase, toLowerCase
 *
 * Use this string:
 *   const sentence = "JavaScript is a powerful language.";
 *
 * 1) Log the index of the first "a" in sentence.
 * 2) Slice from index 0 to the first space to get only "JavaScript",
 *    using indexOf(" ") to find where to stop.
 * 3) Log the full sentence in uppercase.
 * 4) Log the full sentence in lowercase.
 */

// Answer:
{
  const sentence = "JavaScript is a powerful language.";
  console.log(sentence.indexOf("a"));
  console.log(sentence.slice(0, sentence.indexOf(" ")));
  console.log(sentence.toUpperCase());
  console.log(sentence.toLowerCase());
}

/**
 * Exercise 17 – String Methods: replace, includes, startsWith, endsWith,
 *               split, join
 *
 * Use this string:
 *   const bio = "my name is hossein and i love javascript";
 *
 * 1) Log whether bio includes "hossein".
 * 2) Log whether bio startsWith "my".
 * 3) Log whether bio endsWith "java".
 * 4) Replace "javascript" with "TypeScript" and log the result.
 * 5) Split bio into an array of words using split(" ") and log it.
 * 6) Join the same words back together using " - " as the separator
 *    and log the result.
 */

// Answer:
{
  const bio = "my name is hossein and i love javascript";
  console.log(bio.includes("hossein"));
  console.log(bio.startsWith("my"));
  console.log(bio.endsWith("java"));
  console.log(bio.replace("javascript", "TypeScript"));
  const words = bio.split(" ");
  console.log(words);
  console.log(words.join(" - "));
}

/**
 * Exercise 18 – String Methods: padStart, padEnd, repeat, trim
 *
 * 1) Create a string called code = "A7".
 *    Use padStart to make it exactly 6 characters wide, filling with "0".
 *    Log the result.
 * 2) Use padEnd on the result of step 1 to make it 10 characters wide,
 *    filling with "-". Log the result.
 * 3) Create a string called line = "=-".
 *    Use repeat to log line repeated 10 times.
 * 4) Use this string:
 *      const rawInput = "   hossein@gmail.com   ";
 *    Trim the spaces and convert to uppercase in ONE chained line and
 *    log the result.
 */

// Answer:
{
  const code = "A7";
  const padded = code.padStart(6, "0");
  console.log(padded);
  console.log(padded.padEnd(10, "-"));

  const line = "=-";
  console.log(line.repeat(10));

  const rawInput = "   hossein@gmail.com   ";
  console.log(rawInput.trim().toUpperCase());
}

/**
 * Bonus 1 – Predict the Output (Spread vs Rest)
 *
 * Look at these two code blocks. Do NOT run them yet.
 * In a comment, write your prediction for each one.
 *
 * Block A:
 *   const [h, ...tail] = [10, 20, 30, 40];
 *   console.log(h);
 *   console.log(tail);
 *
 * Block B:
 *   function showArgs(...args) {
 *     console.log(args);
 *     console.log(args.length);
 *   }
 *   showArgs(1, 2, 3, 4);
 *
 * 1) Write your predictions in comments, then run both blocks.
 * 2) Now call showArgs with a spread array instead of separate values:
 *      const nums = [5, 6, 7];
 *      showArgs(...nums);
 *    Before running it, write your prediction in a comment. Then run.
 */

// Answer:
{
  // prediction A: 10 then [20, 30, 40]
  // prediction B: [1, 2, 3, 4] then 4
  const [h, ...tail] = [10, 20, 30, 40];
  console.log(h);
  console.log(tail);

  function showArgs(...args) {
    console.log(args);
    console.log(args.length);
  }
  showArgs(1, 2, 3, 4);

  // prediction: [5, 6, 7] then 3
  const nums = [5, 6, 7];
  showArgs(...nums);
}

/**
 * Bonus 2 – Find and Fix the Bug (Short-circuit + ??)
 *
 * A site tracks how many visitors a page has.
 * Here is the broken logic:
 *
 *   const pageA = { title: "Home", visitors: 0 };
 *   const pageB = { title: "About" };
 *
 *   const visitorsA = pageA.visitors || 100;
 *   const visitorsB = pageB.visitors || 100;
 *
 *   console.log(visitorsA);
 *   console.log(visitorsB);
 *
 * 1) Before running it, write your prediction for visitorsA and
 *    visitorsB in a comment.
 * 2) Run it. Which value has the bug, and why?
 *    Write only the buggy variable name and its wrong value in a comment.
 * 3) Fix ONLY the buggy line using ?? instead of ||.
 * 4) Log both fixed values to confirm.
 */

// Answer:
{
  // prediction: visitorsA = 100, visitorsB = 100
  // bug: visitorsA = 100
  const pageA = { title: "Home", visitors: 0 };
  const pageB = { title: "About" };

  const visitorsA = pageA.visitors ?? 100;
  const visitorsB = pageB.visitors || 100;

  console.log(visitorsA);
  console.log(visitorsB);
}

/**
 * Bonus 3 – Build It: Student Directory
 *
 * Combine destructuring, spread, for...of, optional chaining, Set, and
 * string methods into one task.
 *
 * Use this data:
 *   const students = [
 *     { name: "neda karimi", score: 88, city: "Tehran" },
 *     { name: "ali reza", score: 72, city: "Isfahan" },
 *     { name: "neda karimi", score: 88, city: "Tehran" },
 *     { name: "bahar ahmadi", score: 55, city: null },
 *   ];
 *
 * 1) Use a for...of loop over students. Inside the loop, destructure
 *    { name, score, city } from each student.
 * 2) Use optional chaining + ?? so that if city is null or undefined,
 *    it falls back to "Unknown".
 * 3) Capitalize the student's name: split it into words, capitalize the
 *    first letter of each word, then join them back (just like the
 *    capitalizeName function from the code).
 * 4) Log a line for each student in this format:
 *    "Neda Karimi | Score: 88 | City: Tehran"
 * 5) After the loop, create a Set of all student names (use the
 *    capitalized version) and log its size to show how many UNIQUE
 *    students there are.
 */

// Answer:
{
  const students = [
    { name: "neda karimi", score: 88, city: "Tehran" },
    { name: "ali reza", score: 72, city: "Isfahan" },
    { name: "neda karimi", score: 88, city: "Tehran" },
    { name: "bahar ahmadi", score: 55, city: null },
  ];

  function capitalizeName(fullName) {
    return fullName
      .split(" ")
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(" ");
  }

  const names = [];

  for (const student of students) {
    const { name, score, city } = student;
    const cityName = student?.city ?? "Unknown";
    const niceName = capitalizeName(name);
    names.push(niceName);
    console.log(`${niceName} | Score: ${score} | City: ${cityName}`);
  }

  const uniqueNames = new Set(names);
  console.log(uniqueNames.size);
}
