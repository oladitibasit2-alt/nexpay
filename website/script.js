// ============================================
// 1. BUTTON CLICK - Fixed with null check
// ============================================
const button = document.querySelector(".started");

if (button) {
    button.addEventListener("click", function() {
        alert("Welcome to Nexpay!");
    });
} else {
    console.warn('Button with class "started" not found');
}

// ============================================
// 2. SCROLL REVEAL - Fixed and improved
// ============================================
window.addEventListener("DOMContentLoaded", () => {
    const hiddenElements = document.querySelectorAll(".hidden");

    if (hiddenElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        }, {
            threshold: 0.1, // Trigger when 10% of element is visible
            rootMargin: "0px 0px -50px 0px" // Slightly offset trigger
        });

        hiddenElements.forEach((el) => observer.observe(el));
    }
});

// ============================================
// 3. COUNTER ANIMATION - Fixed with proper scoping
// ============================================
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    // Store the target in a data attribute
    const target = Number(counter.getAttribute("data-target"));
    
    // Reset counter to 0 if it's not already
    if (!counter.innerText || counter.innerText === "0") {
        counter.innerText = "0";
    }

    const updateCounter = () => {
        const current = Number(counter.innerText);
        const increment = target / 100;

        if (current < target) {
            counter.innerText = Math.ceil(current + increment);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    };

    // Start the counter animation
    updateCounter();
});

// ============================================
// 4. TYPING EFFECT - Fixed and improved
// ============================================
const text = "Fast, Secure & Smart Payments";
let i = 0;
const typingElement = document.getElementById("typing");

function typing() {
    if (typingElement && i < text.length) {
        typingElement.innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 80); // Faster typing speed (80ms)
    }
}

// Start typing after page loads
if (typingElement) {
    typing();
} else {
    console.warn('Element with id "typing" not found');
}

// ============================================
// 5. STICKY HEADER - Fixed with performance optimization
// ============================================
const header = document.querySelector("header");

if (header) {
    // Throttle scroll events for better performance
    let ticking = false;

    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 20) {
                    header.classList.add("sticky");
                } else {
                    header.classList.remove("sticky");
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ============================================
// 6. MOBILE MENU - Fixed with null checks and improvements
// ============================================
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

if (menuBtn && nav) {
    // Toggle menu on button click
    menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        nav.classList.toggle("active");
        menuBtn.classList.toggle("active");
        
        // Update button text/icon
        if (nav.classList.contains("active")) {
            menuBtn.textContent = "✕"; // Close icon
        } else {
            menuBtn.textContent = "☰"; // Hamburger icon
        }
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (nav.classList.contains("active") && 
            !nav.contains(e.target) && 
            !menuBtn.contains(e.target)) {
            nav.classList.remove("active");
            menuBtn.classList.remove("active");
            menuBtn.textContent = "☰";
        }
    });

    // Close menu on escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && nav.classList.contains("active")) {
            nav.classList.remove("active");
            menuBtn.classList.remove("active");
            menuBtn.textContent = "☰";
        }
    });
}

// ============================================
// 7. ADDITIONAL: Smooth scroll for dropdown on mobile
// ============================================
const dropdownParents = document.querySelectorAll(".dropdown-parent");

dropdownParents.forEach(parent => {
    parent.addEventListener("click", function(e) {
        // Only on mobile (screen width <= 767px)
        if (window.innerWidth <= 767) {
            e.preventDefault();
            this.classList.toggle("active");
            
            // Toggle the dropdown visibility
            const dropdown = this.querySelector(".dropdown");
            if (dropdown) {
                dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
            }
        }
    });
});

// ============================================
// 8. FIX FOR REMAINING ISSUES
// ============================================

// Fix: If you have a commented-out function, clean it up
// Uncomment and fix if needed:

// const hidden = document.querySelectorAll(".hidden");
// 
// function revealSections() {
//     const windowHeight = window.innerHeight;
//     const revealPoint = 150;
//     
//     hidden.forEach(section => {
//         const sectionTop = section.getBoundingClientRect().top;
//         if (sectionTop < windowHeight - revealPoint) {
//             section.classList.add("active");
//         }
//     });
// }
// 
// window.addEventListener("scroll", revealSections);
// revealSections();

// ============================================
// 9. PERFORMANCE: Debounce scroll events if needed
// ============================================
// Utility function for debouncing
function debounce(func, wait = 100) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Example usage for resize events
window.addEventListener("resize", debounce(() => {
    // Do something on resize if needed
    console.log("Window resized");
}, 250));

// ============================================
// 10. CHECK: Are all elements present?
// ============================================
console.log("=== Debug Info ===");
console.log("Started button:", document.querySelector(".started") ? "✅ Found" : "❌ Not found");
console.log("Hidden elements:", document.querySelectorAll(".hidden").length);
console.log("Counters:", document.querySelectorAll(".counter").length);
console.log("Typing element:", document.getElementById("typing") ? "✅ Found" : "❌ Not found");
console.log("Header:", document.querySelector("header") ? "✅ Found" : "❌ Not found");
console.log("Menu button:", document.querySelector(".menu-btn") ? "✅ Found" : "❌ Not found");
console.log("Nav:", document.querySelector("nav") ? "✅ Found" : "❌ Not found");