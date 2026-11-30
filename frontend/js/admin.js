const API_URL = "https://campus-lost-and-found-portal-lw3j.onrender.com/api";
const SERVER_URL = "https://campus-lost-and-found-portal-lw3j.onrender.com";

// Get login details
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

// Check admin authentication
if (!token || !user || user.role !== "admin") {

    alert("Admin access only. Please login as administrator.");
    window.location.href = "login.html";

} else {

    // =====================================
    // LOAD ADMIN DASHBOARD
    // =====================================

    async function loadAdminDashboard() {

        try {

            const response = await fetch(`${API_URL}/admin/dashboard`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to load dashboard");
            }


            // =====================================
            // DISPLAY STATISTICS
            // =====================================

            const stats = data.statistics || {};

            document.getElementById("adminStats").innerHTML = `

                <div class="stat-card">
                    <h3>Total Users</h3>
                    <p>${stats.totalUsers ?? 0}</p>
                </div>

                <div class="stat-card">
                    <h3>Lost Items</h3>
                    <p>${stats.totalLostItems ?? 0}</p>
                </div>

                <div class="stat-card">
                    <h3>Found Items</h3>
                    <p>${stats.totalFoundItems ?? 0}</p>
                </div>

                <div class="stat-card">
                    <h3>Total Claims</h3>
                    <p>${stats.totalClaims ?? 0}</p>
                </div>

                <div class="stat-card">
                    <h3>Pending Claims</h3>
                    <p>${stats.pendingClaims ?? 0}</p>
                </div>

                <div class="stat-card">
                    <h3>Approved Claims</h3>
                    <p>${stats.approvedClaims ?? 0}</p>
                </div>

                <div class="stat-card">
                    <h3>Rejected Claims</h3>
                    <p>${stats.rejectedClaims ?? 0}</p>
                </div>

            `;


            // =====================================
            // RECENT REPORTED ITEMS
            // =====================================

            const items = data.recentItems || [];

            const adminItems =
                document.getElementById("adminItems");

            adminItems.innerHTML = "";

            if (items.length > 0) {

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

                    const type = document.createElement("p");
                    type.textContent = `Type: ${item.type}`;

                    const category = document.createElement("p");
                    category.textContent = `Category: ${item.category}`;

                    const location = document.createElement("p");
                    location.textContent = `Location: ${item.location}`;

                    const status = document.createElement("p");
                    status.textContent = `Status: ${item.status}`;

                    const reporter = document.createElement("p");
                    reporter.textContent =
                        `Reported By: ${item.reportedBy?.name || "Unknown"}`;

                    card.append(
                        title,
                        description,
                        type,
                        category,
                        location,
                        status,
                        reporter
                    );

                    adminItems.appendChild(card);

                });

            } else {

                adminItems.textContent = "No reported items yet.";

            }


            // =====================================
            // RECENT CLAIMS
            // =====================================

            const claims = data.recentClaims || [];

            const adminClaims =
                document.getElementById("adminClaims");

            adminClaims.innerHTML = "";

            if (claims.length > 0) {

                claims.forEach(claim => {

                    const card = document.createElement("div");
                    card.className = "item-card";

                    // Display claimed item image if populated
                    if (claim.item?.image) {

                        const image = document.createElement("img");

                        image.src = `${SERVER_URL}${claim.item.image}`;
                        image.alt = claim.item.title || "Claimed item";
                        image.className = "item-image";

                        image.onerror = function() {
                            image.style.display = "none";
                        };

                        card.appendChild(image);

                    }

                    const title = document.createElement("h3");
                    title.textContent =
                        claim.item?.title || "Unknown Item";

                    const claimant = document.createElement("p");
                    claimant.textContent =
                        `Claimed By: ${claim.claimedBy?.name || "Unknown"}`;

                    const email = document.createElement("p");
                    email.textContent =
                        `Email: ${claim.claimedBy?.email || "Unknown"}`;

                    const message = document.createElement("p");
                    message.textContent =
                        `Message: ${claim.message || "No message"}`;

                    const status = document.createElement("p");
                    status.textContent =
                        `Status: ${claim.status}`;

                    card.append(
                        title,
                        claimant,
                        email,
                        message,
                        status
                    );


                    // Approve and Reject buttons for pending claims
                    if (claim.status === "pending") {

                        const actions = document.createElement("div");
                        actions.className = "claim-actions";

                        const approveButton =
                            document.createElement("button");

                        approveButton.className = "approve-btn";
                        approveButton.textContent = "Approve";
                        approveButton.dataset.id = claim._id;
                        approveButton.dataset.status = "approved";

                        const rejectButton =
                            document.createElement("button");

                        rejectButton.className = "reject-btn";
                        rejectButton.textContent = "Reject";
                        rejectButton.dataset.id = claim._id;
                        rejectButton.dataset.status = "rejected";

                        actions.append(approveButton, rejectButton);

                        card.appendChild(actions);

                    }

                    adminClaims.appendChild(card);

                });

            } else {

                adminClaims.textContent = "No claims available.";

            }

        } catch (error) {

            console.error("Admin Dashboard Error:", error);

            document.getElementById("adminStats").textContent =
                error.message;

        }

    }


    // =====================================
    // APPROVE OR REJECT CLAIMS
    // =====================================

    document.getElementById("adminClaims").addEventListener(
        "click",
        async function(event) {

            const button = event.target.closest("button[data-id]");

            if (!button) return;

            const claimId = button.dataset.id;
            const status = button.dataset.status;

            const confirmAction = confirm(
                `Are you sure you want to ${status} this claim?`
            );

            if (!confirmAction) return;

            button.disabled = true;

            try {

                const response = await fetch(
                    `${API_URL}/claims/${claimId}`,
                    {
                        method: "PUT",

                        headers: {
                            "Content-Type": "application/json",
                            "Authorization": `Bearer ${token}`
                        },

                        body: JSON.stringify({
                            status: status
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to update claim"
                    );
                }

                alert(`Claim ${status} successfully!`);

                await loadAdminDashboard();

            } catch (error) {

                console.error("Claim Update Error:", error);

                alert(error.message);

                button.disabled = false;

            }

        }
    );


    // =====================================
    // LOGOUT
    // =====================================

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function(event) {

            event.preventDefault();

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            window.location.href = "login.html";

        });

    }


    // Load dashboard
    loadAdminDashboard();

}
