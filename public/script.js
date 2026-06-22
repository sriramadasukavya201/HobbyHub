let currentUser = null;

async function register() {

  const username =
    document.getElementById("username").value;

  const password =
    document.getElementById("password").value;

  const response = await fetch("/register", {
    method: "POST",
    headers: {
      "Content-Type":
        "application/json"
    },
    body: JSON.stringify({
      username,
      password
    })
  });

  const data = await response.json();

  alert(data.msg);
}

async function login() {

  const username =
    document.getElementById("username").value;

  const password =
    document.getElementById("password").value;

  const response = await fetch("/login", {
    method: "POST",
    headers: {
      "Content-Type":
        "application/json"
    },
    body: JSON.stringify({
      username,
      password
    })
  });

  const data = await response.json();

  if (response.ok) {

    currentUser = data.user;

    document.getElementById(
      "userName"
    ).innerText =
      currentUser.username;

    document
      .getElementById("auth")
      .classList.add("hidden");

    document
      .getElementById("forum")
      .classList.remove("hidden");

    loadPosts();

  } else {
    alert(data.msg);
  }
}

async function addPost() {

  const title =
    document.getElementById("title").value;

  const body =
    document.getElementById("body").value;

  const category =
    document.getElementById("category").value;

  await fetch("/post", {
    method: "POST",
    headers: {
      "Content-Type":
        "application/json"
    },
    body: JSON.stringify({
      title,
      body,
      category,
      author:
        currentUser.username
    })
  });

  loadPosts();
}

async function loadPosts() {

  const response =
    await fetch("/posts");

  const posts =
    await response.json();

  displayPosts(posts);
}

async function searchPosts() {

  const query =
    document.getElementById(
      "searchBox"
    ).value;

  const response =
    await fetch(
      `/search?q=${query}`
    );

  const posts =
    await response.json();

  displayPosts(posts);
}

function displayPosts(posts) {

  const postsDiv =
    document.getElementById("posts");

  postsDiv.innerHTML = "";

  posts.forEach((post) => {

    postsDiv.innerHTML += `
      <div class="post-card">
        <h3>${post.title}</h3>

        <p>${post.body}</p>

        <p class="category">
          Category:
          ${post.category}
        </p>

        <p class="author">
          Posted by
          ${post.author}
        </p>
      </div>
    `;
  });
}