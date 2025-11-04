// コメント投稿
document.getElementById("comment-btn").addEventListener("click", () => {
  const input = document.getElementById("comment-input");
  const text = input.value.trim();
  if (!text) return;

  const comment = document.createElement("div");
  comment.classList.add("comment");
  comment.textContent = text;

  document.getElementById("comment-list").appendChild(comment);
  input.value = "";
});

// チャット送信
document.getElementById("send-btn").addEventListener("click", () => {
  const input = document.getElementById("message");
  const text = input.value.trim();
  if (!text) return;

  const msg = document.createElement("div");
  msg.classList.add("message", "user");
  msg.textContent = text;

  const chatBox = document.getElementById("chat-box");
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;

  input.value = "";
});
