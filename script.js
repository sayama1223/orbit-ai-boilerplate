
/**
 * Orbit AI - AI Agent Boilerplate
 * JavaScript functionality
 */

const API_ENDPOINT = "";

const form = document.querySelector("#chatForm");
const input = document.querySelector("#promptInput");
const messages = document.querySelector("#messages");
const welcome = document.querySelector("#welcome");

const newChatBtn = document.querySelector("#newChatBtn");
const clearBtn = document.querySelector("#clearBtn");
const menuBtn = document.querySelector("#menuBtn");
const sidebar = document.querySelector("#sidebar");

// Add messages to chat
function addMessage(role, content, extraClass = "") {
    welcome.hidden = true;

    const row = document.createElement("div");
    row.className = `message ${role} ${extraClass}`;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = role === "user" ? "U" : "✦";

    const body = document.createElement("div");
    body.className = "message-body";
    body.textContent = content;

    row.append(avatar, body);
    messages.append(row);

    row.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

    return row;
}

// Demo AI responses
function demoReply(prompt) {
    const p = prompt.toLowerCase();

    if (p.includes("agent")) {
        return "An AI agent is a software system that understands goals, plans steps, and uses tools to complete tasks. This is currently a demo assistant.";
    }

    if (p.includes("website") || p.includes("web app")) {
        return "Let's build your website step by step:\n1. Plan the project\n2. Design the interface\n3. Write HTML and CSS\n4. Add JavaScript\n5. Test and deploy.";
    }

    if (p.includes("learn") || p.includes("roadmap")) {
        return "JavaScript Learning Roadmap:\n1. Variables\n2. Data Types\n3. Functions\n4. Arrays\n5. Objects\n6. DOM\n7. Events\n8. Async JavaScript\n9. Projects.";
    }

    return `Thanks for your message: "${prompt}"\n\nI am Orbit AI demo assistant. Connect a real AI backend to enable model-powered responses.`;
}

// Get AI response
async function getAssistantReply(prompt) {

    if (!API_ENDPOINT) {
        return demoReply(prompt);
    }

    const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: prompt
        })
    });

    if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
    }

    const data = await response.json();

    if (typeof data.reply !== "string") {
        throw new Error("Invalid server response");
    }

    return data.reply;
}

// Send chat message
async function sendMessage(rawText) {

    const prompt = rawText.trim();

    if (!prompt) return;

    addMessage("user", prompt);

    input.value = "";
    input.style.height = "auto";

    const pending = addMessage(
        "assistant",
        "Thinking...",
        "typing"
    );

    try {
        const reply = await getAssistantReply(prompt);

        pending.querySelector(".message-body").textContent = reply;
        pending.classList.remove("typing");

    } catch (error) {

        pending.querySelector(".message-body").textContent =
            "AI service error: " + error.message;

        pending.classList.remove("typing");
    }
}

// Form submit
form.addEventListener("submit", event => {

    event.preventDefault();

    sendMessage(input.value);

});

// Enter to send
input.addEventListener("keydown", event => {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();

        form.requestSubmit();
    }

});

// Auto resize input
input.addEventListener("input", () => {

    input.style.height = "auto";

    input.style.height =
        Math.min(input.scrollHeight, 150) + "px";

});

// Suggestion buttons
document.querySelectorAll(".suggestion").forEach(button => {

    button.addEventListener("click", () => {

        sendMessage(button.dataset.prompt);

    });

});

// Reset conversation
function resetChat() {

    messages.replaceChildren();

    welcome.hidden = false;

    input.value = "";

    input.focus();
}

newChatBtn.addEventListener("click", resetChat);

clearBtn.addEventListener("click", resetChat);

// Mobile menu
menuBtn.addEventListener("click", () => {

    sidebar.classList.toggle("open");

});

// Close mobile sidebar
document.addEventListener("click", event => {

    if (
        window.innerWidth <= 700 &&
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {

        sidebar.classList.remove("open");

    }

});
