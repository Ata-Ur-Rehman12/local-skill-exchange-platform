document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');

    messageDiv.textContent = "Logging in...";
    messageDiv.style.color = "blue";

    try {
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            messageDiv.textContent = `Login Successful! Welcome back, ${data.user.name}. 🎉`;
            messageDiv.style.color = "green";
            
            // Save token safely in browser storage
            localStorage.setItem('token', data.token);
            console.log("Token saved successfully:", data.token);
        } else {
            messageDiv.textContent = data.message || "Invalid credentials.";
            messageDiv.style.color = "red";
        }
    } catch (error) {
        console.error("Error:", error);
        messageDiv.textContent = "Could not connect to the backend server.";
        messageDiv.style.color = "red";
    }
});