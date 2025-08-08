function signup() {
    const user = document.getElementById("signup-user").value;
    const pass = document.getElementById("signup-pass").value;
    localStorage.setItem("swachh_user", user);
    localStorage.setItem("swachh_pass", pass);
    alert("Sign up successful! Please login now.");
    window.location.href = "login.html";
}

function login() {
    const loginUser = document.getElementById("login-user").value;
    const loginPass = document.getElementById("login-pass").value;
    const regUser = localStorage.getItem("swachh_user");
    const regPass = localStorage.getItem("swachh_pass");

    if (loginUser === regUser && loginPass === regPass) {
        alert("Login successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid credentials!");
    }
}
