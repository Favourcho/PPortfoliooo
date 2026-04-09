// Smooth scroll effect
document.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simple alert for form
document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Message Sent Successfully!");
});