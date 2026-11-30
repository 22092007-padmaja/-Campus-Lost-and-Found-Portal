
const API_URL = "https://campus-lost-and-found-portal-lw3j.onrender.com/api";
const SERVER_URL = "https://campus-lost-and-found-portal-lw3j.onrender.com";


// =====================================
// LOAD, SEARCH, FILTER AND SORT ITEMS
// =====================================

async function loadItems() {

    const container = document.getElementById("itemsContainer");

    if (!container) return;

    const keyword =
        document.getElementById("keyword")?.value.trim() || "";

    const category =
        document.getElementById("category")?.value || "";

    const location =
        document.getElementById("location")?.value.trim() || "";

    const type =
        document.getElementById("type")?.value || "";

    const sort =
        document.getElementById("sort")?.value || "newest";


    const params = new URLSearchParams();

    if (keyword) params.append("keyword", keyword);
    if (category) params.append("category", category);
    if (location) params.append("location", location);
    if (type) params.append("type", type);

    params.append("sort", sort);

    container.innerHTML = "<p>Loading items...</p>";


    try {

        const response = await fetch(
            `${API_URL}/items?${params.toString()}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load items");
        }

        const items = data.items || [];

        container.innerHTML = "";

        if (items.length === 0) {
            container.textContent = "No matching items found.";
            return;
        }


        items.forEach(item => {

            const card = document.createElement("div");
            card.className = "item-card";


            // Display uploaded image
            if (item.image) {

                const image = document.createElement("img");

                image.src = `${SERVER_URL}${item.image}`;
                image.alt = item.title;
                image.className = "item-image";

                image.onerror = function() {
                    image.style.display = "none";
                };

                card.appendChild(image);

            }


            const title = document.createElement("h3");
            title.textContent = item.title;

            const description = document.createElement("p");
            description.textContent = item.description;

            const categoryText = document.createElement("p");
            categoryText.textContent = `Category: ${item.category}`;

            const locationText = document.createElement("p");
            locationText.textContent = `Location: ${item.location}`;

            const typeText = document.createElement("p");
            typeText.textContent = `Type: ${item.type}`;

            const statusText = document.createElement("p");
            statusText.textContent = `Status: ${item.status}`;


            card.append(
                title,
                description,
                categoryText,
                locationText,
                typeText,
                statusText
            );


            // Claim button for open found items
            if (item.type === "found" && item.status === "open") {

                const claimButton = document.createElement("button");

                claimButton.textContent = "Claim This Item";
                claimButton.className = "claim-btn";

                claimButton.addEventListener("click", function() {
                    submitClaim(item._id, claimButton);
                });

                card.appendChild(claimButton);

            }

            container.appendChild(card);

        });


    } catch (error) {

        console.error("Loading Items Error:", error);
        container.textContent = error.message;

    }

}


// =====================================
// SUBMIT A CLAIM
// =====================================

async function submitClaim(itemId, button) {

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login before claiming an item.");
        window.location.href = "login.html";
        return;
    }

    const message = prompt(
        "Explain why you are claiming this item:"
    );

    if (!message || !message.trim()) {
        return;
    }

    button.disabled = true;
    button.textContent = "Submitting...";

    try {

        const response = await fetch(
            `${API_URL}/claims/${itemId}`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify({
                    message: message.trim()
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Claim submission failed");
        }

        alert("Your claim has been submitted successfully!");

        await loadItems();

    } catch (error) {

        console.error("Claim Error:", error);
        alert(error.message);

        button.disabled = false;
        button.textContent = "Claim This Item";

    }

}


// =====================================
// SEARCH BUTTON
// =====================================

document.getElementById("searchBtn")?.addEventListener(
    "click",
    loadItems
);


// =====================================
// RESET BUTTON
// =====================================

document.getElementById("resetBtn")?.addEventListener(
    "click",
    function() {

        document.getElementById("keyword").value = "";
        document.getElementById("category").value = "";
        document.getElementById("location").value = "";
        document.getElementById("type").value = "";
        document.getElementById("sort").value = "newest";

        loadItems();

    }
);


// =====================================
// LOAD ITEMS WHEN HOME PAGE OPENS
// =====================================

loadItems();
