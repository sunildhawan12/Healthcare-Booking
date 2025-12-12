const doctors = [
    { id: 1, name: "Dr. Sameer Khan", specialty: "Cardiologist", exp: "12 years", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400" },
    { id: 2, name: "Dr. Ananya Sharma", specialty: "Dentist", exp: "8 years", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400" },
    { id: 3, name: "Dr. Rahul Verma", specialty: "Neurologist", exp: "15 years", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400" },
    { id: 4, name: "Dr. Priya Das", specialty: "Pediatrician", exp: "10 years", img: "https://images.unsplash.com/photo-1559839734-2b71f1536783?w=400" }
];

function displayDoctors(data) {
    const list = document.getElementById('doctorList');
    list.innerHTML = "";
    data.forEach(doc => {
        list.innerHTML += `
            <div class="col-lg-3 col-md-6 mb-4">
                <div class="card doc-card h-100">
                    <img src="${doc.img}" class="doc-img" alt="Doctor">
                    <div class="card-body">
                        <span class="badge badge-specialty mb-2">${doc.specialty}</span>
                        <h5 class="fw-bold mb-1">${doc.name}</h5>
                        <p class="small text-muted mb-3"><i class="fas fa-user-clock"></i> ${doc.exp} Experience</p>
                        <button class="btn btn-medical w-100" onclick="openBooking('${doc.name}')">Book Now</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function filterDoctors() {
    const term = document.getElementById('docSearch').value.toLowerCase();
    const filtered = doctors.filter(d => d.specialty.toLowerCase().includes(term));
    displayDoctors(filtered);
}

function openBooking(name) {
    document.getElementById('selectedDocName').innerText = "Booking with: " + name;
    var myModal = new bootstrap.Modal(document.getElementById('bookingModal'));
    myModal.show();
}

document.getElementById('appointmentForm').onsubmit = function(e) {
    e.preventDefault();
    alert("✅ Appointment Booked Successfully!");
    location.reload();
};

// Initial Display
displayDoctors(doctors);
 if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').then(() => console.log("Health PWA Ready"));
    }