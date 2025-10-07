// Basic chatbot simulation
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const messages = document.getElementById("messages");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    userInput.value = "";

    setTimeout(() => {
        const reply = getBotReply(text);
        addMessage(reply, "bot");
    }, 600);
}

function addMessage(message, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender);
    msgDiv.textContent = message;
    messages.appendChild(msgDiv);
    messages.scrollTop = messages.scrollHeight;
}

function getBotReply(input) {
    input = input.toLowerCase();

    if (input.includes("budget")) return "You should try the 50/30/20 budgeting rule for better savings.";
    if (input.includes("spending")) return "I can help you track your expenses across categories like food, travel, and bills.";
    if (input.includes("save") || input.includes("saving")) return "Try setting monthly saving goals based on your income and expenses.";
    if (input.includes("predict")) return "I use AI to analyze your spending patterns and predict future expenses.";
    return "I'm your finance assistant bot 🤖 — ask me about budgeting, expenses, or saving goals!";
}
