// for(let i = 1; i <= 3; i++) {
//     setTimeout(() => console.log(i), 1000);
// }
/*result: 
1
2
3
*/

// for (var i = 1; i <= 3; i++) {
//     setTimeout(() => console.log(i), 1000);
// }
/*result: 
4
4
4
*/

function makeCounter() {
  let count = 0; // private variable

  return function () {
    count++;
    return count;
  };
}

const counter1 = makeCounter();
console.log(counter1()); // 1
console.log(counter1()); // 2

function greetMaker(name) {
  return () => {
    console.log(`Hello, ${name}!`);
  };
}

// const greet = greetMaker("Shedrach");
// greet();

function createAccount() {
  let balance = 1000; // private

  return {
    deposit(amount) {
      balance += amount;
    },
    withdraw(amount) {
      balance -= amount;
    },

    get accountBalance() {
      return balance;
    },

    set accountBalance(value) {
      if (value < 0) {
        console.log("Balance cannot be negative!");
      } else {
        balance = value;
      }
    },
  };
}

const account = createAccount();
console.log(account.accountBalance);

account.accountBalance = 2000;
console.log(account.accountBalance);

account.accountBalance = -500;
console.log(account.accountBalance);

function counter(start = 0) {
  let value = start;

  return {
    increment() {
      value += 1;
    },

    decrement() {
      value -= 1;
    },

    get value() {
      return value;
    },
  };
}

const count = counter(20);

count.increment();
console.log(count.value);

count.increment();
console.log(count.value);

count.decrement();
console.log(count.value);

function createSecret(secretMessage) {
  return {
    reveal() {
      console.log(secretMessage);
    },

    change(newMessage) {
      secretMessage = newMessage;
    },
  };
}

const secret = createSecret("I love JavaScript!");

secret.reveal();
secret.change("Closures are awesome!");
secret.reveal();
console.log(secret.secretMessage);

const student = {
  name: "Shedrach",
  score: 50,
  greet() {
    console.log(`Hi, I’m ${this.name} and I scored ${this.score}`);
  },
};

const sayHi = student.greet.bind(student);
sayHi();

function addGrades(a, b, c) {
  return a + b + c;
}

const scores = [20, 30, 50];

console.log(addGrades.apply(null, scores));

function introduce(name, age) {
  console.log(
    `Hello, my name is ${this.name}, and I am ${this.age} years old.`
  );
}

const person1 = { name: "Shedrach", age: 25 };
const person2 = { name: "Ada", age: 22 };

// a. Use call() to introduce person1
// b. Use apply() to introduce person2
// c. Use bind() to create a new function called introduceAda that always introduces Ada.

introduce.call(person1);
introduce.apply(person2);
introduceAda = introduce.bind(person2);
introduceAda();

console.table([
  { name: "John", age: 30 },
  { name: "Jane", age: 25 },
]);

// function a() {
//   b();
// }
// function b() {
//   c();
// }
// function c() {
//   console.trace("Where am I?");
// }

// a();

const arr = [8, 9];
[a, b, c] = arr;
console.log(a, b, c);

var myObject = {
  foo: function () {
    console.log("foo");
  },
};

myObject.foo();

const user = { fname: "John", age: 22 };

// Object.preventExtensions(user);

user.fname = "Doe";

console.log(user);

var x = 10;
console.log(user.x);

const object = {
  a: 1,
  b: 2,
  c: 3,
};

function getAllEnumerableProperties(obj) {
  const result = [];

  while (obj !== null) {
    result.push(...Object.keys(obj));
    obj = Object.getPrototypeOf(obj);
  }

  return result;
}

console.log(getAllEnumerableProperties(object));

// Inheritance using Classes
// class Person {
//   constructor(name) {
//     this.name = name;
//   }

//   greet() {
//     console.log(`Hello, I'm ${this.name}`);
//   }
// }

// class Student extends Person {
//   constructor(name, level) {
//     super(name); // call Person constructor
//     this.level = level;
//   }

//   greet() {
//     console.log(`Hi, I'm ${this.name} and I'm a ${this.level} student.`);
//   }
// }

// const s = new Student("John", "200 level");
// s.greet();

// Inheritance using Prototypes
// function Person(name) {
//   this.name = name;
// }

// Person.prototype.greet = function () {
//   console.log(`Hello, I'm ${this.name}`);
// };

// function Student(name, level) {
//   Person.call(this, name); // same as super
//   this.level = level;
// }

// Student.prototype = Object.create(Person.prototype);
// Student.prototype.constructor = Student;

// Student.prototype.greet = function () {
//   console.log(`Hi, I'm ${this.name} and I'm a ${this.level} student.`);
// };

// const s = new Student("John", "200 level");
// s.greet();

// Inheritance using Object.create
// const Person = {
//   init(name) {
//     this.name = name;
//     return this;
//   },
//   greet() {
//     console.log(`Hello, I'm ${this.name}`);
//   },
// };

// const Student = Object.create(Person);

// Student.init = function (name, level) {
//   Person.init.call(this, name);
//   this.level = level;
//   return this;
// };

// Student.greet = function () {
//   console.log(`Hi, I'm ${this.name} and I'm a ${this.level} student.`);
// };

// const s = Object.create(Student).init("John", "200 level");
// s.greet();

// //promise chain calculator
// function delay(value) {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(value), 1000);
//   });
// }

// delay(5)
//   .then((num) => delay(num * 2))
//   .then((cat) => delay(cat + 10))
//   .then((dog) => delay(dog - 3))
//   .then((result) => console.log("Final result:", result));

// //parallel data fetcher
// async function loadAll() {
//   const [users, posts, comments] = await Promise.all([
//     fetch("https://jsonplaceholder.typicode.com/users").then((r) => r.json()),
//     fetch("https://jsonplaceholder.typicode.com/posts").then((r) => r.json()),
//     fetch("https://jsonplaceholder.typicode.com/comments").then((r) =>
//       r.json()
//     ),
//   ]);

//   console.log("Users:", users.length);
//   console.log("Posts:", posts.length);
//   console.log("Comments:", comments.length);
// }

// loadAll();

function timeout(ms) {
  return new Promise((_, reject) =>
    setTimeout(() => reject("Request timed out"), ms)
  );
}

Promise.race([
  fetch("https://jsonplaceholder.typicode.com/posts"),
  timeout(1000),
])
  .then((res) => res.json())
  .then((data) => console.log("Fetched", data.length))
  .catch((err) => console.error(err));

//generator function
  function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++;
  }
}

const ids = idGenerator();

ids.next().value; // 1
ids.next().value; // 2
ids.next().value; // 3
