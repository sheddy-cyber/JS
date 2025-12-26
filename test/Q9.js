function whichIsLarger(a, b) {
  if (a > b) {
    console.log(a + " is larger");
  } else if (b > a) {
    console.log(b + " is larger");
  } else {
    console.log("Both are equal");
  }
}

whichIsLarger(5, 10);
whichIsLarger(20, 15);
whichIsLarger(7, 7);