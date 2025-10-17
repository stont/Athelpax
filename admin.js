
// Import functions from the Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { 
    getAuth, 
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut 
} from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    getDocs, 
    deleteDoc,
    doc
} from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";
import { 
    getStorage, 
    ref, 
    uploadBytesResumable, 
    getDownloadURL,
    deleteObject
} from "https://www.gstatic.com/firebasejs/9.6.1/firebase-storage.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCKHCuc4UpsCgn_r7H69GGBrWcdgLcYVUM",
  authDomain: "athelpax.firebaseapp.com",
  projectId: "athelpax",
  storageBucket: "athelpax.firebasestorage.app",
  messagingSenderId: "257245336201",
  appId: "1:257245336201:web:7e19011dbfd09fc72b6c58",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// DOM Elements
const loginPage = document.getElementById('admin-login');
const adminPanel = document.getElementById('admin-panel');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const uploadForm = document.getElementById('upload-form');
const uploadProgress = document.getElementById('upload-progress');
const galleryPreview = document.getElementById('gallery-preview');

// --- Authentication ---

// Listen for auth state changes
onAuthStateChanged(auth, user => {
    if (user) {
        // User is logged in
        loginPage.style.display = 'none';
        adminPanel.style.display = 'block';
        loadGallery();
    } else {
        // User is logged out
        loginPage.style.display = 'block';
        adminPanel.style.display = 'none';
    }
});

// Login form submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    signInWithEmailAndPassword(auth, email, password)
        .then(userCredential => {
            // Signed in 
            loginError.textContent = '';
        })
        .catch(error => {
            loginError.textContent = error.message;
        });
});

// Logout button
logoutBtn.addEventListener('click', () => {
    signOut(auth);
});


// --- Gallery Management ---

// Load gallery images from Firestore
async function loadGallery() {
    galleryPreview.innerHTML = '';
    const querySnapshot = await getDocs(collection(db, "gallery"));
    querySnapshot.forEach((doc) => {
        const imageData = doc.data();
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item-admin';
        galleryItem.innerHTML = `
            <img src="${imageData.url}" alt="${imageData.category}">
            <button class="delete-btn" data-id="${doc.id}" data-path="${imageData.path}">Delete</button>
        `;
        galleryPreview.appendChild(galleryItem);
    });
}

// Upload form submission
uploadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const file = document.getElementById('image-file').files[0];
    const category = document.getElementById('image-category').value;

    if (!file) return;

    const storagePath = `gallery/${Date.now()}_${file.name}`;
    const storageRef = ref(storage, storagePath);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on('state_changed', 
        (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            uploadProgress.style.color = 'inherit';
            uploadProgress.textContent = 'Upload is ' + progress.toFixed(2) + '% done';
        }, 
        (error) => {
            // VITAL: Handle unsuccessful uploads and show the error code
            console.error("Upload failed:", error);
            uploadProgress.style.color = 'red';
            uploadProgress.textContent = `Upload failed. Error: ${error.code}`;
        }, 
        () => {
            // Handle successful uploads on complete
            getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
                // Save image info to Firestore
                addDoc(collection(db, "gallery"), {
                    url: downloadURL,
                    path: storagePath,
                    category: category,
                    createdAt: new Date()
                }).then(() => {
                    uploadProgress.style.color = 'green';
                    uploadProgress.textContent = 'Upload complete!';
                    uploadForm.reset();
                    loadGallery();
                    setTimeout(() => uploadProgress.textContent = '', 3000);
                }).catch(error => {
                    console.error("Error saving to Firestore: ", error);
                    uploadProgress.style.color = 'red';
                    uploadProgress.textContent = 'Error saving image data.';
                });
            });
        }
    );
});

// Delete image
galleryPreview.addEventListener('click', async (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const docId = e.target.dataset.id;
        const storagePath = e.target.dataset.path;
        
        if (confirm('Are you sure you want to delete this image?')) {
            try {
                 // 1. Delete file from Storage
                const imageRef = ref(storage, storagePath);
                await deleteObject(imageRef);

                // 2. Delete Firestore document
                await deleteDoc(doc(db, "gallery", docId));

                // 3. Reload gallery
                loadGallery();
                alert('Image deleted successfully!');
            } catch (error) {
                console.error("Error deleting image:", error);
                alert(`Failed to delete image: ${error.message}`);
            }
        }
    }
});
