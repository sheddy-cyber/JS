const student = {
  name: "Shedrach",
  grade: "Excellent",
  courses: ["Maths", "English", "Physics", "Chemistry", "Music"],
  getSummary() {
    return this.name + " is offering " + this.courses.length + " courses";
  },
};

console.log(student.getSummary());
