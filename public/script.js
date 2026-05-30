async function checkHealth() {

    const status = document.getElementById("status");

    try {

        status.innerHTML = "Checking service status...";

        const response = await fetch("/health");

        const data = await response.json();

        status.innerHTML = `
            <h3>✅ Service Healthy</h3>
            <p>${data.message}</p>
            <p>Checked at: ${new Date().toLocaleString()}</p>
        `;

    } catch (error) {

        status.innerHTML = `
            <h3>❌ Service Unavailable</h3>
            <p>Please try again later.</p>
        `;
    }
}