let requests = JSON.parse(localStorage.getItem("careRequests")) || [];

function saveRequests() {
    localStorage.setItem("careRequests", JSON.stringify(requests));
}

function renderRequests() {
    const requestsList = document.getElementById("requestsList");
    requestsList.innerHTML = "";

    if (requests.length === 0) {
        requestsList.innerHTML = `<p class="empty">No open requests yet.</p>`;
        return;
    }

    requests.forEach((req, index) => {
        const div = document.createElement("div");
        div.className = "request-card";
        div.innerHTML = `
            <p><strong>${req.type}</strong> — ${req.name}</p>
            <p>${req.address}</p>
            <p>${req.details}</p>
            ${req.acceptedBy 
                ? `<p><strong>ACCEPTED by ${req.acceptedBy}</strong></p>` 
                : `<button onclick="acceptRequest(${index})">Accept</button>`}
        `;
        requestsList.appendChild(div);
    });
}

function postRequest() {
    const name = document.getElementById("elderName").value;
    const phone = document.getElementById("elderPhone").value;
    const address = document.getElementById("elderAddress").value;
    const type = document.getElementById("requestType").value;
    const details = document.getElementById("requestDetails").value;

    if (!name || !phone || !address || !type) {
        alert("Please fill all required fields.");
        return;
    }

    requests.push({ name, phone, address, type, details, acceptedBy: null });
    saveRequests();
    renderRequests();

    document.getElementById("elderName").value = "";
    document.getElementById("elderPhone").value = "";
    document.getElementById("elderAddress").value = "";
    document.getElementById("requestType").value = "";
    document.getElementById("requestDetails").value = "";
}

function acceptRequest(index) {
    const volunteerName = document.getElementById("volunteerName").value;
    if (!volunteerName) {
        alert("Please enter your name as a volunteer.");
        return;
    }
    requests[index].acceptedBy = volunteerName;
    saveRequests();
    renderRequests();
}

renderRequests();