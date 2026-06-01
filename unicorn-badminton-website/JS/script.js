function toggleDarkMode(){
  console.log("clicked");
  document.body.classList.toggle("dark");
}

document.querySelector(".contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Message sent successfully!");
});