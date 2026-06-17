// Initialize AOS Animation Library
AOS.init({
    duration: 1000, // Duration of animation in ms
    once: true,     // Whether animation should happen only once while scrolling down
    offset: 100     // Offset (in px) from the original trigger point
});

// --- Mobile Navigation Toggle ---
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
    
    // Swap the symbol between ☰ (Menu) and ✕ (Close)
    if (nav.classList.contains('nav-active')) {
        burger.innerHTML = '&#10005;'; // The X symbol
    } else {
        burger.innerHTML = '&#9776;';  // The ☰ symbol
    }
});

// Close mobile menu when a link is clicked and reset the symbol
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
        burger.innerHTML = '&#9776;'; // Reset back to the ☰ symbol
    });
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('nav-active');
    });
});

// Client-Side Form Validation
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMsg = document.getElementById('success-msg');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    
    let isValid = true;

    // Validate Name
    if (nameInput.value.trim() === '') {
        setError(nameInput, 'Name is required');
        isValid = false;
    } else {
        setSuccess(nameInput);
    }

    // Validate Email
    if (emailInput.value.trim() === '') {
        setError(emailInput, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
        setError(emailInput, 'Provide a valid email address');
        isValid = false;
    } else {
        setSuccess(emailInput);
    }

    // Validate Message
    if (messageInput.value.trim() === '') {
        setError(messageInput, 'Message cannot be empty');
        isValid = false;
    } else {
        setSuccess(messageInput);
    }

    // If all fields are valid, simulate sending
    if (isValid) {
        successMsg.innerText = 'Thank you! Your message has been sent.';
        form.reset();
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMsg.innerText = '';
        }, 5000);
    }
});

// Helper functions for validation
function setError(input, message) {
    const inputGroup = input.parentElement;
    const errorDisplay = inputGroup.querySelector('.error-msg');
    errorDisplay.innerText = message;
    input.style.border = '1px solid #ef4444';
}

function setSuccess(input) {
    const inputGroup = input.parentElement;
    const errorDisplay = inputGroup.querySelector('.error-msg');
    errorDisplay.innerText = '';
    input.style.border = '1px solid #22c55e';
}

function isValidEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}
// --- Custom Animated Mouse Cursor ---
// --- Smooth Physics-Based Moving Dot Cursor ---
const customCursor = document.querySelector('.custom-cursor');

let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

// Track real physical mouse coordinates
window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});

// Animation Loop (Runs dynamically every frame)
function updateCursorPosition() {
    // Lerp Formula: current position approaches target position by 15% every frame
    // Lower the 0.15 value for a slower, floatier trail; increase it for a tighter follow.
    currentX += (targetX - currentX) * 0.15;
    currentY += (targetY - currentY) * 0.15;

    if (customCursor) {
        customCursor.style.left = `${currentX}px`;
        customCursor.style.top = `${currentY}px`;
    }

    requestAnimationFrame(updateCursorPosition);
}
// Start the animation loop
updateCursorPosition();

// --- Interactive Cursor States ---

// Click Shrink & Glow effect
window.addEventListener('mousedown', () => {
    if (customCursor) customCursor.classList.add('clicking');
});
window.addEventListener('mouseup', () => {
    if (customCursor) customCursor.classList.remove('clicking');
});

// Add expansions when hovering over clickable links/buttons
document.querySelectorAll('a, button, .burger, .skill-card, .edu-card, .project-card').forEach(element => {
    element.addEventListener('mouseenter', () => {
        if (customCursor) customCursor.classList.add('hovering');
    });
    element.addEventListener('mouseleave', () => {
        if (customCursor) customCursor.classList.remove('hovering');
    });
});
// --- Dual Typing Animation ---
const typingText = document.getElementById("typing-text");
const phrases = ["Duggempudi Manikanta Reddy", "a Full Stack Developer"];
let phraseIndex = 0;
let characterIndex = 0;
let isDeletingPhrase = false;

function playTypingEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeletingPhrase) {
        // Erase character
        typingText.textContent = currentPhrase.substring(0, characterIndex - 1);
        characterIndex--;
    } else {
        // Type character
        typingText.textContent = currentPhrase.substring(0, characterIndex + 1);
        characterIndex++;
    }

    // Logic handling typing states
    if (!isDeletingPhrase && characterIndex === currentPhrase.length) {
        // Pause at the end of the fully typed phrase
        isDeletingPhrase = true;
        setTimeout(playTypingEffect, 2000); 
    } else if (isDeletingPhrase && characterIndex === 0) {
        // Switch to the next phrase once erased
        isDeletingPhrase = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(playTypingEffect, 400); 
    } else {
        // Speed control: faster when backspacing
        const typingSpeed = isDeletingPhrase ? 40 : 80;
        setTimeout(playTypingEffect, typingSpeed);
    }
}

// Fire up the animation as soon as the DOM loads
document.addEventListener("DOMContentLoaded", () => {
    // Check to ensure the function doesn't clash with existing setup
    if (typingText) {
        playTypingEffect();
    }
});