class SiteFooter extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        const template = document.createElement('template');
        template.innerHTML = `
            <style>
                :host {
                    display: block;
                    background-color: #333;
                    color: #FFF;
                    padding: 3rem 5% 1rem;
                }
                .footer-content {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                    margin-bottom: 2rem;
                    text-align: center;
                }
                h3 {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 1.5rem;
                    color: #FFD700;
                }
                ul {
                    list-style: none;
                    padding: 0;
                }
                a {
                    color: #FFF;
                    text-decoration: none;
                    display: block;
                    margin-bottom: 0.5rem;
                    transition: color 0.3s ease;
                }
                a:hover {
                    color: #FFD700;
                }
                .footer-bottom {
                    text-align: center;
                    border-top: 1px solid #555;
                    padding-top: 1rem;
                }
                .footer-bottom a {
                    color: #FFD700;
                }
                @media (max-width: 768px) {
                    .footer-content {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
            <footer>
                <div class="footer-content">
                    <div class="footer-about">
                        <h3>Athelpax</h3>
                        <p>Custom Fashion for Men & Women</p>
                    </div>
                    <div class="footer-links">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="about.html">About</a></li>
                            <li><a href="gallery.html">Gallery</a></li>
                            <li><a href="services.html">Services</a></li>
                            <li><a href="contact.html">Contact</a></li>
                        </ul>
                    </div>
                    <div class="footer-connect">
                        <h3>Connect</h3>
                        <a href="https://wa.me/2348037938713">WhatsApp</a>
                        <a href="https://www.instagram.com/athelpax">Instagram</a>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; <span id="current-year"></span> Athelpax. All rights reserved. | Developed ❤️ by <a href="https://stont.dev" target="_blank">Stont</a></p>
                </div>
            </footer>
        `;
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }

    connectedCallback() {
        const yearSpan = this.shadowRoot.getElementById('current-year');
        if (yearSpan) {
            yearSpan.textContent = new Date().getFullYear();
        }
    }
}

customElements.define('site-footer', SiteFooter);
