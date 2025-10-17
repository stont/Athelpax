class InstagramFeed extends HTMLElement {
    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.fetchInstagramFeed();
    }

    fetchInstagramFeed() {
        // Check if firebase is initialized
        const firebaseCheck = setInterval(() => {
            if (window.firebase && window.firebase.firestore) {
                clearInterval(firebaseCheck);
                const db = firebase.firestore();
                db.collection('instagram_feed').orderBy('timestamp', 'desc').limit(8).onSnapshot(snapshot => {
                    const feedContainer = this.shadow.querySelector('.feed-container');
                    if (!feedContainer) return;
                    feedContainer.innerHTML = ''; // Clear previous content
                    snapshot.forEach(doc => {
                        const item = doc.data();
                        const feedItem = document.createElement('div');
                        feedItem.classList.add('feed-item');
                        feedItem.innerHTML = `
                            <a href="${item.imageUrl}" target="_blank" rel="noopener noreferrer">
                                <img src="${item.imageUrl}" alt="${item.caption || 'Instagram post'}">
                                <div class="overlay">
                                    <p class="caption">${item.caption || ''}</p>
                                </div>
                            </a>
                        `;
                        feedContainer.appendChild(feedItem);
                    });
                });
            } else {
                console.log("Firebase not ready...")
            }
        }, 100);
    }

    render() {
        this.shadow.innerHTML = `
            <style>
                .instagram-feed {
                    padding: 4rem 5%;
                    text-align: center;
                    background-color: #fdfdfd;
                }
                .instagram-feed h2 {
                    font-family: 'Cormorant Garamond', serif;
                    font-size: 2.8rem;
                    margin-bottom: 2.5rem;
                    color: #2c2c2c;
                    font-weight: 700;
                }
                .feed-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: 1.5rem;
                }
                .feed-item {
                    position: relative;
                    overflow: hidden;
                    border-radius: 12px;
                    box-shadow: 0 8px 25px rgba(0,0,0,0.08);
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                    cursor: pointer;
                    aspect-ratio: 1 / 1;
                }
                .feed-item:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 12px 35px rgba(0,0,0,0.12);
                }
                .feed-item img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.4s ease;
                }
                .feed-item:hover img {
                    transform: scale(1.1);
                }
                .feed-item .overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
                    display: flex;
                    align-items: flex-end;
                    opacity: 0;
                    transition: opacity 0.4s ease;
                }
                .feed-item:hover .overlay {
                    opacity: 1;
                }
                .feed-item .caption {
                    color: #fff;
                    padding: 1rem;
                    font-size: 0.95rem;
                    text-align: left;
                    transform: translateY(10px);
                    transition: transform 0.3s ease 0.1s;
                    width: 100%;
                }
                .feed-item:hover .caption {
                    transform: translateY(0);
                }
                .feed-item a {
                    text-decoration: none;
                }
                .follow-btn {
                    margin-top: 3rem;
                    display: inline-block;
                    padding: 1rem 2.5rem;
                    background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
                    color: white;
                    text-decoration: none;
                    font-weight: 600;
                    border-radius: 8px;
                    transition: transform 0.3s, box-shadow 0.3s;
                    font-family: 'Poppins', sans-serif;
                    box-shadow: 0 4px 15px rgba(220, 39, 67, 0.4);
                }
                .follow-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 7px 20px rgba(220, 39, 67, 0.6);
                }
            </style>
            <section class="instagram-feed">
                <h2>Follow Our Journey on Instagram</h2>
                <div class="feed-container">
                    <!-- Images will be loaded here -->
                </div>
                <a href="https://www.instagram.com/athelpax/" target="_blank" rel="noopener noreferrer" class="follow-btn">Follow @athelpax</a>
            </section>
        `;
    }
}

customElements.define('instagram-feed', InstagramFeed);
