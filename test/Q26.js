function checkAge(age) {
  if (age < 18) {
    throw new Error("Access denied: You must be at least 18 years old.");
  } else {
    console.log("Access granted!");
  }
}

try {
  checkAge(15);
} catch (err) {
  console.log("Error caught:", err.message);
}
