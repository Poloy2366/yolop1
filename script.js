
// Check if JavaScript is working
console.log("Portfolio website is ready!");

// Navigation click confirmation
document.querySelectorAll(".navbar nav a").forEach(function(link) {

    link.addEventListener("click", function() {
        console.log("Clicked: " + link.textContent);
    });

});

// Welcome message
console.log("Welcome to John Paul's Portfolio!");
