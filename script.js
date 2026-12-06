
const API_URL = "https://jsonplaceholder.typicode.com/posts";

const postContainer = document.getElementById("post-container");

// Fetch posts from API
async function fetchPosts() {

    try {
        const response = await fetch(API_URL);

        const posts = await response.json();

        postContainer.innerHTML = "";

        posts.forEach(post => {
            createPostCard(post);
        });

    } catch (error) {
        postContainer.textContent = "Failed to load posts.";
        console.log(error);
    }
}
function createPostCard(post) {

    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    const actions = document.createElement("div");
    actions.className = "actions";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-btn";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    // Edit button event
    editButton.addEventListener("click", () => {
        editPost(post, title);
    });

    // Delete button event
    deleteButton.addEventListener("click", () => {
        deletePost(post.id, card);
    });

    actions.append(editButton, deleteButton);

    card.append(title, body, actions);

    postContainer.appendChild(card);
}

async function editPost(post, titleElement) {

    const newTitle = prompt("Enter new post title:", post.title);

    if (newTitle === null || newTitle.trim() === "") {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${post.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...post,
                title: newTitle
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update post");
        }

        const updatedPost = await response.json();

        // Update title on webpage
        titleElement.textContent = updatedPost.title;

        // Update local post data
        post.title = updatedPost.title;

        alert("Post updated successfully!");

    } catch (error) {
        alert("Failed to update post!");
        console.log(error);
    }
}

async function editPost(post, titleElement) {

    const newTitle = prompt("Enter new post title:", post.title);

    if (newTitle === null || newTitle.trim() === "") {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${post.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...post,
                title: newTitle
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update post");
        }

        const updatedPost = await response.json();

        // Update title on webpage
        titleElement.textContent = updatedPost.title;

        // Update local post data
        post.title = updatedPost.title;

        alert("Post updated successfully!");

    } catch (error) {
        alert("Failed to update post!");
        console.log(error);
    }
}

async function editPost(post, titleElement) {

    const newTitle = prompt("Enter new post title:", post.title);

    if (newTitle === null || newTitle.trim() === "") {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${post.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...post,
                title: newTitle
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update post");
        }

        const updatedPost = await response.json();

        // Update title on webpage
        titleElement.textContent = updatedPost.title;

        // Update local post data
        post.title = updatedPost.title;

        alert("Post updated successfully!");

    } catch (error) {
        alert("Failed to update post!");
        console.log(error);
    }
}

async function deletePost(postId, card) {

    const confirmDelete = confirm("Are you sure you want to delete this post?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${postId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete post");
        }

        // Remove card from webpage
        card.remove();

        alert("Post deleted successfully!");

    } catch (error) {
        alert("Failed to delete post!");
        console.log(error);
    }
}
fetchPosts();
