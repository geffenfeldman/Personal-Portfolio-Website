document.addEventListener("DOMContentLoaded", function () {
  var button = document.getElementById("copy-email");
  if (!button) return;

  var email = "geffen.feldman@gmail.com";
  var originalText = button.textContent;

  button.addEventListener("click", function () {
    navigator.clipboard.writeText(email).then(function () {
      button.textContent = "Copied!";
    }).catch(function () {
      button.textContent = "Press Ctrl+C to copy: " + email;
    });

    setTimeout(function () {
      button.textContent = originalText;
    }, 1800);
  });
});