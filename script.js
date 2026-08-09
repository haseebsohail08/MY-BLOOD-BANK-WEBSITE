// ==========================================
// BLOOD DONATION MANAGEMENT SYSTEM
// ==========================================

// ---------- LOCAL STORAGE ----------

let donors = JSON.parse(localStorage.getItem("donors")) || [];
let requests = JSON.parse(localStorage.getItem("requests")) || [];

// ==========================================
// REGISTER DONOR
// ==========================================

const donorForm = document.getElementById("donorForm");
const donorTable = document.getElementById("donorTable");

if (donorForm) {

    displayDonors();

    donorForm.addEventListener("submit", function (e) {

        e.preventDefault();

        // ========= VALIDATION =========

        const name = document.getElementById("name").value.trim();
        const age = parseInt(document.getElementById("age").value);
        const gender = document.getElementById("gender").value;
        const blood = document.getElementById("bloodGroup").value;
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const city = document.getElementById("city").value.trim();
        const availability = document.getElementById("availability").value;
        const address = document.getElementById("address").value.trim();

        if (name.length < 3) {
            alert("Name must contain at least 3 letters.");
            return;
        }

        if (isNaN(age) || age < 18 || age > 60) {
            alert("Age must be between 18 and 60.");
            return;
        }

        if (gender === "") {
            alert("Please select gender.");
            return;
        }

        if (blood === "") {
            alert("Please select blood group.");
            return;
        }

        if (!/^[0-9]{11}$/.test(phone)) {
            alert("Phone number must be exactly 11 digits.");
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            alert("Enter a valid email.");
            return;
        }

        if (city.length < 3) {
            alert("Enter a valid city.");
            return;
        }

        if (address.length < 10) {
            alert("Address must contain at least 10 characters.");
            return;
        }

        // ========= SAVE =========

        const donor = {

            name,
            age,
            gender,
            blood,
            phone,
            email,
            city,
            availability,
            address

        };

        donors.push(donor);

        localStorage.setItem("donors", JSON.stringify(donors));

        donorForm.reset();

        displayDonors();

        updateCounters();

        alert("Donor Registered Successfully ❤️");

    });

}

// ==========================================
// DISPLAY DONORS
// ==========================================

function displayDonors() {

    if (!donorTable) return;

    donorTable.innerHTML = "";

    donors.forEach((donor, index) => {

        donorTable.innerHTML += `

<tr>

<td>${donor.name}</td>

<td>${donor.blood}</td>

<td>${donor.city}</td>

<td>${donor.phone}</td>

<td>${donor.availability}</td>

<td>

<button class="btn btn-warning btn-sm me-2"
onclick="editDonor(${index})">

Edit

</button>

<button class="btn btn-danger btn-sm"
onclick="deleteDonor(${index})">

Delete

</button>

</td>

</tr>

`;

    });

}

// ==========================================
// DELETE DONOR
// ==========================================

function deleteDonor(index) {

    if (confirm("Delete this donor?")) {

        donors.splice(index, 1);

        localStorage.setItem("donors", JSON.stringify(donors));

        displayDonors();

        updateCounters();

    }

}

// ==========================================
// EDIT DONOR
// ==========================================

function editDonor(index) {

    const donor = donors[index];

    document.getElementById("name").value = donor.name;
    document.getElementById("age").value = donor.age;
    document.getElementById("gender").value = donor.gender;
    document.getElementById("bloodGroup").value = donor.blood;
    document.getElementById("phone").value = donor.phone;
    document.getElementById("email").value = donor.email;
    document.getElementById("city").value = donor.city;
    document.getElementById("availability").value = donor.availability;
    document.getElementById("address").value = donor.address;

    deleteDonor(index);

}

// ==========================================
// SEARCH PAGE
// ==========================================

const searchBlood = document.getElementById("searchBlood");
const searchTable = document.getElementById("searchTable");
const searchInput = document.getElementById("searchInput");

if (searchTable) {
    displaySearch();

    if (searchBlood) {
        searchBlood.addEventListener("change", displaySearch);
    }
    if (searchInput) {
        searchInput.addEventListener("input", displaySearch);
    }
}

function displaySearch() {
    if (!searchTable) return;

    const group = searchBlood ? searchBlood.value : "";
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    searchTable.innerHTML = "";

    let filtered = donors.filter(donor => {
        const matchesGroup = group === "" || donor.blood === group;
        const matchesQuery = query === "" || 
            donor.name.toLowerCase().includes(query) || 
            donor.city.toLowerCase().includes(query);
        return matchesGroup && matchesQuery;
    });

    if (filtered.length === 0) {
        searchTable.innerHTML = `
<tr>
<td colspan="7" class="text-muted py-4">No Donors Found</td>
</tr>
`;
        return;
    }

    filtered.forEach(donor => {
        searchTable.innerHTML += `
<tr>
<td>${donor.name}</td>
<td>${donor.age || "-"}</td>
<td>${donor.gender || "-"}</td>
<td><span class="badge bg-danger">${donor.blood}</span></td>
<td>${donor.phone}</td>
<td>${donor.city}</td>
<td><span class="badge ${donor.availability === "Available" ? "bg-success" : "bg-secondary"}">${donor.availability}</span></td>
</tr>
`;
    });
}

// ==========================================
// BLOOD REQUEST
// ==========================================

const requestForm = document.getElementById("requestForm");
const requestTable = document.getElementById("requestTable");

if (requestForm) {

    displayRequests();

    requestForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const request = {

            patient: document.getElementById("patient").value,
            blood: document.getElementById("requestBlood").value,
            hospital: document.getElementById("hospital").value,
            contact: document.getElementById("contact").value,
            reason: document.getElementById("reason").value

        };

        requests.push(request);

        localStorage.setItem("requests", JSON.stringify(requests));

        requestForm.reset();

        displayRequests();

        updateCounters();

        alert("Blood Request Submitted ❤️");

    });

}

function displayRequests() {

    if (!requestTable) return;

    requestTable.innerHTML = "";

    requests.forEach((request, index) => {

        requestTable.innerHTML += `

<tr>

<td>${request.patient}</td>

<td>${request.blood}</td>

<td>${request.hospital}</td>

<td>${request.contact}</td>

<td>${request.reason}</td>

<td>

<button
class="btn btn-danger btn-sm"
onclick="deleteRequest(${index})">

Delete

</button>

</td>

</tr>

`;

    });

}

function deleteRequest(index) {

    requests.splice(index, 1);

    localStorage.setItem("requests", JSON.stringify(requests));

    displayRequests();

    updateCounters();

}

// ==========================================
// HOME PAGE COUNTERS
// ==========================================

function updateCounters() {

    const donorCount = document.getElementById("donorCount");
    const requestCount = document.getElementById("requestCount");

    if (donorCount) {

        donorCount.textContent = donors.length;

    }

    if (requestCount) {

        requestCount.textContent = requests.length;

    }

}

updateCounters();