import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";
import './site-header.js';
import './site-footer.js';
import './instagram-feed.js';


// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCKHCuc4UpsCgn_r7H69GGBrWcdgLcYVUM",
    authDomain: "athelpax.firebaseapp.com",
    projectId: "athelpax",
    storageBucket: "athelpax.firebasestorage.app",
    messagingSenderId: "257245336201",
    appId: "1:257245336201:web:7e19011dbfd09fc72b6c58",
    measurementId: "G-ERHWR0ZSPZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.addEventListener('DOMContentLoaded', async () => {

    // Hero Slider
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[n].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    function stopSlideShow() {
        clearInterval(slideInterval);
    }

    if (slides.length > 0) {
        showSlide(currentSlide);
        startSlideShow();

        if(nextBtn) {
            nextBtn.addEventListener('click', () => {
                stopSlideShow();
                nextSlide();
                startSlideShow();
            });
        }

        if(prevBtn) {
            prevBtn.addEventListener('click', () => {
                stopSlideShow();
                prevSlide();
                startSlideShow();
            });
        }
    }

    // Load and display gallery images
    const galleryGrid = document.getElementById('gallery-grid-page');
    if (galleryGrid) {
        const querySnapshot = await getDocs(collection(db, "gallery"));
        querySnapshot.forEach((doc) => {
            const imageData = doc.data();
            const galleryItem = document.createElement('div');
            galleryItem.className = `gallery-item ${imageData.category}`;
            galleryItem.innerHTML = `<img src="${imageData.url}" alt="${imageData.category}">`;
            galleryGrid.appendChild(galleryItem);
        });

        // Once images are loaded, set up filtering
        setupGalleryFiltering();
    }


    // Gallery Filtering
    function setupGalleryFiltering() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-grid-page .gallery-item');

        if (filterButtons.length > 0) {
            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                    const filter = button.dataset.filter;
                    galleryItems.forEach(item => {
                        if (filter === 'all' || item.classList.contains(filter)) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        } 
                    });
                });
            });
        }
    }

    // Contact Form to WhatsApp
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value;
            const whatsappNumber = '2348037938713';
            const formattedMessage = `Hello, I'm ${name}.%0AEmail: ${email}%0APhone: ${phone}%0AI'm interested in: ${service}.%0A%0AMessage: ${message}`;
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${formattedMessage}`;
            window.open(whatsappUrl, '_blank');
            contactForm.reset();
            alert('Thank you! You will be redirected to WhatsApp.');
        });
    }

    // Design Upload to WhatsApp
    const designFileInput = document.getElementById('design-file');
    const customFileLabel = document.getElementById('custom-file-upload');
    const fileNameDisplay = document.getElementById('file-name');
    const sendDesignBtn = document.getElementById('send-design-btn');
    const pasteInstruction = document.getElementById('paste-instruction');

    if (designFileInput) {
        designFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                fileNameDisplay.textContent = file.name;
                customFileLabel.textContent = 'File Chosen';
                sendDesignBtn.style.display = 'inline-block';
                pasteInstruction.style.display = 'block';
            } else {
                fileNameDisplay.textContent = 'No file chosen';
                customFileLabel.textContent = 'Choose File';
                sendDesignBtn.style.display = 'none';
                pasteInstruction.style.display = 'none';
            }
        });

        sendDesignBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const whatsappNumber = '2348037938713';
            const message = "Hi Athelpax, I'm sending a design sample. Please see the image I'm about to paste.";
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
});
