function voteCheck(age) {
  if (age < 18) {
    console.log("Not eligible to vote");
  } else if (age >= 18) {
    console.log("Eligible to vote");
  }
}

voteCheck(16);
voteCheck(20);
