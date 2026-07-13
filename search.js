const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    const filter = searchInput.value.toLowerCase();

    const users = document.querySelectorAll(".user");

    users.forEach(function(user){

        const name = user.textContent.toLowerCase();

        if(name.includes(filter)){
            user.style.display = "block";
        }else{
            user.style.display = "none";
        }

    });

});