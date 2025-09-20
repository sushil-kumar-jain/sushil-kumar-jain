document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  fetch("https://script.google.com/macros/s/AKfycbz7sH2THRP54vVpBX63Rh_yRG_Ma2HveaIM6_9j5WrzaMQTpa4dpV7KljPEEZIfRivzoQ/exec", {
    method: "POST",
    body: formData
  })
    .then(response => response.text()) // fetch as text since GAS returns text/plain
    .then(text => {
      let res = {};
      try {
        res = JSON.parse(text);
      } catch {
        throw new Error("Invalid JSON response");
      }

      const flash = document.getElementById("flash-message");
      flash.innerText = res.message;
      flash.style.color = res.success ? "green" : "red";
      if (res.success) form.reset();
    })
    .catch(err => {
      document.getElementById("flash-message").innerText = "Error sending message.";
      console.error("Send error:", err);
    });
});