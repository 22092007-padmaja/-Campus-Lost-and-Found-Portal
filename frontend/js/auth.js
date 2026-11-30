const API_URL = "https://campus-lost-and-found-portal-lw3j.onrender.com/api";


// ======================================
// 1. STUDENT REGISTRATION
// ======================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("registerMessage");

        message.style.color = "black";
        message.textContent = "Registering...";

        try {

            const response = await fetch(`${API_URL}/auth/register`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })

            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed");
            }

            message.style.color = "green";
            message.textContent = "Registration successful!";

            registerForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } catch (error) {

            message.style.color = "red";
            message.textContent = error.message;

        }

    });

}


// ======================================
// 2. STUDENT AND ADMIN LOGIN
// ======================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("loginMessage");

        message.style.color = "black";
        message.textContent = "Logging in...";

        try {

            const response = await fetch(`${API_URL}/auth/login`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    password: password
                })

            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            // Store JWT token
            localStorage.setItem("token", data.token);

            // Store user information
            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            message.style.color = "green";
            message.textContent = "Login successful! Redirecting...";

            console.log("Login successful:", data.user);

            // Redirect according to user role
            setTimeout(() => {

                if (data.user.role === "admin") {

                    window.location.href = "admin.html";

                } else {

                    window.location.href = "dashboard.html";

                }

            }, 1000);

        } catch (error) {

            message.style.color = "red";
            message.textContent = error.message;

        }

    });

}
