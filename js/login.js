document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = this.querySelectorAll("input");
    const username = inputs[0].value.trim();
    const password = inputs[1].value.trim();

    if (!username || !password) {
        alert("Please fill in all fields");
        return;
    }

    console.log("Username:", username);
    console.log("Password:", password);

    alert("Login submitted (demo)");
});
