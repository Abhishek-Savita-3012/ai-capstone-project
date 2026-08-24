const statusElement =
  document.getElementById("status");

const detailsElement =
  document.getElementById("healthDetails");

const refreshButton =
  document.getElementById("refreshButton");

async function checkServerHealth() {
  statusElement.textContent =
    "Checking server...";

  statusElement.className =
    "status";

  detailsElement.innerHTML = "";

  try {
    const response =
      await fetch(
        `${CONFIG.API_BASE_URL}/api/health`
      );

    if (!response.ok) {
      throw new Error(
        `Server returned ${response.status}`
      );
    }

    const data =
      await response.json();

    statusElement.textContent =
      "API is online";

    statusElement.className =
      "status status-success";

    detailsElement.innerHTML = `
      <p>
        <strong>Status:</strong>
        ${data.status}
      </p>

      <p>
        <strong>Message:</strong>
        ${data.message}
      </p>

      <p>
        <strong>Environment:</strong>
        ${data.environment}
      </p>

      <p>
        <strong>Timestamp:</strong>
        ${new Date(data.timestamp).toLocaleString()}
      </p>
    `;

  } catch (error) {

    console.error(error);

    statusElement.textContent =
      "API is unavailable";

    statusElement.className =
      "status status-error";

    detailsElement.innerHTML = `
      <p>
        Unable to connect to the backend.
      </p>
    `;
  }
}

refreshButton.addEventListener(
  "click",
  checkServerHealth
);

checkServerHealth();