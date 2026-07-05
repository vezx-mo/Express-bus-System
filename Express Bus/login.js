window.onload = function () {

    let loginBtn = document.querySelector(".Login button");
    let registerBtn = document.querySelector(".sign-up button");

    registerBtn.onclick = function () {

        let name = document.querySelector(".sign-up input[type='text']").value;
        let email = document.querySelector(".sign-up input[type='email']").value;
        let password = document.querySelector(".sign-up input[type='password']").value;

        if (name == "" || email == "" || password == "") {
            alert("fill all fields");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            alert("enter a valid email");
            return;
        }

        if (password.length <= 3) {
            alert("password must be more than 3 characters");
            return;
        }

        fetch("http://localhost:3000/users")
        .then(function (res) {
            return res.json();
        })
        .then(function (data) {

            let exists = false;

            for (let i = 0; i < data.length; i++) {
                if (data[i].email == email) {
                    exists = true;
                }
            }

            if (exists) {
                alert("email already used");
                return;
            }

            fetch("http://localhost:3000/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            });

            alert("registered successfully");
        });
    };

    loginBtn.onclick = function () {

        let email = document.querySelector(".Login input[type='email']").value;
        let password = document.querySelector(".Login input[type='password']").value;

        if (email == "" || password == "") {
            alert("enter email and password");
            return;
        }

        fetch("http://localhost:3000/users")
        .then(function (res) {
            return res.json();
        })
        .then(function (data) {

            let ok = false;

            for (let i = 0; i < data.length; i++) {

                if (data[i].email == email && data[i].password == password) {
                    ok = true;
                }

            }

            if (ok) {
                alert("login success");
                window.location.href = "Main.html";
            } 
            else {
                alert("wrong data");
                document.querySelector(".Login input[type='email']").value = "";
                document.querySelector(".Login input[type='password']").value = "";
            }

        });

    };

};