const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

// Form Validation and Feedback
const handleForm = () => {
    const form = document.getElementById('enrollForm');
    const feedback = document.getElementById('formFeedback');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        
        // Simulating a dynamic response
        feedback.style.color = "green";
        feedback.style.marginTop = "15px";
        feedback.innerText = `Thank you, ${name}. Your application has been received and a confirmation email has been sent.`;
        
        form.reset();
    });
}

// Initialize functions
navSlide();
handleForm();