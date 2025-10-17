class SiteHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        const template = document.createElement('template');
        template.innerHTML = `
            <style>
                :host {
                    display: block;
                    background: #FFF;
                    padding: 1rem 5%;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                    position: sticky;
                    top: 0;
                    z-index: 100;
                }
                nav {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .logo {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 2rem;
                    font-weight: 700;
                    color: #0A0A23;
                    text-decoration: none;
                }
                .nav-links {
                    list-style: none;
                    display: flex;
                    gap: 2rem;
                    margin: 0;
                    padding: 0;
                }
                .nav-links a {
                    text-decoration: none;
                    color: #333;
                    font-weight: 600;
                    transition: color 0.3s ease;
                }
                .nav-links a:hover {
                    color: #0A0A23;
                }
                .nav-logo-container {
                    display: none;
                }
                .cta-button {
                    background-color: #FFD700;
                    color: #0A0A23;
                    padding: 0.8rem 1.5rem;
                    border-radius: 5px;
                    text-decoration: none;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px -5px #FFD700;
                    border: 2px solid transparent;
                }
                .cta-button:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 6px 20px -5px #FFD700;
                }
                .cta-button.whatsapp-nav {
                    background-color: #25D366;
                    color: #FFF;
                    box-shadow: 0 4px 15px -5px #25D366;
                }
                .hamburger {
                    display: none;
                    cursor: pointer;
                }
                .hamburger span {
                    display: block;
                    width: 25px;
                    height: 3px;
                    margin: 5px 0;
                    background-color: #0A0A23;
                    transition: all 0.3s ease-in-out;
                }
                .hamburger.toggle span:nth-child(1) {
                    transform: rotate(-45deg) translate(-5px, 6px);
                }
                .hamburger.toggle span:nth-child(2) {
                    opacity: 0;
                }
                .hamburger.toggle span:nth-child(3) {
                    transform: rotate(45deg) translate(-5px, -6px);
                }
                .menu-overlay {
                    display: none;
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.5);
                    z-index: 99;
                }
                .menu-overlay.active {
                    display: block;
                }

                @media (max-width: 768px) {
                    .nav-links {
                        position: fixed;
                        top: 0;
                        right: -100%;
                        height: 100vh;
                        width: 280px;
                        background: #FFF;
                        flex-direction: column;
                        align-items: flex-start;
                        justify-content: flex-start;
                        transition: right 0.4s ease-in-out;
                        box-shadow: -5px 0 25px rgba(0,0,0,0.15);
                        padding-top: 2rem;
                        gap: 0;
                    }
                    .nav-logo-container {
                        display: block;
                        width: 100%;
                        text-align: center;
                        padding-bottom: 2rem;
                        border-bottom: 1px solid #F4F4F4;
                    }
                    .nav-logo {
                        max-width: 100px;
                    }
                    .nav-links.active {
                        right: 0;
                    }
                    .nav-links a {
                        font-size: 1.2rem;
                        padding: 1rem 2rem;
                        width: 100%;
                        box-sizing: border-box;
                    }
                    .nav-links a:hover {
                        background-color: #F4F4F4;
                    }
                    .hamburger {
                        display: block;
                        z-index: 101;
                    }
                }
            </style>
            <header>
                <nav>
                    <a href="/" class="logo">Athelpax</a>
                    <ul class="nav-links">
                        <li class="nav-logo-container"><img src="assets/image/logo.png" alt="Athelpax Logo" class="nav-logo"></li>
                        <li><a href="/">Home</a></li>
                        <li><a href="about.html">About</a></li>
                        <li><a href="gallery.html">Gallery</a></li>
                        <li><a href="services.html">Services</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                    <a href="https://wa.me/2348037938713" class="cta-button whatsapp-nav">WhatsApp</a>
                    <div class="hamburger">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </nav>
            </header>
            <div class="menu-overlay"></div>
        `;
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }

    connectedCallback() {
        const hamburger = this.shadowRoot.querySelector('.hamburger');
        const navLinks = this.shadowRoot.querySelector('.nav-links');
        const menuOverlay = this.shadowRoot.querySelector('.menu-overlay');

        if (hamburger) {
            hamburger.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                hamburger.classList.toggle('toggle');
                menuOverlay.classList.toggle('active');
            });

            menuOverlay.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('toggle');
                menuOverlay.classList.remove('active');
            });
        }
    }
}

customElements.define('site-header', SiteHeader);
