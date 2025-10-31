// const chatWindow = document.getElementById("chat-window");
// const chatForm = document.getElementById("chat-form");
// const userInput = document.getElementById("user-input");
// const USER_ID = "user123";

// // ========== PARTICLE BACKGROUND ==========
// const canvas = document.getElementById("bg-canvas");
// const ctx = canvas.getContext("2d");
// let particlesArray;

// canvas.width = window.innerWidth;
// canvas.height = window.innerHeight;

// class Particle {
//   constructor() {
//     this.x = Math.random() * canvas.width;
//     this.y = Math.random() * canvas.height;
//     this.size = Math.random() * 5 + 1;
//     this.speedX = Math.random() * 1 - 0.5;
//     this.speedY = Math.random() * 1 - 0.5;
//     this.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
//   }
//   update() {
//     this.x += this.speedX;
//     this.y += this.speedY;
//     if(this.x < 0 || this.x > canvas.width) this.speedX *= -1;
//     if(this.y < 0 || this.y > canvas.height) this.speedY *= -1;
//   }
//   draw() {
//     ctx.fillStyle = this.color;
//     ctx.beginPath();
//     ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//     ctx.fill();
//   }
// }

// function initParticles() {
//   particlesArray = [];
//   for(let i=0; i<100; i++) particlesArray.push(new Particle());
// }

// function animateParticles() {
//   ctx.clearRect(0,0,canvas.width, canvas.height);
//   particlesArray.forEach(p => { p.update(); p.draw(); });
//   requestAnimationFrame(animateParticles);
// }

// initParticles();
// animateParticles();
// window.addEventListener("resize", () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; initParticles(); });

// // ========== CHAT FUNCTIONS ==========
// function addMessage(text, sender) {
//   const messageEl = document.createElement("div");
//   messageEl.classList.add("message", sender);

//   // Add random emojis to AI messages
//   if(sender === "ai") {
//     const emojis = ["🤖","✨","🌟","💬","🎉"];
//     text += " " + emojis[Math.floor(Math.random()*emojis.length)];
//   }

//   // Wrap emojis in span for bounce animation
//   messageEl.innerHTML = text.replace(/([\u{1F300}-\u{1F6FF}])/gu, '<span class="emoji">$1</span>');

//   chatWindow.appendChild(messageEl);
//   chatWindow.scrollTop = chatWindow.scrollHeight;
// }

// function addTyping(sender) {
//   const typingEl = document.createElement("div");
//   typingEl.classList.add("message", "typing", sender);
//   chatWindow.appendChild(typingEl);
//   chatWindow.scrollTop = chatWindow.scrollHeight;
//   return typingEl;
// }

// chatForm.addEventListener("submit", async (e) => {
//   e.preventDefault();
//   const message = userInput.value.trim();
//   if(!message) return;
//   addMessage(message, "user");
//   userInput.value = "";

//   const typingEl = addTyping("ai");

//   try {
//     const response = await fetch("http://127.0.0.1:8000/chat", {
//       method: "POST",
//       headers: {"Content-Type": "application/json"},
//       body: JSON.stringify({user_id: USER_ID, message: message})
//     });

//     const data = await response.json();
//     typingEl.remove();
//     await typeMessage(data.response, "ai");
//   } catch(err) {
//     typingEl.remove();
//     addMessage("Error: Could not reach server. ❌", "ai");
//     console.error(err);
//   }
// });

// // Typewriter effect for AI messages
// async function typeMessage(text, sender) {
//   const messageEl = document.createElement("div");
//   messageEl.classList.add("message", sender);
//   chatWindow.appendChild(messageEl);
//   chatWindow.scrollTop = chatWindow.scrollHeight;

//   // Add emojis
//   if(sender === "ai") {
//     const emojis = ["🤖","✨","🌟","💬","🎉"];
//     text += " " + emojis[Math.floor(Math.random()*emojis.length)];
//   }

//   const parts = text.split(/([\u{1F300}-\u{1F6FF}])/gu);
//   for(let i=0; i<parts.length; i++) {
//     if(parts[i].match(/[\u{1F300}-\u{1F6FF}]/u)) {
//       const span = document.createElement("span");
//       span.classList.add("emoji");
//       span.textContent = parts[i];
//       messageEl.appendChild(span);
//     } else {
//       for(let char of parts[i]) {
//         messageEl.textContent += char;
//         chatWindow.scrollTop = chatWindow.scrollHeight;
//         await new Promise(r => setTimeout(r, 20));
//       }
//     }
//   }
// }
const chatWindow = document.getElementById("chat-window");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const USER_ID = "user123";

// ========== PARTICLE BACKGROUND ==========
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let particlesArray;

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 5 + 1;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
    this.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if(this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if(this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  for(let i=0; i<100; i++) particlesArray.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0,0,canvas.width, canvas.height);
  particlesArray.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();
window.addEventListener("resize", () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; initParticles(); });

// ========== CHAT FUNCTIONS ==========
function addMessage(text, sender) {
  const messageEl = document.createElement("div");
  messageEl.classList.add("message", sender);

  // Add random emojis to AI messages
  if(sender === "ai") {
    const emojis = ["🤖","✨","🌟","💬","🎉"];
    text += " " + emojis[Math.floor(Math.random()*emojis.length)];
  }

  // Wrap emojis in span for bounce animation
  messageEl.innerHTML = text.replace(/([\u{1F300}-\u{1F6FF}])/gu, '<span class="emoji">$1</span>');

  chatWindow.appendChild(messageEl);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function addTyping(sender) {
  const typingEl = document.createElement("div");
  typingEl.classList.add("message", "typing", sender);
  chatWindow.appendChild(typingEl);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return typingEl;
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = userInput.value.trim();
  if(!message) return;
  addMessage(message, "user");
  userInput.value = "";

  const typingEl = addTyping("ai");

  try {
    const response = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({user_id: USER_ID, message: message})
    });

    const data = await response.json();
    typingEl.remove();
    await typeMessage(data.response, "ai");

    // ===== Add sentiment & entities display =====
    const infoEl = document.createElement("div");
    infoEl.classList.add("message", "ai");
    infoEl.style.background = "#d1f0ff";
    infoEl.style.fontSize = "0.85rem";
    infoEl.style.fontStyle = "italic";
    infoEl.innerHTML = `Sentiment: ${data.sentiment} (${data.sentiment_score})`;
    if (data.entities.length > 0) {
      infoEl.innerHTML += `<br>Entities: ${data.entities.join(", ")}`;
    }
    chatWindow.appendChild(infoEl);
    chatWindow.scrollTop = chatWindow.scrollHeight;

  } catch(err) {
    typingEl.remove();
    addMessage("Error: Could not reach server. ❌", "ai");
    console.error(err);
  }
});

// Typewriter effect for AI messages
async function typeMessage(text, sender) {
  const messageEl = document.createElement("div");
  messageEl.classList.add("message", sender);
  chatWindow.appendChild(messageEl);
  chatWindow.scrollTop = chatWindow.scrollHeight;

  // Add emojis
  if(sender === "ai") {
    const emojis = ["🤖","✨","🌟","💬","🎉"];
    text += " " + emojis[Math.floor(Math.random()*emojis.length)];
  }

  const parts = text.split(/([\u{1F300}-\u{1F6FF}])/gu);
  for(let i=0; i<parts.length; i++) {
    if(parts[i].match(/[\u{1F300}-\u{1F6FF}]/u)) {
      const span = document.createElement("span");
      span.classList.add("emoji");
      span.textContent = parts[i];
      messageEl.appendChild(span);
    } else {
      for(let char of parts[i]) {
        messageEl.textContent += char;
        chatWindow.scrollTop = chatWindow.scrollHeight;
        await new Promise(r => setTimeout(r, 20));
      }
    }
  }
}
