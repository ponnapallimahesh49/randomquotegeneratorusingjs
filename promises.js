const Buttonclass = document.getElementById('button-class');
const finalResult = document.getElementById('result');
const likeQuote = document.getElementById('like-quote');
const copyQuote = document.getElementById('copy-text');
const likedList = document.getElementById('liked-list');
const clearButton = document.getElementById('clear-btn');


let currentQuote = "";
let likedQuotes = [];


const savedQuotes = JSON.parse(localStorage.getItem("likedQuotes"));
if (savedQuotes) {
  likedQuotes = savedQuotes;
  renderLikedQuotes();
}

// Fetching 
Buttonclass.addEventListener("click", async () => {
  try {
    const quote = await fetch("https://api.adviceslip.com/advice");
    const jsonData = await quote.json();

    currentQuote = jsonData.slip.advice;
    finalResult.textContent = currentQuote;
  } catch (err) {
    finalResult.textContent = "Oops! Failed to fetch Advice";
    console.error(err);
  }
});

// Like 
likeQuote.addEventListener("click", () => {
  if (currentQuote && !likedQuotes.includes(currentQuote)) {
    likedQuotes.push(currentQuote);
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes)); // 🔐 Save
    renderLikedQuotes();
  }
});

// Copy 
copyQuote.addEventListener("click", () => {
  navigator.clipboard.writeText(currentQuote)
    .then(() => alert("Copied!"))
    .catch(() => alert("Failed to copy!"));
});

// Render liked quotes
function renderLikedQuotes() {
  likedList.innerHTML = ""; // Clear previous
  likedQuotes.forEach((quote, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${quote}`;
    li.className = "text-gray-700 mb-2";
    likedList.appendChild(li);
  });
}

clearButton.addEventListener('click',()=>{
   
   localStorage.clear();
})
// Auto-generate first quote
Buttonclass.click();
