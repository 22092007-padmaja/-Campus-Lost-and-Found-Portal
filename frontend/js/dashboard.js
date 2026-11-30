const API_URL = "https://campus-lost-and-found-portal-lw3j.onrender.com/api";
const SERVER_URL = "https://campus-lost-and-found-portal-lw3j.onrender.com";

// Get login details
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

// Check authentication
if (!token || !user) {
    window.location.href = "login.html";
}

// HTML elements
const welcomeMessage = document.getElementById("welcomeMessage");
const dashboardStats = document.getElementById("dashboardStats");
const reportedItemsContainer = document.getElementById("reportedItems");
const myClaimsContainer = document.getElementById("myClaims");

// Load dashboard
async function loadDashboard() {
    try {
        const response = await fetch(`${API_URL}/dashboard`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load dashboard");
        }

        if (welcomeMessage) {
            welcomeMessage.textContent =
                `Welcome, ${user.name || "Student"}!`;
        }

        displayStatistics(data.statistics || {}, data.reportedItems || []);
        displayReportedItems(data.reportedItems || []);
        displayMyClaims(data.myClaims || []);

    } catch (error) {
        console.error("Dashboard Error:", error);

        if (dashboardStats) {
            dashboardStats.textContent = "Unable to load statistics.";
        }

        if (reportedItemsContainer) {
            reportedItemsContainer.textContent =
                "Unable to load reported items.";
        }

        if (myClaimsContainer) {
            myClaimsContainer.textContent =
                "Unable to load claims.";
        }
    }
}

// Display statistics
function displayStatistics(stats, items) {
    if (!dashboardStats) return;

    dashboardStats.innerHTML = "";

    const lostItems = items.filter(item => item.type === "lost").length;
    const foundItems = items.filter(item => item.type === "found").length;

    const statistics = [
        {
            label: "Total Reports",
            value: stats.totalReportedItems ?? items.length
        },
        {
            label: "Lost Items",
            value: lostItems
        },
        {
            label: "Found Items",
            value: foundItems
        },
        {
            label: "Total Claims",
            value: stats.totalClaims ?? 0
        },
        {
            label: "Pending Claims",
            value: stats.pendingClaims ?? 0
        },
        {
            label: "Approved Claims",
            value: stats.approvedClaims ?? 0
        },
        {
            label: "Rejected Claims",
            value: stats.rejectedClaims ?? 0
        }
    ];

    statistics.forEach(stat => {
        const card = document.createElement("div");
        card.className = "stat-card";

        const value = document.createElement("h3");
        value.textContent = stat.value;

        const label = document.createElement("p");
        label.textContent = stat.label;

        card.appendChild(value);
        card.appendChild(label);

        dashboardStats.appendChild(card);
    });
}

// Display reported items
function displayReportedItems(items) {
    if (!reportedItemsContainer) return;

    reportedItemsContainer.innerHTML = "";

    if (items.length === 0) {
        reportedItemsContainer.textContent =
            "You have not reported any items yet.";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        const title = document.createElement("h3");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        const category = document.createElement("p");
        category.textContent = `Category: ${item.category}`;

        const location = document.createElement("p");
        location.textContent = `Location: ${item.location}`;

        const type = document.createElement("p");
        type.textContent = `Type: ${item.type}`;

        const status = document.createElement("p");
        status.textContent = `Status: ${item.status}`;

        const date = document.createElement("p");
        date.textContent = item.createdAt
            ? `Reported on: ${new Date(item.createdAt).toLocaleDateString()}`
            : "Report date unavailable";

        card.append(
            title,
            description,
            category,
            location,
            type,
            status,
            date
        );

        if (item.image) {
            const image = document.createElement("img");

            image.src = item.image.startsWith("http")
                ? item.image
                : `${SERVER_URL}${item.image}`;

            image.alt = item.title;
            image.className = "item-image";

            card.appendChild(image);
        }

        reportedItemsContainer.appendChild(card);
    });
}

// Display student claims

function displayMyClaims(claims) {
    if (!myClaimsContainer) return;

    myClaimsContainer.innerHTML = "";

    if (claims.length === 0) {
        myClaimsContainer.textContent =
            "You have not submitted any claims yet.";
        return;
    }

    claims.forEach(claim => {
        const card = document.createElement("div");
        card.className = "item-card";

        const title = document.createElement("h3");
        title.textContent =
            claim.item?.title || "Item details unavailable";

        const description = document.createElement("p");
        description.textContent =
            claim.item?.description || "No item description available";

        const location = document.createElement("p");
        location.textContent =
            `Location: ${claim.item?.location || "Not specified"}`;

        const message = document.createElement("p");
        message.textContent =
            `Your Message: ${claim.message || "No message"}`;

        const status = document.createElement("span");
        const claimStatus = (claim.status || "pending").toLowerCase();

        status.textContent =
            claimStatus.charAt(0).toUpperCase() + claimStatus.slice(1);

        status.className = `claim-status ${claimStatus}`;

        const date = document.createElement("p");
        date.textContent = claim.createdAt
            ? `Submitted on: ${new Date(claim.createdAt).toLocaleDateString()}`
            : "Submission date unavailable";

        card.append(
            title,
            description,
            location,
            message,
            status,
            date
        );

        if (claim.item?.image) {
            const image = document.createElement("img");

            image.src = claim.item.image.startsWith("http")
                ? claim.item.image
                : `${SERVER_URL}${claim.item.image}`;

            image.alt = claim.item.title || "Claimed item";
            image.className = "item-image";

            card.appendChild(image);
        }

        myClaimsContainer.appendChild(card);
    });
}


// Logout
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function(event) {
        event.preventDefault();

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "login.html";
    });
}

// Start dashboard
if (token && user) {
    loadDashboard();
}
