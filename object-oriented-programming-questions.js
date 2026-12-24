/**
 * Exercise 1 – Constructor Function and instanceof
 *
 * Write a constructor function called Animal that takes two parameters:
 *   - species (string)
 *   - sound   (string)
 *
 * 1) Inside the constructor, set this.species and this.sound.
 * 2) Create two instances:
 *      const cat = new Animal("Cat", "Meow");
 *      const dog = new Animal("Dog", "Woof");
 * 3) Log cat and dog.
 * 4) Log whether cat instanceof Animal is true.
 */

// Answer:
const Animal = function (species, sound) {
  this.species = species;
  this.sound = sound;
};

const cat = new Animal("Cat", "Meow");
const dog = new Animal("Dog", "Woof");

console.log(cat);
console.log(dog);
console.log(cat instanceof Animal);

/**
 * Exercise 2 – Prototype Instance Methods
 *
 * Continue using the Animal constructor from Exercise 1.
 *
 * 1) Add a method called makeSound to Animal.prototype that logs:
 *    "The Cat says Meow!" (using this.species and this.sound).
 * 2) Call cat.makeSound() and dog.makeSound().
 * 3) Log cat.__proto__ === Animal.prototype and confirm it is true.
 * 4) Log Animal.prototype.isPrototypeOf(cat).
 */

// Answer:
Animal.prototype.makeSound = function () {
  console.log(`The ${this.species} says ${this.sound}!`);
};

cat.makeSound();
dog.makeSound();
console.log(cat.__proto__ === Animal.prototype);
console.log(Animal.prototype.isPrototypeOf(cat));

/**
 * Exercise 3 – Prototype Properties and hasOwnProperty
 *
 * Continue using Animal from Exercises 1 and 2.
 *
 * 1) Add a property called planet to Animal.prototype with the value
 *    "Earth".
 * 2) Log cat.planet — the instance should still access it through
 *    the prototype.
 * 3) Log cat.hasOwnProperty("species") and cat.hasOwnProperty("planet").
 *    Before running them, write your prediction for each in a comment.
 */

// Answer:
Animal.prototype.planet = "Earth";

console.log(cat.planet);
console.log(cat.hasOwnProperty("species"));
console.log(cat.hasOwnProperty("planet"));

/**
 * Exercise 4 – Static Methods and Properties
 *
 * Continue using Animal from the previous exercises.
 *
 * 1) Add a static method called describe to Animal that logs:
 *    "Animal constructor: creates animal instances."
 * 2) Add a static property called kingdom with the value "Animalia".
 * 3) Call Animal.describe() and log Animal.kingdom.
 * 4) Try calling cat.describe() and write your prediction in a comment
 *    before running — will it work?
 */

// Answer:
Animal.describe = function () {
  console.log("Animal constructor: creates animal instances.");
};

Animal.kingdom = "Animalia";

Animal.describe();
console.log(Animal.kingdom);

try {
  cat.describe();
} catch (error) {
  console.log(error.message);
}

/**
 * Exercise 5 – ES6 Class: Basic
 *
 * Write an ES6 class called Vehicle with:
 *   - A constructor that takes: brand (string), speed (number)
 *   - A prototype method called describe that logs:
 *     "This is a brand going speed km/h."
 *   - A static method called info that logs:
 *     "Vehicle: a means of transportation."
 *   - A static property called category = "Transport"
 *
 * 1) Create two instances:
 *      const car = new Vehicle("Toyota", 180);
 *      const bike = new Vehicle("Honda", 120);
 * 2) Call car.describe() and bike.describe().
 * 3) Call Vehicle.info() and log Vehicle.category.
 */

// Answer:
class Vehicle {
  constructor(brand, speed) {
    this.brand = brand;
    this.speed = speed;
  }

  describe() {
    console.log(`This is a ${this.brand} going ${this.speed} km/h.`);
  }

  static info() {
    console.log("Vehicle: a means of transportation.");
  }

  static category = "Transport";
}

const car = new Vehicle("Toyota", 180);
const bike = new Vehicle("Honda", 120);

car.describe();
bike.describe();
Vehicle.info();
console.log(Vehicle.category);

/**
 * Exercise 6 – Getters and Setters in a Class
 *
 * Write an ES6 class called Temperature with:
 *   - A constructor that takes celsius (number) and stores it as
 *     this._celsius.
 *   - A getter called fahrenheit that returns this._celsius * 9/5 + 32.
 *   - A setter called celsius that sets this._celsius, but only if
 *     the value is a number and is above -273.15 (absolute zero).
 *     If not valid, log: "Temperature below absolute zero is impossible."
 *   - A getter called celsius that returns this._celsius.
 *
 * 1) Create: const temp = new Temperature(100);
 * 2) Log temp.celsius and temp.fahrenheit.
 * 3) Set temp.celsius = 0 and log temp.fahrenheit again.
 * 4) Try temp.celsius = -300 and confirm the error message logs.
 */

// Answer:
class Temperature {
  constructor(celsius) {
    this._celsius = celsius;
  }

  get fahrenheit() {
    return (this._celsius * 9) / 5 + 32;
  }

  set celsius(value) {
    if (typeof value === "number" && value > -273.15) {
      this._celsius = value;
    } else {
      console.log("Temperature below absolute zero is impossible.");
    }
  }

  get celsius() {
    return this._celsius;
  }
}

const temp = new Temperature(100);

console.log(temp.celsius);
console.log(temp.fahrenheit);
temp.celsius = 0;
console.log(temp.fahrenheit);
temp.celsius = -300;

/**
 * Exercise 7 – Getters and Setters in an Object Literal
 *
 * Create an object called shoppingCart with:
 *   - An array called items = []
 *   - A getter called lastItem that returns the last item in items
 *     using .at(-1).
 *   - A setter called lastItem that pushes the value to items.
 *
 * 1) Log shoppingCart.lastItem (should be undefined — items is empty).
 * 2) Set shoppingCart.lastItem = "Laptop" and log shoppingCart.items.
 * 3) Set shoppingCart.lastItem = "Phone" and log shoppingCart.lastItem.
 */

// Answer:
const shoppingCart = {
  items: [],

  get lastItem() {
    return this.items.at(-1);
  },

  set lastItem(value) {
    this.items.push(value);
  },
};

console.log(shoppingCart.lastItem);
shoppingCart.lastItem = "Laptop";
console.log(shoppingCart.items);
shoppingCart.lastItem = "Phone";
console.log(shoppingCart.lastItem);

/**
 * Exercise 8 – Object.create
 *
 * Create a prototype object called AnimalProto with:
 *   - A method called init(species, sound) that sets
 *     this.species and this.sound.
 *   - A method called makeSound that logs:
 *     "The SPECIES says SOUND!"
 *
 * 1) Create a new instance using Object.create(AnimalProto).
 *    Call it bird.
 * 2) Call bird.init("Bird", "Tweet").
 * 3) Call bird.makeSound().
 * 4) Log bird.__proto__ === AnimalProto.
 */

// Answer:
const AnimalProto = {
  init(species, sound) {
    this.species = species;
    this.sound = sound;
  },

  makeSound() {
    console.log(`The ${this.species} says ${this.sound}!`);
  },
};

const bird = Object.create(AnimalProto);

bird.init("Bird", "Tweet");
bird.makeSound();
console.log(bird.__proto__ === AnimalProto);

/**
 * Exercise 9 – Inheritance Between Constructor Functions
 *
 * Use this parent constructor (copy it exactly):
 *   const Creature = function (name, habitat) {
 *     this.name = name;
 *     this.habitat = habitat;
 *   };
 *   Creature.prototype.describe = function () {
 *     console.log(`${this.name} lives in ${this.habitat}.`);
 *   };
 *
 * 1) Write a child constructor called WildAnimal that takes
 *    name, habitat, and dangerLevel.
 *    Inside it, call Creature using .call() to set name and habitat,
 *    then set this.dangerLevel.
 * 2) Link WildAnimal.prototype to Creature.prototype using
 *    Object.create.
 * 3) Add a method called warn to WildAnimal.prototype that logs:
 *    "Warning: NAME is danger level DANGERLEVEL!"
 * 4) Restore WildAnimal.prototype.constructor back to WildAnimal.
 * 5) Create: const lion = new WildAnimal("Lion", "Savanna", 5);
 * 6) Call lion.warn() and lion.describe().
 * 7) Log lion instanceof WildAnimal and lion instanceof Creature.
 */

// Answer:
const Creature = function (name, habitat) {
  this.name = name;
  this.habitat = habitat;
};

Creature.prototype.describe = function () {
  console.log(`${this.name} lives in ${this.habitat}.`);
};

const WildAnimal = function (name, habitat, dangerLevel) {
  Creature.call(this, name, habitat);
  this.dangerLevel = dangerLevel;
};

WildAnimal.prototype = Object.create(Creature.prototype);

WildAnimal.prototype.warn = function () {
  console.log(`Warning: ${this.name} is danger level ${this.dangerLevel}!`);
};

WildAnimal.prototype.constructor = WildAnimal;

const lion = new WildAnimal("Lion", "Savanna", 5);

lion.warn();
lion.describe();
console.log(lion instanceof WildAnimal);
console.log(lion instanceof Creature);

/**
 * Exercise 10 – Inheritance Between ES6 Classes
 *
 * Write a parent class called Shape with:
 *   - A constructor that takes color (string).
 *   - A method called describe that logs: "This shape is COLOR."
 *
 * Write a child class called Circle that extends Shape with:
 *   - A constructor that takes color and radius.
 *     Call super() to pass color up.
 *   - A method called area that returns Math.PI * radius ** 2
 *     (store radius as this.radius in the constructor).
 *   - An OVERRIDE of describe that logs:
 *     "This is a COLOR circle with radius RADIUS."
 *
 * 1) Create: const redCircle = new Circle("red", 5);
 * 2) Call redCircle.describe() — confirm it uses the overridden version.
 * 3) Log redCircle.area().
 * 4) Log redCircle instanceof Circle and redCircle instanceof Shape.
 */

// Answer:
class Shape {
  constructor(color) {
    this.color = color;
  }

  describe() {
    console.log(`This shape is ${this.color}.`);
  }
}

class Circle extends Shape {
  constructor(color, radius) {
    super(color);
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius ** 2;
  }

  describe() {
    console.log(`This is a ${this.color} circle with radius ${this.radius}.`);
  }
}

const redCircle = new Circle("red", 5);

redCircle.describe();
console.log(redCircle.area());
console.log(redCircle instanceof Circle);
console.log(redCircle instanceof Shape);

/**
 * Exercise 11 – Inheritance Between Object.create Prototypes
 *
 * Use this parent prototype object:
 *   const CreatureProto = {
 *     init(name, habitat) {
 *       this.name = name;
 *       this.habitat = habitat;
 *     },
 *     describe() {
 *       console.log(`${this.name} lives in ${this.habitat}.`);
 *     },
 *   };
 *
 * 1) Create a child prototype called BirdProto using Object.create.
 * 2) Add an init method to BirdProto that takes name, habitat, and
 *    canFly. Inside it call CreatureProto.init.call(this, name, habitat)
 *    to reuse the parent init, then set this.canFly.
 * 3) Add a method called flyStatus to BirdProto that logs:
 *    "NAME can fly: true/false" (using this.name and this.canFly).
 * 4) Create: const eagle = Object.create(BirdProto);
 * 5) Call eagle.init("Eagle", "Mountains", true).
 * 6) Call eagle.flyStatus() and eagle.describe().
 */

// Answer:
const CreatureProto = {
  init(name, habitat) {
    this.name = name;
    this.habitat = habitat;
  },
  describe() {
    console.log(`${this.name} lives in ${this.habitat}.`);
  },
};

const BirdProto = Object.create(CreatureProto);

BirdProto.init = function (name, habitat, canFly) {
  CreatureProto.init.call(this, name, habitat);
  this.canFly = canFly;
};

BirdProto.flyStatus = function () {
  console.log(`${this.name} can fly: ${this.canFly}`);
};

const eagle = Object.create(BirdProto);

eagle.init("Eagle", "Mountains", true);
eagle.flyStatus();
eagle.describe();

/**
 * Exercise 12 – Private Fields and Methods
 *
 * Write a class called BankAccount with:
 *   - A private field #balance = 0
 *   - A private field #pin
 *   - A public field accountType = "Standard"
 *   - A constructor that takes owner (string) and pin (number).
 *     Set this.owner and this.#pin. Log: "Account created for OWNER."
 *   - A public method deposit(amount) that adds amount to #balance
 *     and returns this (for chaining).
 *   - A public method withdraw(amount) that subtracts amount from
 *     #balance and returns this (for chaining).
 *   - A public method getBalance() that returns #balance.
 *   - A private method #isValidAmount(amount) that returns true if
 *     amount > 0 and is a number.
 *   - A getter called latestBalance that returns #balance.
 *
 * 1) Create: const myAccount = new BankAccount("Neda", 1234);
 * 2) Call myAccount.deposit(500) and myAccount.withdraw(150).
 * 3) Log myAccount.getBalance() and myAccount.latestBalance.
 * 4) Try accessing myAccount.#balance directly and write your
 *    prediction in a comment — will it work?
 */

// Answer:
{
  class BankAccount {
    #balance = 0;
    #pin;
    accountType = "Standard";

    constructor(owner, pin) {
      this.owner = owner;
      this.#pin = pin;
      console.log(`Account created for ${owner}.`);
    }

    #isValidAmount(amount) {
      return typeof amount === "number" && amount > 0;
    }

    deposit(amount) {
      if (this.#isValidAmount(amount)) {
        this.#balance += amount;
      }
      return this;
    }

    withdraw(amount) {
      if (this.#isValidAmount(amount)) {
        this.#balance -= amount;
      }
      return this;
    }

    getBalance() {
      return this.#balance;
    }

    get latestBalance() {
      return this.#balance;
    }
  }

  const myAccount = new BankAccount("Neda", 1234);

  myAccount.deposit(500);
  myAccount.withdraw(150);
  console.log(myAccount.getBalance());
  console.log(myAccount.latestBalance);
}

/**
 * Exercise 13 – Static Fields and Methods in a Class
 *
 * Continue using the BankAccount class from Exercise 12.
 * (Redefine the class here with the additions below.)
 *
 * Add to BankAccount:
 *   - A static public field bankName = "SafeBank"
 *   - A static private field #interestRate = 0.03
 *   - A static public method getBankName() that returns bankName.
 *   - A static public method getInterestRate() that returns
 *     #interestRate.
 *
 * 1) Log BankAccount.bankName.
 * 2) Log BankAccount.getBankName().
 * 3) Log BankAccount.getInterestRate().
 * 4) Try accessing BankAccount.#interestRate directly and write your
 *    prediction in a comment.
 */

// Answer:
class BankAccount {
  #balance = 0;
  #pin;
  accountType = "Standard";
  static bankName = "SafeBank";
  static #interestRate = 0.03;

  constructor(owner, pin) {
    this.owner = owner;
    this.#pin = pin;
    console.log(`Account created for ${owner}.`);
  }

  #isValidAmount(amount) {
    return typeof amount === "number" && amount > 0;
  }

  deposit(amount) {
    if (this.#isValidAmount(amount)) {
      this.#balance += amount;
    }
    return this;
  }

  withdraw(amount) {
    if (this.#isValidAmount(amount)) {
      this.#balance -= amount;
    }
    return this;
  }

  getBalance() {
    return this.#balance;
  }

  get latestBalance() {
    return this.#balance;
  }

  static getBankName() {
    return BankAccount.bankName;
  }

  static getInterestRate() {
    return BankAccount.#interestRate;
  }
}

console.log(BankAccount.bankName);
console.log(BankAccount.getBankName());
console.log(BankAccount.getInterestRate());

/**
 * Exercise 14 – Method Chaining
 *
 * Use the BankAccount class from Exercise 13 (with static additions).
 *
 * 1) Create: const chainAccount = new BankAccount("Hossein", 4321);
 * 2) In ONE chained line, call:
 *      deposit(1000), withdraw(200), deposit(500), withdraw(100)
 * 3) Log chainAccount.getBalance() — should be 1200.
 */

// Answer:
const chainAccount = new BankAccount("Hossein", 4321);

chainAccount.deposit(1000).withdraw(200).deposit(500).withdraw(100);
console.log(chainAccount.getBalance());

/**
 * Bonus 1 – Predict the Output (Prototype Chain)
 *
 * Look at this code. Do NOT run it yet.
 * In a comment, write your prediction for each console.log.
 *
 *   const Animal = function (name) { this.name = name; };
 *   Animal.prototype.speak = function () { console.log("..."); };
 *
 *   const cat = new Animal("Cat");
 *
 *   console.log(cat.hasOwnProperty("name"));
 *   console.log(cat.hasOwnProperty("speak"));
 *   console.log(cat.__proto__ === Animal.prototype);
 *   console.log(cat.__proto__.__proto__ === Object.prototype);
 *   console.log(cat.__proto__.__proto__.__proto__);
 *
 * After writing your predictions, run the code and check.
 */

// Answer:
{
  const Animal = function (name) {
    this.name = name;
  };
  Animal.prototype.speak = function () {
    console.log("...");
  };

  const cat = new Animal("Cat");

  console.log(cat.hasOwnProperty("name"));
  console.log(cat.hasOwnProperty("speak"));
  console.log(cat.__proto__ === Animal.prototype);
  console.log(cat.__proto__.__proto__ === Object.prototype);
  console.log(cat.__proto__.__proto__.__proto__);
}

/**
 * Bonus 2 – Find and Fix the Bug (Inheritance)
 *
 * Here is broken inheritance code:
 *
 *   const Vehicle = function (brand) { this.brand = brand; };
 *   Vehicle.prototype.describe = function () {
 *     console.log(`Brand: ${this.brand}`);
 *   };
 *
 *   const Car = function (brand, doors) {
 *     this.brand = brand;
 *     this.doors = doors;
 *   };
 *
 *   Car.prototype = Object.create(Vehicle.prototype);
 *
 *   const myCar = new Car("Toyota", 4);
 *   console.log(myCar instanceof Car);
 *   console.log(myCar instanceof Vehicle);
 *   console.log(Car.prototype.constructor === Car);
 *
 * 1) Before running it, predict in a comment what each console.log
 *    will print — pay special attention to the last one.
 * 2) Run it and check.
 * 3) Fix the bug so Car.prototype.constructor correctly points to Car.
 * 4) Log Car.prototype.constructor === Car again to confirm the fix.
 */

// Answer:
{
  const Vehicle = function (brand) {
    this.brand = brand;
  };
  Vehicle.prototype.describe = function () {
    console.log(`Brand: ${this.brand}`);
  };

  const Car = function (brand, doors) {
    this.brand = brand;
    this.doors = doors;
  };

  Car.prototype = Object.create(Vehicle.prototype);

  const myCar = new Car("Toyota", 4);
  console.log(myCar instanceof Car);
  console.log(myCar instanceof Vehicle);
  console.log(Car.prototype.constructor === Car);

  Car.prototype.constructor = Car;
  console.log(Car.prototype.constructor === Car);
}

/**
 * Bonus 3 – Build It: Library System
 *
 * Combine ES6 classes, inheritance, private fields, getters,
 * static members, and method chaining into one task.
 *
 * 1) Write a parent class called LibraryItem with:
 *      - A constructor that takes title (string) and year (number).
 *      - A getter called age that returns 2026 - year.
 *      - A method called describe that logs:
 *        "TITLE (YEAR) — AGE years old."
 *
 * 2) Write a child class called Book that extends LibraryItem with:
 *      - A private field #borrowed = false.
 *      - A constructor that takes title, year, and author.
 *        Call super() for title and year. Set this.author.
 *      - A method called borrow() that sets #borrowed to true,
 *        logs "TITLE borrowed.", and returns this.
 *      - A method called returnBook() that sets #borrowed to false,
 *        logs "TITLE returned.", and returns this.
 *      - A getter called isBorrowed that returns #borrowed.
 *      - An override of describe that calls super.describe() and
 *        then logs "Author: AUTHOR | Borrowed: TRUE/FALSE."
 *      - A static field called totalBooks = 0 that increases by 1
 *        each time a new Book is created (do this inside the constructor
 *        with Book.totalBooks++).
 *
 * 3) Create:
 *      const book1 = new Book("Clean Code", 2008, "Robert Martin");
 *      const book2 = new Book("The Pragmatic Programmer", 1999, "Hunt & Thomas");
 * 4) Call book1.describe().
 * 5) In ONE chained line: borrow book1, then return it.
 * 6) Log book1.isBorrowed — should be false after returning.
 * 7) Log Book.totalBooks — should be 2.
 */

// Answer:
class LibraryItem {
  constructor(title, year) {
    this.title = title;
    this.year = year;
  }

  get age() {
    return 2026 - this.year;
  }

  describe() {
    console.log(`${this.title} (${this.year}) — ${this.age} years old.`);
  }
}

class Book extends LibraryItem {
  #borrowed = false;
  static totalBooks = 0;

  constructor(title, year, author) {
    super(title, year);
    this.author = author;
    Book.totalBooks++;
  }

  borrow() {
    this.#borrowed = true;
    console.log(`${this.title} borrowed.`);
    return this;
  }

  returnBook() {
    this.#borrowed = false;
    console.log(`${this.title} returned.`);
    return this;
  }

  get isBorrowed() {
    return this.#borrowed;
  }

  describe() {
    super.describe();
    console.log(`Author: ${this.author} | Borrowed: ${this.#borrowed}.`);
  }
}

const book1 = new Book("Clean Code", 2008, "Robert Martin");
const book2 = new Book("The Pragmatic Programmer", 1999, "Hunt & Thomas");

book1.describe();
book1.borrow().returnBook();
console.log(book1.isBorrowed);
console.log(Book.totalBooks);
