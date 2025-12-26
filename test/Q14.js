const student = {
  name: "Shedrach",
  age: 35,
  introduce() {
    return `${this.name} is ${this.age} years old.`;
  },
};

console.log(student.introduce());