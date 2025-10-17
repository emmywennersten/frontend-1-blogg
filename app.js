// Hämta element
const postForm = document.querySelector(".input-form");
const postContainer = document.querySelector(".post-container");
const postTemplate = document.getElementById("postTemplate");

// Ladda inlägg från localStorage eller skapa tom array 
let posts = JSON.parse(localStorage.getItem("posts")) || [];

//Spara till localStorage
function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

//Visa alla inlägg
function showPosts() {
    postContainer.innerHTML = "";

    posts.forEach((post, index) => {
        const clone = postTemplate.content.cloneNode(true);

        clone.querySelector(".post-title").textContent = post.title;
        clone.querySelector(".post-info").textContent = `Av ${post.author} | ${post.date}`;
        clone.querySelector(".post-content").textContent = post.content;

        // Kommentarer
        const commentSection = clone.querySelector(".comments");
        post.comments.forEach(c => {
            const p = document.createElement("p");
            p.textContent = "- " + c;
            commentSection.appendChild(p);
        });

        // Likes / Dislikes
        const likeBtn = clone.querySelector(".likeBtn");
        const dislikeBtn = clone.querySelector(".dislikeBtn");
        likeBtn.querySelector("span").textContent = post.likes;
        dislikeBtn.querySelector("span").textContent = post.dislikes;

        likeBtn.addEventListener("click", () => {
            posts[index].likes++;
            savePosts();
            showPosts();
        });

        dislikeBtn.addEventListener("click", () => {
            posts[index].dislikes++;
            savePosts();
            showPosts();
        });

        // Ta bort inlägg
        const deleteBtn = clone.querySelector(".deleteBtn");
        deleteBtn.addEventListener("click", () => {
            posts.splice(index, 1);
            savePosts();
            showPosts();
        });

        // Lägg till kommentar
        const commentForm = clone.querySelector(".commentForm");
        commentForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const input = commentForm.querySelector("input");
            const comment = input.value.trim();
            if (comment) {
                posts[index].comments.push(comment);
                savePosts();
                showPosts();
            }
        });

        postContainer.prepend(clone);
    });
}

//skapa nytt inlägg
postForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const content = document.getElementById("content").value;
    const date = new Date().toLocaleDateString("sv-SE");

    if (!title || !author || !content) {
        alert("Alla fält måste fyllas i!");
        return;
    }

    const newPost = {
        title,
        author,
        content,
        date,
        comments: [],
        likes: 0,
        dislikes: 0
    };

    posts.push(newPost);
    savePosts();
    showPosts();
    postForm.reset();
});

//  Visa vid sidstart 
showPosts();