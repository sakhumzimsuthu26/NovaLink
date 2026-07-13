const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const chatArea = document.getElementById("chatArea");

sendBtn.addEventListener("click", sendMessage);

function sendMessage(){

const text = messageInput.value.trim();

if(text==="") return;

const message = document.createElement("div");

message.className="message sent";

message.textContent=text;

chatArea.appendChild(message);

messageInput.value="";

chatArea.scrollTop=chatArea.scrollHeight;

}