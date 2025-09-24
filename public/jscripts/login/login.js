import { $ } from "../common.js";

const loginFn = () => {
  $("#loginBtn").addEventListener("click", async (e) => {
    e.preventDefault();

    const username = $("#loginUsername").value.trim();
    const password = $("#loginPassword").value.trim();
    const email = $("#loginEmail").value.trim();

    if (!username || !password || !email) {
      alert("Please enter username, email and password.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password, email }),
      });

      if (!res.ok) {
        throw new Error("Invalid username, email or password");
      }
      const data = await res.json();
      console.log("Server response:", data);
      alert("Login successful! Welcome, " + data.user.username);
      $("#contentContainer").innerHTML =
        `<div class="text-center mt-5"> <h2> Welcome to the landing page ${data.user.username}!
      <img src="./images/images.jfif" class="rounded img-fluid mt-4"> </div>`;
    } catch (err) {
      console.error(err);
      alert("Login failed. Check your credentials.");
    }
  });
};

export default loginFn;
