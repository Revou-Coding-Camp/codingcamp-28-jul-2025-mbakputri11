
window.onload = function() {
    const name = prompt("Please enter your name:", "Putri");
    // Jika pengguna memasukkan nama, tampilkan di halaman
    if (name) {
        document.getElementById("dynamic-name").innerText = name;
    }
};

const form = document.getElementById("contact-form");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const birthdate = document.getElementById("birthdate").value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const message = document.getElementById("message").value;

    if (name === "" || birthdate === "" || !gender || message === "") {
        alert("Semua kolom harus diisi!");
        return; // Hentikan fungsi jika ada yang kosong
    }

    const currentTime = new Date().toLocaleString("en-GB");
    
    document.getElementById("output-time").innerText = currentTime;
    document.getElementById("output-name").innerText = name;
    document.getElementById("output-birthdate").innerText = birthdate;
    document.getElementById("output-gender").innerText = gender.value;
    document.getElementById("output-message").innerText = message;

});

