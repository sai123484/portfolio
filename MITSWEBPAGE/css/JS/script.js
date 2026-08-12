console.log("College website loaded successfully!");

const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Opening: " + link.textContent);
    });
});