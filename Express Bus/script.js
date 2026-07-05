window.onload = function () {

    const readMoreBtn = document.getElementById("read-more-btn");
    const extraInfo = document.getElementById("extra-info");
//read more btn
    if (readMoreBtn && extraInfo) {
        readMoreBtn.addEventListener("click", function () {
            if (extraInfo.style.display === "none") {
                extraInfo.style.display = "block";
                readMoreBtn.textContent = "Read Less";
            } else {
                extraInfo.style.display = "none";
                readMoreBtn.textContent = "Read More";
            }
        });
    }
//form error handling & price calculating
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            let selectedBus = document.querySelector('input[name="bus"]:checked');

            let firstName = document.querySelectorAll('input[type="text"]')[0].value;
            let ssn = document.querySelectorAll('input[type="text"]')[2].value;

            let date = document.querySelector('input[type="date"]').value;

            let passengers = Number(document.querySelector('input[type="number"]').value);

            if (!selectedBus) {
                alert("Please select a bus type");
                return;
            }

            let pricePerSeat;

            if (selectedBus.value === "standard") {
                pricePerSeat = 150;
            } else {
                pricePerSeat = 350;
            }

            let totalPrice = pricePerSeat * passengers;

            alert("Total Price = " + totalPrice + " EGP");

            fetch("http://localhost:3000/reservations", {
               method: "POST",
               headers: { "Content-Type": "application/json" },
               body: JSON.stringify({
                   name: firstName,
                   ssn: ssn,
                   date: date,
                   passengers: passengers,
                   busType: selectedBus.value,
                   price: totalPrice
               })
            })

            location.reload();
        });
    }
//post products from database
    let container = document.getElementById("products");

    if (container) {

        fetch("http://localhost:3000/products")
        .then(function (res) {
            return res.json();
        })
        .then(function (data) {

            for (let i = 0; i < data.length; i++) {

                let div = document.createElement("div");

                div.innerHTML =
                    "<h3>" + data[i].name + "</h3>" +
                    "<p>" + data[i].description + "</p>" +
                    "<p><strong>" + data[i].price + " EGP</strong></p>";

                container.appendChild(div);
            }

        });

    }

};