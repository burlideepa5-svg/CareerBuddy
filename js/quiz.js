document.addEventListener("DOMContentLoaded", () => {
  const quizForm = document.getElementById("quizForm");

  quizForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent page reload

    const answers = new FormData(quizForm);
    const selections = Array.from(answers.values());

    const scores = {
      Tech: 0,
      Arts: 0,
      Commerce: 0
    };

    selections.forEach((answer) => {
      if (scores.hasOwnProperty(answer)) {
        scores[answer]++;
      }
    });

    let selectedField = null;
    let maxScore = -1;

    for (const field in scores) {
      if (scores[field] > maxScore) {
        selectedField = field;
        maxScore = scores[field];
      }
    }

    if (selectedField) {
      localStorage.setItem("selectedField", selectedField);
      window.location.href = "result.html";
    } else {
      alert("Please answer all questions.");
    }
  });
});
