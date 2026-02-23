let input1 = document.querySelector(".questionOne");
let input2 = document.querySelector(".questionTwo");
let button = document.querySelector("button");
let result = document.querySelector("h1");
let para = document.querySelector(".bio");
let question1 = document.querySelector(".question1");
let question2 = document.querySelector(".question2");
let img = document.querySelector("img");
button.onclick = function () {
  console.log("checker");
  let answer1 = input1.value;
  console.log(answer1);
  let answer2 = input2.value;
  console.log(answer2);
  if (answer1 === "Goofy" && answer2 === "Loud") {
    console.log("laid out");
    button.style.display = "none";
    input1.style.display = "none";
    input2.style.display = "none";
    question1.style.display = "none";
    question2.style.display = "none";
    img.src =
      "death pose.png";
    result.innerHTML = "Death Pose Peter";
    para.innerHTML =
      "You spent too much time being loud that it used up all your enegry. Also your goofiness put you in this strange position.";
  } else if (answer1 === "Goofy" && answer2 === "Unpredictable") {
    console.log("couch guy");
    button.style.display = "none";
    input1.style.display = "none";
    input2.style.display = "none";
    question1.style.display = "none";
    question2.style.display = "none";
    img.src =
      "couch.png";
    result.innerHTML = "Couch Peter";
    para.innerHTML =
      "Being silly tired you out and all you want to do is rest. Your fickle mindset doesn't know how long it'll stay like this. ";
  } else if (answer1 === "Clueless" && answer2 === "Loud") {
    console.log("defensive dude");
    button.style.display = "none";
    input1.style.display = "none";
    input2.style.display = "none";
    question1.style.display = "none";
    question2.style.display = "none";
    img.src =
      "fight.png";
    result.innerHTML = "Defensive Peter";
    para.innerHTML =
      "Due to you being a bit confusing and way too talkative, you find yourself in a lot of problematic situations. Mostly between friends, but they get resolved quickly.";
  } else if (answer1 === "Clueless" && answer2 === "Unpredictable") {
    console.log("eater");
    button.style.display = "none";
    input1.style.display = "none";
    input2.style.display = "none";
    question1.style.display = "none";
    question2.style.display = "none";
    img.src =
      "foodie.png";
    result.innerHTML = "Hungry Peter";
    para.innerHTML =
      "Because you're so oblivious you go off and do random things by yourself. Eventually someone reaches out to check on you, make sure you ain't do anything dumb.";
  }
};