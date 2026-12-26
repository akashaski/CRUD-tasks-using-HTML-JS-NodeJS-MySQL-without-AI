async function validateForm(event) {
    event.preventDefault();

    const userdata ={
        firstname:document.getElementById("firstname").value,
        lastname:document.getElementById("lastname").value,
        emailId:document.getElementById("emailId").value,
        password:document.getElementById("password").value,
    }

    const apiUrl = "http://localhost:3000/register";
    const resultElement = document.getElementById("api-result");
    resultElement.textContent = "Submitting...";
    console.info(`API request: POST ${apiUrl}`);

    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userdata)
        });
        const result = await response.json();

        console.info("API response:", { status: response.status, body: result });
        resultElement.textContent = result.message || `Request failed (${response.status}).`;
        resultElement.dataset.state = response.ok ? "success" : "error";
    } catch (error) {
        console.error("API request failed:", error);
        resultElement.textContent = "Could not reach the API. Check that the server is running.";
        resultElement.dataset.state = "error";
    }

    return false;
}