let i = 1;
while (i <= 3) {
  console.log("I love JavaScript!"); 
  i++;
}

let num = 1;
while (num <= 50) {
  console.log(num); num++;
}

let t = 1;
while (t <= 12) {
  console.log(`${t} x 12 = ${t * 12}`);
  t++;
}

let e = 2;
while (e <= 50) {
  console.log(e);
  e += 2;
}

let p = 2;
let evens = "";

while (p <= 50) {
  evens += p;
  if (p < 50) evens += ", ";
  p += 2;
}

console.log(`Even numbers include: ${evens}`);


for (let a = 1; a <= 12; a++) {
  console.log("5 x " + a + " = " + (5 * a));
}

const add = (x, y) => x * y;

let result = add(3, 4);
console.log(result);

function square(num) {
     console.log(num * num);
}

square(10);

let cars = [ "Benz", "Ford", "Lexus", "Toyota" ];

cars[1] = "Chevrolet";
console.log(cars);

cars.push("Honda");
console.log(cars);

for (let c = 0; c < cars.length; c++) {
    console.log(cars[c]);
}

// Area of Cirlce = pi * r**2
let pi = Math.PI;
let r = 25;
let Area = pi * r**2;
console.log(Area);

const today = new Date();
console.log(today);

// let name = prompt("Enter your name:");
// alert("Hello, " + name + "!");

let birthday = new Date(1880, 1, 1, 9, 30, 15);
console.log(birthday);

console.log(`Year: ${birthday.getFullYear()}`);
console.log(`Month: ${birthday.getMonth() + 1}`);
console.log(`Date: ${birthday.getDate()}`);
console.log(`Hours: ${birthday.getHours()}`);
console.log(`Minutes: ${birthday.getMinutes()}`);
console.log(`Seconds: ${birthday.getSeconds()}`);
console.log(`Day: ${today.toDateString()}`);
console.log(`Time: ${today.toTimeString()}`);

function tempCheck(temperature) {
    if (temperature > 30) {
        console.log("It's a hot day 🥵🥵");
    } else if (temperature >= 20 && temperature <= 30) {
        console.log("It's a nice day 😊😊");
    } else {
        console.log("It's a cold day 🥶🥶");
    }
  }

tempCheck(15);

function ageCheck(age) {
  if (age <= 12) {
    console.log("This is a child");
  } else if (age <= 19) {
    console.log("This is a teenager");
  } else if (age <= 64) {
    console.log("This is an adult");
  } else console.log("This is a senior citizen");
}

ageCheck(60)

let phone = {
  brand: "Apple",
  model: "iPhone 13",
  color: "Black",
  price: "$10,000"
};

console.log(`The Price of ${phone.brand} ${phone.model} is ${phone.price}`);

let handset = new Object();
handset.brand = "Samsung";
handset.model = "Galaxy S21";
handset.color = "White";
handset.price = "$8,000";
handset.aboutPhone = function() {
  let brand = this.brand;
  let model = this.model;
  let price = this.price;
  return `The Price of ${brand} ${model} is ${price}`;
}

console.log(handset.aboutPhone());

let books = [
  { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, genre: function() { return "Fiction"; } },
  { title: "1984", author: "George Orwell", year: 1949, genre: function() { return "Dystopian"; } },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, genre: function() { return "Classic"; } }
];

books.forEach(book => console.log(`${book.title} was written by ${book.author} in ${book.year}`));

books.forEach(book => console.log(`${book.title}: ${book.genre()}`));

let students = [
  { name: "Ada", score: 75 },
  { name: "Bola", score: 45 },
  { name: "Chika", score: 82 },
  { name: "David", score: 58 }
];

students.forEach(student => console.log(`${student.name} scored ${student.score}`));

let studentsPassed = students.filter(student => student.score >= 60);
console.log(studentsPassed);

studentsPassed.forEach(student => console.log(`${student.name} passed the exam.`));

students.forEach(student => {
  if (student.score >= 60) {
    console.log(`${student.name} has passed the exam.`);
  } else {
    console.log(`${student.name} has failed the exam.`);
  }
});

function gradeStudent(name, score) {
  if (score >= 70) {
    return `${name} passed with flying colours.`;
  } else if (score >= 50) {
    return `${name} passed`;
  } else return `${name} failed`;
}

console.log(gradeStudent("Shedrach", 40));

let j = 1;
do {
  console.log(`Learning JS`);
  j++;
}
while (j <= 0);