//Student Grade Calculator
//->Variable->Data types->LOops->functions->scope->operators and conditionals

function tocheckscores(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

function tochcekstatus(score) {
  return score >= 60 ? "Pass" : "Fail";
}

//chcke the average of marks
function tofindAverage(scores) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}

//chcek the highest score
function highestScore(scores) {
  let highest = scores[0];
  for (let score of scores) {
    if (highest < score) {
      highest = score;
    }
  }
  return highest;
}

const studentName = "Muskan";
const testScores = [85, 92, 78, 90, 89];

console.log("===", " ", "Report for Muskan", " ", "===");
for (let i = 0; i < testScores.length; i++) {
  let score = testScores[i];
  let grade = tocheckscores(score);
  let status = tochcekstatus(score);
  console.log(
    "Test",
    i + 1,
    ":",
    score,
    "->",
    "Grade",
    ":",
    grade,
    "(" + status + ")",
  );
}
let average = tofindAverage(testScores);
let highest = highestScore(testScores);

console.log("Average Score :", average);
console.log("Highest Score :", highest);
