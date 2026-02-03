function calculateResult() {
  let name = document.getElementById("name").value.trim();
  let marks = [
    Number(document.getElementById("sub1").value),
    Number(document.getElementById("sub2").value),
    Number(document.getElementById("sub3").value),
    Number(document.getElementById("sub4").value),
    Number(document.getElementById("sub5").value)
  ];

  let resultBox = document.getElementById("result-box");
  let greet = document.getElementById("greet");
  let total = document.getElementById("total");
  let percent = document.getElementById("percent");
  let grade = document.getElementById("grade");

  // Validation
  if (!name || marks.some(m => isNaN(m) || m < 0 || m > 100)) {
    alert("⚠️ Please enter valid name and marks between 0–100!");
    return;
  }

  // Calculate total and percentage
  let totalMarks = marks.reduce((a, b) => a + b, 0);
  let percentage = (totalMarks / 500) * 100;
  let gradeText = "";
  let message = "";
  let boxClass = "";

  if (percentage >= 90) {
    gradeText = "A 🎉";
    message = "Excellent! Keep it up!";
    boxClass = "grade-a";
  } else if (percentage >= 75) {
    gradeText = "B 👍";
    message = "Good job!";
    boxClass = "grade-b";
  } else if (percentage >= 50) {
    gradeText = "C 🙂";
    message = "You passed, try to improve!";
    boxClass = "grade-c";
  } else {
    gradeText = "Fail ❌";
    message = "Better luck next time!";
    boxClass = "grade-f";
  }

  // Show result
  greet.innerHTML = `Hey ${name}! ${message}`;
  total.innerHTML = `📊 Total Marks: ${totalMarks}/500`;
  percent.innerHTML = `📈 Percentage: ${percentage.toFixed(2)}%`;
  grade.innerHTML = `🏅 Grade: ${gradeText}`;

  resultBox.style.display = "block";
  resultBox.className = boxClass;
}
