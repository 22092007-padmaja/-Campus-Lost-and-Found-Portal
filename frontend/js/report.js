const API_URL = "https://campus-lost-and-found-portal-lw3j.onrender.com/api";
const SERVER_URL = "https://campus-lost-and-found-portal-lw3j.onrender.com";

const reportForm = document.getElementById("reportForm");
const imageInput = document.getElementById("image");
const imagePreview = document.getElementById("imagePreview");

// =====================================
// IMAGE PREVIEW
// =====================================

if (imageInput) {

    imageInput.addEventListener("change", function() {

        const file = imageInput.files[0];

        if (!file) {
            imagePreview.style.display = "none";
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please select a valid image file.");
            imageInput.value = "";
            imagePreview.style.display = "none";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Image must be smaller than 5 MB.");
            imageInput.value = "";
            imagePreview.style.display = "none";
            return;
        }

        const reader = new FileReader();

        reader.onload = function(event) {
            imagePreview.src = event.target.result;
            imagePreview.style.display = "block";
        };

        reader.readAsDataURL(file);

    });

}


// =====================================
// SUBMIT REPORT
// =====================================

if (reportForm) {

    reportForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const token = localStorage.getItem("token");
        const message = document.getElementById("reportMessage");

        if (!token) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        const title = document.getElementById("title").value.trim();
        const description = document.getElementById("description").value.trim();
        const category = document.getElementById("category").value;
        const location = document.getElementById("location").value.trim();
        const type = document.getElementById("type").value;

        const imageFile = imageInput.files[0];

        // Validate required fields
        if (!title || !description || !category || !location || !type) {
            message.textContent = "Please complete all required fields.";
            message.style.color = "red";
            return;
        }

        // Validate image size
        if (imageFile && imageFile.size > 5 * 1024 * 1024) {
            message.textContent = "Image must be smaller than 5 MB.";
            message.style.color = "red";
            return;
        }

        const formData = new FormData();

        formData.append("title", title);
        formData.append("description", description);
        formData.append("category", category);
        formData.append("location", location);
        formData.append("type", type);

        if (imageFile) {
            formData.append("image", imageFile);
        }

        message.style.color = "black";
        message.textContent = "Submitting report...";

        try {

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`
                },
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Report submission failed");
            }

            message.style.color = "green";
            message.textContent = "Item reported successfully!";

            reportForm.reset();
            imagePreview.src = "";
            imagePreview.style.display = "none";

        } catch (error) {

            console.error("Report Error:", error);

            message.style.color = "red";
            message.textContent = error.message;

        }

    });

}
// Logout functionality
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function (event) {
        event.preventDefault();

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "login.html";
    });
}
