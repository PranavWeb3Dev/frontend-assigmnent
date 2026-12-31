const addQuote = document.querySelector(".quote-heading");

async function fetchQuote() {
  const response = await fetch("./src/data/quote.json");
  const data = await response.json();
  return data;
}

function showQuote(data) {
  let count = Number(localStorage.getItem("quoteCount")) || 0;

  addQuote.textContent = data[count].quote;
  addQuote.style.opacity = "1";
  console.log(data[count].quote);

  count++;

  if (count >= data.length) {
    count = 0;
  }

  localStorage.setItem("quoteCount", count);
}

document.addEventListener("DOMContentLoaded", async () => {
  const data = await fetchQuote();
  showQuote(data);
});
