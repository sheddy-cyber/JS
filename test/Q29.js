const array = ["Shedrach", "Angela", "David", "Sam", "Bola"];

function printNamesLongerThanFive(arr) {
  arr.forEach((name) => {
    if (name.length > 5) {
      console.log(name);
    }
  });
}

printNamesLongerThanFive(array);
