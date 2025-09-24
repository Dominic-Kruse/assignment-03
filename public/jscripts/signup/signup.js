import { $ } from "../common.js";

const signupFn = () => {
  $("#signupBtn").addEventListener("click", async (e) => {
    e.preventDefault();

    const username = $("#signupUsername").value.trim();
    const email = $("#signupEmail").value.trim();
    const password = $("#signupPassword").value.trim();
    const rePassword = $("#re-password").value.trim();
    const errorMsg = document.getElementById("passwordError");
    const signupBtn = $("#signupBtn");
    const emailRegex = /^[^\s@]+@[^\s@]+\.com$/;

    if (!emailRegex.test(email)) {
      alert("Please use a proper email (must include @ and end with .com)");
      return;
    }
    if (!username || !email || !password || !rePassword) {
      alert("All fields are required.");
      return;
    }

    if (password !== rePassword) {
      errorMsg.classList.remove("d-none");
      return;
    } else {
      errorMsg.classList.add("d-none");
    }
    try {
      signupBtn.disabled = true;

      const res = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password, email }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error("Signup failed");
      }

      console.log("Server response:", data);

      fetch("./template/login.html").then((res) => res.text().then((html) => $("#contentContainer").innerHTML = html))
      .then(() => import("../login/login.js").then((m) => m.default()))
    } catch (err) {
      console.error(err);
      alert("Something went wrong, please try again.");
    } finally {
      signupBtn.disabled = false;
    }
  });
};

export default signupFn;
