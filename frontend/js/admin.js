const requestList = document.getElementById("requestList");

// Load adoption requests
async function loadRequests() {

    try {

        const response = await fetch("http://localhost:3000/api/adoptions");
        const requests = await response.json();

        if (!response.ok) {
            throw new Error(requests.error || "Unable to load requests");
        }

        requestList.innerHTML = "";

        if (requests.length === 0) {
            requestList.innerHTML = `
                <tr>
                    <td colspan="7">No adoption requests found.</td>
                </tr>
            `;
            return;
        }

        requests.forEach(function(request) {

            requestList.innerHTML += `
                <tr>
                    <td>${request.full_name}</td>
                    <td>${request.email}</td>
                    <td>${request.phone}</td>
                    <td>${request.pets ? request.pets.name : "Unknown"}</td>
                    <td>${request.reason}</td>
                    <td>${request.status}</td>
                    <td>
                        ${
                            request.status === "Pending"
                            ? `
                                <button onclick="updateStatus(${request.id}, 'Approved')">
                                    Approve
                                </button>

                                <button onclick="updateStatus(${request.id}, 'Rejected')">
                                    Reject
                                </button>
                            `
                            : "Completed"
                        }
                    </td>
                </tr>
            `;

        });

    } catch (error) {

        requestList.innerHTML = `
            <tr>
                <td colspan="7">Unable to load requests.</td>
            </tr>
        `;

        console.error("Error:", error);

    }

}

// Update adoption status
async function updateStatus(id, status) {

    try {

        const response = await fetch(
            `http://localhost:3000/api/adoptions/${id}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    status: status
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Status update failed");
        }

        alert("Application " + status + " successfully!");

        loadRequests();

    } catch (error) {

        alert(error.message);
        console.error(error);

    }

}

// Load requests when page opens
loadRequests();