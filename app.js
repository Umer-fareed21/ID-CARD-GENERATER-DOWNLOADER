function generateCard() {
    const name = document.querySelector('input[name="fullname"]').value;
    const father = document.querySelector('input[name="fathername"]').value;
    const phone = document.querySelector('input[name="number"]').value;
    const address = document.querySelector('input[name="address"]').value;
    const cnic = document.querySelector('input[name="cnic"]').value;
    const course = document.getElementById("course").value;

    if (!name || !father || !phone || !cnic) {
        alert("yaar sab fields fill karo");
        return;
    }

    document.getElementById("card-container").innerHTML = `
        <div id="printableCard">
            <div class="id-card">
                <div class="card-header">
                    <h2>SAYLANI WELFARE</h2>
                    <p>ID CARD - 2026</p>
                </div>
                <div class="card-body">
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Father:</strong> ${father}</p>
                    <p><strong>Course:</strong> ${course}</p>
                    <p><strong>CNIC:</strong> ${cnic}</p>
                    <p><strong>Phone:</strong> ${phone}</p>
                    <p><strong>Address:</strong> ${address}</p>
                </div>
            </div>
        </div>

        <button class="download-btn" onclick="downloadCard()">
            Download ID Card
        </button>
    `;
}

function downloadCard() {
    const card = document.getElementById("printableCard");

    setTimeout(() => {
        html2canvas(card, {
            scale: window.devicePixelRatio * 2,
            backgroundColor: "#ffffff",
            useCORS: true
        }).then(canvas => {
            const link = document.createElement("a");
            link.download = "Saylani-ID-Card.png";
            link.href = canvas.toDataURL("image/png");
            link.click();
        });
    }, 300);
}
