window.onload = function () {

    fetch("http://localhost:3000/reservations")
        .then(res => res.json())
        .then(data => {

            let container = document.getElementById("tickets");

            data.forEach(r => {

                let div = document.createElement("div");

                div.innerHTML =
                    "<h3>" + r.name + "</h3>" +
                    "<p>SSN: " + r.ssn + "</p>" +
                    "<p>Date: " + r.date + "</p>" +
                    "<p>Passengers: " + r.passengers + "</p>" +
                    "<p>Bus: " + r.busType + "</p>" +
                    "<p>Price: " + r.price + "</p>";

                container.appendChild(div);
            });

        });

};