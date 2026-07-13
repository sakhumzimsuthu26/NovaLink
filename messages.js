const chats = document.querySelectorAll(".chat");

chats.forEach(chat => {

    chat.addEventListener("click", function(){

        window.location.href = "chat.html";

    });

});