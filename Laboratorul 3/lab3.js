function calculateSum(a, b) {
  return a + b;
}
console.log(calculateSum(3, 5));
console.log(calculateSum(10, 20));

const student = {
  name: "Ion",
  age: 17,
  grade: 8,
  introduce: function () {
    console.log("Sunt " + this.name + " si am " + this.age + " ani.");
  }
};
student.introduce();
student.grade = 9;
console.log(student.grade);

const options = ["piatra", "hartia", "foarfeca"];

const gameScore = {
  player: 0,
  computer: 0,
  draws: 0,
  displayScore: function () {
    document.getElementById("scorePlayer").textContent = this.player;
    document.getElementById("scoreComputer").textContent = this.computer;
    document.getElementById("scoreDraws").textContent = this.draws;
  }
};

function playRound(userChoice) {
  const computerChoice = options[Math.floor(Math.random() * 3)];
  document.getElementById("userChoice").textContent = userChoice;
  document.getElementById("computerChoice").textContent = computerChoice;

  let result = "Egalitate!";
  if (userChoice === computerChoice) {
    gameScore.draws++;
  } else if (
    (userChoice === "piatra" && computerChoice === "foarfeca") ||
    (userChoice === "foarfeca" && computerChoice === "hartia") ||
    (userChoice === "hartia" && computerChoice === "piatra")
  ) {
    result = "Ai castigat!";
    gameScore.player++;
  } else {
    result = "Calculatorul a castigat!";
    gameScore.computer++;
  }

  document.getElementById("result").textContent = result;
  gameScore.displayScore();
}

function resetGame() {
  gameScore.player = 0;
  gameScore.computer = 0;
  gameScore.draws = 0;
  gameScore.displayScore();
  document.getElementById("userChoice").textContent = "-";
  document.getElementById("computerChoice").textContent = "-";
  document.getElementById("result").textContent = "-";
}