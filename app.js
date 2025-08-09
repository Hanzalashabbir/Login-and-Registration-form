   function showLogin() {
        document.getElementById('registerForm').classList.add('d-none');
        document.getElementById('loginForm').classList.remove('d-none');
    }

    function showRegister() {
        document.getElementById('loginForm').classList.add('d-none');
        document.getElementById('registerForm').classList.remove('d-none');
    }

    function registerUser() {
        let name = document.getElementById('regName').value.trim();
        let email = document.getElementById('regEmail').value.trim();
        let password = document.getElementById('regPassword').value;
        let confirmPassword = document.getElementById('regConfirmPassword').value;

        if (name === "" || email === "" || password === "" || confirmPassword === "") {
            alert("All fields are required!");
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            alert("Enter a valid email address!");
            return;
        }
        if (password.length < 6) {
            alert("Password must be at least 6 characters long!");
            return;
        }
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        let user = { name, email, password };
        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration successful! Please login.");
        showLogin();
    }

    function loginUser() {
        let email = document.getElementById('loginEmail').value.trim();
        let password = document.getElementById('loginPassword').value;

        let storedUser = JSON.parse(localStorage.getItem("user"));

        if (!storedUser) {
            alert("No registered user found! Please register first.");
            return;
        }

        if (email === storedUser.email && password === storedUser.password) {
            alert("Login successful! Welcome " + storedUser.name);
        } else {
            alert("Invalid email or password!");
        }
    }