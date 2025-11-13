document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("reviewBtn");
  const codeInput = document.getElementById("codeInput");
  const reviewOutput = document.getElementById("reviewOutput");
  const errorBox = document.getElementById("errorBox");

  btn.addEventListener("click", async () => {
    const code = codeInput.value || "";

    setError("");
    reviewOutput.textContent = "Loading...";

    try {
      const res = await fetch("/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code })
      });

      const data = await res.json();
      console.log("Response data:", data);

      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      reviewOutput.textContent = data.review || "No feedback.";
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Error: " + err.message);
      reviewOutput.textContent = "No feedback.";
    }
  });

  function setError(message) {
    if (!message) {
      errorBox.classList.add("hidden");
      errorBox.textContent = "";
    } else {
      errorBox.classList.remove("hidden");
      errorBox.textContent = message;
    }
  }
});
