function wrapInArray<T>(value: T): T[] {
  return [value];
}

// Example usage:
const numberArray = wrapInArray(5);

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
// Example usage:
const person = { name: "Alice", age: 30 };
const personName = getProperty(person, "name"); // Type of 'personName' is string

console.log(numberArray); // Output: [5]
console.log(personName); // Output: "Alice"

type IsString<T> = T extends string ? true : false;

type A = IsString<string>;  // true
type B = IsString<number>;  // false

let a: A = true;
let b: B = false;

console.log(typeof a); // Output: boolean
console.log(b); // Output: false

function getUser() {
  return { id: 1, name: "Chris" };
}

type User = ReturnType<typeof getUser>;

const user: User = getUser();

console.log(typeof user); // Output: object