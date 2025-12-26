// reginaDrama.js — A JavaScript parody of love, age, and wallet size 💰💔

// Scene 1: The characters
let ned = {
  name: "Ned Nwoko",
  age: 59,
  wivesCount: 6,
  walletBalance: "💸💸💸💸💸",
  say: function (line) {
    console.log(`Ned: "${line}"`);
  }
};

let regina = {
  name: "Regina Daniels",
  age: [17, 18, 19, 20, 21],
  dreams: ["acting", "modeling", "soft life"],
  married: false,
  say: function (line) {
    console.log(`Regina: "${line}"`);
  }
};

// Scene 2: The Proposal 
console.log("Scene 2: The Proposal");

ned.say("My dear Regina, age is just a number, but my account balance has too many digits to count.");
regina.say("Sir, are you sure this is love or just compound interest?");
ned.say("Both. My heart and my assets are diversified.");
regina.say("Hmm... 59 minus 18 equals... Wait, thats older than my mum!");
ned.say("But can your mum buy you a mansion in Abuja?");
regina.say("Touché. 💅");

// Decision time
if (ned.walletBalance.length > 3) {
  regina.say("I do... for love... and other benefits.");
  regina.married = true;
} else {
  regina.say("Sorry, you're too old for me.");
}

// Scene 3: Social Media Reactions
console.log("Scene 3: Social Media Reacts");

let socialMedia = [
  "User1: 'She's too young, wtf! 😱'",
  "User2: 'Leave them alone, it's true love!'",
  "User3: 'Me calculating 59 - 18 like 😤'",
  "User4: 'I'm here to drink poor men's tears'",
  "User5: 'Where can I find my own billionaire variable?'",
  "User6: 'If loving money is a sin, then we are all going to hell together.'"
];

socialMedia.forEach(post => console.log(post));

// Scene 4: Marriage Life Update
console.log("Scene 4: Married Life");

if (regina.married) {
  console.log(`${regina.name} and ${ned.name} are now happily debugging life together.`);
  console.log("Regina uploads new photo: 'Forever young, forever funded.'");
  console.log("Ned comments: 'My investment is yielding good returns.'");
  console.log("Regina responds to social media attacks: 'y'all jealous asses wish you were in my position' ")
} else {
  console.log("Regina remains single and focuses on her career.");
}

// Scene 5: Many years later...
