# Athelpax Designs - Custom Tailoring Website

**Live Demo URL**: [https://athelpax.web.app](https://athelpax.web.app)
**GitHub Repository**: [https://github.com/stont/Athelpax](https://github.com/stont/Athelpax)

---

This project is a modern, responsive, and dynamic website for Athelpax Designs, a custom tailoring business. It features a client-facing portfolio gallery and a secure, private admin panel for managing gallery content. The site is built with modern, framework-less HTML, CSS, and JavaScript, and it leverages the power of Firebase for its backend services.

## Features

- **Fully Responsive Design**: Adapts beautifully to desktops, tablets, and mobile phones.
- **Dynamic Image Gallery**: A filterable gallery to showcase different categories of work (e.g., Agbada, Gowns, Kaftans).
- **Secure Admin Panel**: A separate, password-protected administrative area (`admin.html`) to manage the gallery.
- **Content Management**: Administrators can easily upload new images and delete existing ones directly from the admin panel.
- **Firebase Backend**:
  - **Firebase Authentication**: Secures the admin panel with email and password login.
  - **Cloud Firestore**: Stores the metadata (URL, category, path) for each image in the gallery.
  - **Firebase Storage**: Hosts the actual image files.
- **Interactive Contact Forms**: Allows clients to initiate contact directly via WhatsApp.

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES Modules)
- **Backend**: Firebase
  - Firebase Authentication
  - Cloud Firestore
  - Firebase Storage
- **Development Environment**: Firebase Studio

## Project Structure

```
.
├── index.html          # The main landing page
├── gallery.html        # The public image gallery page
├── admin.html          # The private admin login and management panel
├── style.css           # Main stylesheet for the entire site
├── main.js             # JavaScript for the public-facing pages (gallery, forms)
├── admin.js            # JavaScript for the admin panel (auth, uploads, deletes)
├── blueprint.md        # Project plan and documentation
└── README.md           # This file
```

## Setup and Configuration

To run or redeploy this project, you will need to set up your own Firebase project.

1.  **Create a Firebase Project**: Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.

2.  **Get Firebase Config**: In your new project, create a new "Web App". Firebase will provide you with a `firebaseConfig` object.

3.  **Update Config Files**: Copy your `firebaseConfig` object and paste it into both `main.js` and `admin.js`, replacing the existing placeholder.

4.  **Enable Authentication**:
    - In the Firebase Console, go to **Authentication** -> **Sign-in method**.
    - Enable the **Email/Password** provider.
    - Go to the **Users** tab and add an administrator user by providing an email and password. You will use these credentials to log into `admin.html`.

5.  **Set Up Firestore**:
    - In the Firebase Console, go to **Firestore Database**.
    - Click **"Create database"**.
    - Start in **production mode**, and use the following security rules to allow public reads but restrict writes to authenticated admins:
      ```
      rules_version = '2';
      service cloud.firestore {
        match /databases/{database}/documents {
          match /gallery/{imageId} {
            allow read: if true;
            allow write: if request.auth != null;
          }
        }
      }
      ```

6.  **Set Up Firebase Storage**:
    - In the Firebase Console, go to **Storage**.
    - Click **"Get Started"** to activate the storage bucket.
    - Go to the **Rules** tab and use the following rules to only allow authenticated admins to upload/delete files:
      ```
      rules_version = '2';
      service firebase.storage {
        match /b/{bucket}/o {
          match /{allPaths=**} {
            allow read, write: if request.auth != null;
          }
        }
      }
      ```

7.  **Configure CORS for Storage**: This is a critical step to allow image uploads from the browser.
    - Go to the **Google Cloud Console**: [https://console.cloud.google.com/storage/browser](https://console.cloud.google.com/storage/browser)
    - Select your project, and click on your storage bucket (usually named `your-project-id.appspot.com`).
    - Go to the **Permissions** tab and find the **CORS** section. Click **"Edit"**.
    - Add a rule with the following:
      - **Origin**: `*`
      - **Methods**: `GET`, `POST`, `PUT`
      - **Response headers**: `Content-Type`, `Authorization`
    - Click **"Save"**.

The project should now be fully configured and operational.

---
