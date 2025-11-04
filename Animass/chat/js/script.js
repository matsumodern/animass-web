const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const messages = document.getElementById("messages");
const badge = document.getElementById("unread-badge");

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const msg = document.createElement("div");
  msg.className = "message my-message";
  msg.innerHTML = `
    <div class="meta">
      <span class="author">あなた</span>
      <span class="time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</span>
    </div>
    <p>${text}</p>
  `;
  messages.appendChild(msg);
  input.value = "";
  messages.scrollTop = messages.scrollHeight;
});

// 未読バッジ表示（簡易デモ）
let unread = 0;
setInterval(() => {
  if (document.hidden) {
    unread++;
    badge.textContent = unread;
    badge.classList.remove("hidden");
  } else {
    unread = 0;
    badge.classList.add("hidden");
  }
}, 3000);
