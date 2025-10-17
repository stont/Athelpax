# Athelpax Fashion House - Website Blueprint

## Project Overview

**Purpose:** To create a 5-page, mobile-friendly website for Athelpax, a custom fashion house, to establish an online presence, showcase their work, and facilitate customer contact primarily through WhatsApp.

**Key Features:**
- Responsive design for mobile, tablet, and desktop.
- Modern and elegant aesthetic with a component-based architecture for maintainability.
- Clear navigation and user flow.
- Prominent WhatsApp integration for lead generation.
- A filterable portfolio of the brand's work.
- A feature to allow clients to share design samples.
- A dynamic Instagram feed to showcase recent work, manageable via a secure admin panel.

---

## Website Structure & Style

### Architecture
-   **Web Components:** The site uses modern Web Components to create a modular and easily maintainable structure. Key components include `<site-header>`, `<site-footer>`, and `<instagram-feed>`.
-   **ES Modules:** JavaScript is organized into modules for clarity and dependency management.
-   **Backend:** Firebase is used for authentication (Firebase Auth), database (Firestore), and file storage (Firebase Storage) to power the admin panel.

### Reusable Components
1.  **`<site-header>`:** Contains the logo, primary navigation, and WhatsApp call-to-action button. Includes the logic for the responsive hamburger menu.
2.  **`<site-footer>`:** Contains quick links, social connections, and the copyright notice. It **automatically displays the current year**.
3.  **`<instagram-feed>`:** A dynamic, self-contained component that fetches and displays the latest 8 images from the `instagram_feed` collection in Firestore. It features a modern, responsive grid layout with hover effects and a direct link to the brand's Instagram profile.

### Design
-   **Color Palette:**
    -   **Primary:** Deep Navy (`#0A0A23`)
    -   **Secondary:** Gold (`#FFD700`)
    -   **Accent/CTA:** Vibrant Gold (`#FFD700`) and WhatsApp Green (`#25D366`)
    -   **Neutral:** White (`#FFFFFF`) and Light Gray (`#F4F4F4`) for backgrounds.
-   **Typography:**
    -   **Headings:** Cormorant Garamond (elegant serif)
    -   **Body:** Poppins (clean sans-serif)
-   **Visual Style:** Clean, modern, and elegant with high-quality imagery and ample whitespace.

---

## Development Log & Current Task

### Phase 1: Core Site & Static Pages (Complete)
- Built the main HTML structure for all 5 pages (`index`, `about`, `services`, `gallery`, `contact`).
- Implemented the `<site-header>` and `<site-footer>` web components.
- Styled all pages according to the design specification, ensuring full mobile responsiveness.
- Integrated WhatsApp CTAs and a functional contact form.

### Phase 2: Instagram Feed & Admin Panel (Complete)
- **Instagram Feed UI:**
    - Created the `<instagram-feed>` web component.
    - Integrated it into all pages before the footer.
- **Admin Panel Foundation:**
    - Integrated the Firebase SDK into the project and configured it via `firebase-config.js`.
    - Created the admin login page (`admin.html`) with authentication logic in `admin.js`.
    - Built the admin dashboard (`dashboard.html` and `dashboard.js`) to serve as the main interface for content management.
- **Content & Image Management:**
    - Configured Firestore to store Instagram feed data.
    - Set up Firebase Storage for image uploads.
    - Implemented the dashboard functionality to allow authenticated users to:
        - Upload new images to the Instagram feed.
        - Add captions to images.
        - View all feed items in a preview grid.
        - Delete items from the feed (which also removes the image from Firebase Storage).

### Next Steps
- The core functionality requested is complete. The next logical steps would be to further enhance the admin panel to manage other site content (like text on the 'About' or 'Services' pages) or to add more client-requested features. The project is now in a stable and extensible state.