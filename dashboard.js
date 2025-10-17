document.addEventListener('DOMContentLoaded', () => {
    const auth = firebase.auth();
    const db = firebase.firestore();
    const storage = firebase.storage();

    const logoutBtn = document.getElementById('logout-btn');
    const uploadForm = document.getElementById('upload-form');
    const imageUpload = document.getElementById('image-upload');
    const captionInput = document.getElementById('caption');
    const feedItems = document.getElementById('feed-items');

    // Check for authenticated user
    auth.onAuthStateChanged(user => {
        if (!user) {
            window.location.href = 'admin.html';
        }
    });

    // Logout
    logoutBtn.addEventListener('click', async () => {
        try {
            await auth.signOut();
            window.location.href = 'index.html';
        } catch (error) {
            console.error('Logout failed:', error);
        }
    });

    // Upload image and add to feed
    uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const file = imageUpload.files[0];
        const caption = captionInput.value;

        if (!file) return;

        const storageRef = storage.ref(`instagram_feed/${file.name}`);
        const uploadTask = storageRef.put(file);

        uploadTask.on('state_changed', 
            (snapshot) => {
                // Optional: show upload progress
            },
            (error) => {
                console.error('Upload failed:', error);
            },
            async () => {
                const downloadURL = await uploadTask.snapshot.ref.getDownloadURL();
                await db.collection('instagram_feed').add({
                    imageUrl: downloadURL,
                    caption: caption,
                    timestamp: firebase.firestore.FieldValue.serverTimestamp()
                });
                uploadForm.reset();
            }
        );
    });

    // Display feed items
    db.collection('instagram_feed').orderBy('timestamp', 'desc').onSnapshot(snapshot => {
        feedItems.innerHTML = '';
        snapshot.forEach(doc => {
            const item = doc.data();
            const itemElement = document.createElement('div');
            itemElement.classList.add('feed-item');
            itemElement.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.caption}">
                <p>${item.caption}</p>
                <button class="delete-btn" data-id="${doc.id}" data-url="${item.imageUrl}">Delete</button>
            `;
            feedItems.appendChild(itemElement);
        });

        // Add event listeners to delete buttons
        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', async (e) => {
                const docId = e.target.dataset.id;
                const imageUrl = e.target.dataset.url;

                // Delete from Firestore
                await db.collection('instagram_feed').doc(docId).delete();

                // Delete from Storage
                const imageRef = storage.refFromURL(imageUrl);
                await imageRef.delete();
            });
        });
    });
});
