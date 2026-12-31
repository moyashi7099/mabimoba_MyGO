const form = document.querySelector("#style-check");
const result = document.querySelector("#result");

const recommendations = {
  testA: "Aタイプ。",
  testB: "Bタイプ。",
  testC: "Cタイプ。",
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const activity = new FormData(form).get("activity");
  result.textContent = recommendations[activity];
});
