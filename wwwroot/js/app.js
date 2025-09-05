// ===============================
// SignalR client connection
// ===============================
const connection = new signalR.HubConnectionBuilder()
  .withUrl("/hubs/app")
  .withAutomaticReconnect()
  .build();

// ===============================
// DOM refs (all optional by page)
// ===============================
const notifArea = document.getElementById("notification-area");
const testBtn   = document.getElementById("testNotifyBtn");
const notifBadge = document.getElementById("notifBadge");

const messagesList = document.getElementById("messagesList");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const messageInput = document.getElementById("messageInput");

let notifCount = 0;

// ===============================
// Toast helper (Bootstrap 5, no jQuery)
// ===============================
function showToast(title, body, timeText) {
  if (!notifArea) return;

  const wrapper = document.createElement("div");
  wrapper.className = "toast align-items-center show";
  wrapper.setAttribute("role", "alert");
  wrapper.setAttribute("aria-live", "assertive");
  wrapper.setAttribute("aria-atomic", "true");

  wrapper.innerHTML = `
    <div class="toast-header">
      <strong class="me-auto">${title}</strong>
      <small class="text-muted">${timeText || new Date().toLocaleString()}</small>
      <button type="button" class="btn-close ms-2 mb-1" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body">${body}</div>
  `;

  notifArea.appendChild(wrapper);

  // Activate Bootstrap toast
  const toast = new bootstrap.Toast(wrapper, { delay: 5000, autohide: true });
  toast.show();

  // Update badge
  if (notifBadge) {
    notifCount += 1;
    notifBadge.style.display = "";
    notifBadge.textContent = String(notifCount);
  }

  // Remove DOM node once hidden
  wrapper.addEventListener("hidden.bs.toast", () => wrapper.remove());
}

// ===============================
// Hub event handlers
// ===============================

// Chat message
connection.on("ReceiveMessage", (user, message) => {
  if (!messagesList) return;
  const li = document.createElement("li");
  li.className = "list-group-item";
  li.textContent = `${user}: ${message}`;
  messagesList.prepend(li);
});

// Cross-page notification
connection.on("ReceiveNotification", (title, body, isoTime) => {
  const ts = isoTime ? new Date(isoTime).toLocaleString() : undefined;
  showToast(title, body, ts);
});

// ===============================
// Send chat
// ===============================
if (sendBtn) {
  sendBtn.addEventListener("click", async () => {
    const user = (userInput?.value || "Anonymous").trim();
    const msg  = (messageInput?.value || "").trim();
    if (!msg) return;
    try {
      await connection.invoke("SendMessage", user, msg);
      messageInput.value = "";
    } catch (err) {
      console.error(err);
      showToast("Error", "Failed to send message.");
    }
  });
}

// ===============================
// Test button (client-side demo)
// ===============================
function enableTestButton() {
  if (!testBtn) return;
  testBtn.disabled = false;
  testBtn.addEventListener("click", async () => {
    try {
      // Call the hub method so ALL connected pages see it
      await connection.invoke("BroadcastNotification", "Test Notification", "This is a test from the navbar button.");
    } catch (err) {
      console.error(err);
      showToast("Error", "Failed to send test notification.");
    }
  });
}

// ===============================
// Start connection
// ===============================
(async () => {
  try {
    await connection.start();
    console.log("SignalR connected");
    enableTestButton();
  } catch (err) {
    console.error("SignalR connection failed:", err);
    // Try again after a short delay
    setTimeout(() => connection.start().then(enableTestButton).catch(console.error), 2000);
  }
})();
