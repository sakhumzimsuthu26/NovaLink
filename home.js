const postBtn = document.getElementById("postBtn");
const textarea = document.querySelector("textarea");
const feed = document.getElementById("feed");
const imageInput = document.getElementById("imageInput");

postBtn.addEventListener("click", createPost);

function createPost() {

    const text = textarea.value.trim();
    const file = imageInput.files[0];

    if (text === "" && !file) {
        alert("Write something or choose an image.");
        return;
    }

    const post = document.createElement("div");
    post.className = "post";

    let imageHTML = "";

    if (file) {
        const imageURL = URL.createObjectURL(file);
        imageHTML = `<img src="${imageURL}" class="post-image">`;
    }

    post.innerHTML = `
        <h3>You</h3>

        <p>${text}</p>

        ${imageHTML}

        <div class="actions">
            <button class="like">❤️ Like <span>0</span></button>
            <button class="comment">💬 Comment</button>
            <button class="share">📤 Share</button>
        </div>

        <div class="comments"></div>
    `;

    const likeBtn = post.querySelector(".like");
    const likeCount = likeBtn.querySelector("span");
    const commentBtn = post.querySelector(".comment");
    const commentsBox = post.querySelector(".comments");

    let likes = 0;

    likeBtn.onclick = function () {
        likes++;
        likeCount.textContent = likes;
    };

    commentBtn.onclick = function () {
        const comment = prompt("Write your comment:");

        if (comment && comment.trim() !== "") {
            const p = document.createElement("p");
            p.textContent = "💬 " + comment;
            commentsBox.appendChild(p);
        }
    };

    feed.prepend(post);

    textarea.value = "";
    imageInput.value = "";
}