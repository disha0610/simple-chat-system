function sendMessage() {
  const input = document.getElementById("messageInput");
  const chatBox = document.getElementById("chatBox");

  const messageText = input.value.trim();

  if (messageText === "") return;

  const message = document.createElement("div");
  message.classList.add("message");
  message.textContent = messageText;

  chatBox.appendChild(message);

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}