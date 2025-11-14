const btn = document.getElementById("sendBtn");
const out = document.getElementById("result");

btn.addEventListener("click", () => {
  const data = {
    name: "CE Student",
    countries: ["USA", "Canada", "Japan"]
  };

  fetch("/api/countries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(info => {
      out.textContent = info.message;
    });
});