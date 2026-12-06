/* =========================================================
   VISIONSTOCK
   FULL FRONT-END JAVASCRIPT
========================================================= */


/* =========================================================
   CONTENT DATABASE
========================================================= */

const contentData = [

    {
        id: 1,
        title: "Beautiful Photography",
        type: "Photos",
        category: "Nature",
        description: "High-quality photography for creative projects.",
        image: "assets/photo.jpg"
    },

    {
        id: 2,
        title: "Creative Office",
        type: "Videos",
        category: "Business",
        description: "Modern creative workspace footage.",
        video: "assets/video.mp4"
    },

    {
        id: 3,
        title: "Nature Collection",
        type: "Photos",
        category: "Nature",
        description: "Beautiful landscapes and natural environments.",
        image: "assets/nature.jpg"
    },

    {
        id: 4,
        title: "Modern Workspace",
        type: "Photos",
        category: "Business",
        description: "Creative workspaces and modern environments.",
        image: "assets/workspace.jpg"
    },

    {
        id: 5,
        title: "Technology Collection",
        type: "Illustrations",
        category: "Technology",
        description: "Creative technology visuals and digital concepts.",
        image: "assets/tech.jpg"
    },

    {
        id: 6,
        title: "Travel Collection",
        type: "Photos",
        category: "Travel",
        description: "Inspiring photography from around the world.",
        image: "assets/travel.jpg"
    },

    {
        id: 7,
        title: "Education Collection",
        type: "Photos",
        category: "Education",
        description: "Visual content for learning, schools and education.",
        image: "assets/education.jpg"
    },

    {
        id: 8,
        title: "Sports Collection",
        type: "Photos",
        category: "Sports",
        description: "Dynamic sports photography and creative visuals.",
        image: "assets/sports.jpg"
    },

    {
        id: 9,
        title: "Food Collection",
        type: "Photos",
        category: "Food",
        description: "Modern food and culinary photography.",
        image: "assets/food.jpg"
    },

    {
        id: 10,
        title: "Fashion Collection",
        type: "Photos",
        category: "Fashion",
        description: "Modern fashion, style and lifestyle photography.",
        image: "assets/fashion.jpg"
    },

    {
        id: 11,
        title: "Architecture Collection",
        type: "Photos",
        category: "Architecture",
        description: "Modern buildings and architectural photography.",
        image: "assets/architecture.jpg"
    },

    {
        id: 12,
        title: "Vector Collection",
        type: "Vectors",
        category: "Technology",
        description: "Modern vector concepts for digital and creative projects.",
        image: "assets/vector.jpg"
    },

    {
        id: 13,
        title: "Illustration Collection",
        type: "Illustrations",
        category: "Lifestyle",
        description: "Creative illustrations for modern visual projects.",
        image: "assets/illustration.jpg"
    },

    {
        id: 14,
        title: "Lifestyle Collection",
        type: "Photos",
        category: "Lifestyle",
        description: "Authentic lifestyle photography and creative moments.",
        image: "assets/lifestyle.jpg"
    }

];


/* =========================================================
   STATE
========================================================= */

let favorites =
    JSON.parse(
        localStorage.getItem("visionstockFavorites")
    ) || [];

let currentPreviewId = null;

let authMode = "signin";


/* =========================================================
   PAGE INITIALIZATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initializeGallery();

        initializeSearch();

        initializeGalleryFilters();

        initializeCategories();

        initializeFavorites();

        initializePreview();

        initializeAuth();

        initializeMobileMenu();

        initializeNavigation();

        initializePricing();

        initializeHeader();

        initializeKeyboardShortcuts();

        initializeDynamicText();

        renderFavorites();

    }
);


/* =========================================================
   GALLERY
========================================================= */

function initializeGallery() {

    renderGallery(contentData);

}


/* =========================================================
   RENDER GALLERY
========================================================= */

function renderGallery(items) {

    const gallery =
        document.getElementById(
            "galleryGrid"
        );

    if (!gallery) {
        return;
    }


    gallery.innerHTML = "";


    if (items.length === 0) {

        gallery.innerHTML = `

            <div class="no-results">

                <div class="no-results-icon">
                    🔍
                </div>

                <h3>
                    No content found
                </h3>

                <p>
                    Try another search term or filter.
                </p>

            </div>

        `;

        return;
    }


    items.forEach(
        (item, index) => {

            const card =
                createGalleryCard(
                    item,
                    index
                );

            gallery.appendChild(card);

        }
    );

}


/* =========================================================
   CREATE GALLERY CARD
========================================================= */

function createGalleryCard(
    item,
    index = 0
) {

    const card =
        document.createElement("article");


    card.className =
        "gallery-card";


    card.style.animationDelay =
        `${index * 0.05}s`;


    const isFavorite =
        favorites.includes(item.id);


    let mediaHTML = "";


    if (item.image) {

        mediaHTML = `

            <img
                src="${item.image}"
                alt="${item.title}"
                loading="lazy"
            >

        `;

    }

    else if (item.video) {

        mediaHTML = `

            <video
                src="${item.video}"
                autoplay
                muted
                loop
                playsinline
            ></video>

        `;

    }

    else {

        mediaHTML = `

            <div
                style="
                    width:100%;
                    height:100%;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    background:
                    radial-gradient(
                        circle,
                        rgba(69,223,93,.14),
                        transparent 65%
                    );
                    color:#52e66b;
                    font-weight:bold;
                "
            >
                ${item.type}
            </div>

        `;

    }


    card.innerHTML = `

        <div class="gallery-media">
            ${mediaHTML}
        </div>


        <div class="gallery-actions">

            <button
                class="gallery-action favorite
                ${isFavorite ? "active" : ""}"
                data-id="${item.id}"
                title="Favorite"
            >
                ${isFavorite ? "♥" : "♡"}
            </button>

        </div>


        <div class="gallery-content">

            <span class="gallery-type">
                ${item.type}
            </span>

            <h3>
                ${item.title}
            </h3>

            <p>
                ${item.description}
            </p>

        </div>


        <button
            class="gallery-view"
            data-id="${item.id}"
        >
            View content
        </button>

    `;


    return card;

}


/* =========================================================
   SEARCH
========================================================= */

function initializeSearch() {

    const input =
        document.getElementById(
            "searchInput"
        );

    const filter =
        document.getElementById(
            "searchFilter"
        );

    const button =
        document.getElementById(
            "searchButton"
        );


    if (!input) {
        return;
    }


    input.addEventListener(
        "input",
        () => {

            performSearch();

        }
    );


    input.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                event.preventDefault();

                performSearch();

                document
                    .getElementById("gallery")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }

        }
    );


    filter?.addEventListener(
        "change",
        performSearch
    );


    button?.addEventListener(
        "click",
        () => {

            performSearch();

            document
                .getElementById("gallery")
                ?.scrollIntoView({
                    behavior: "smooth"
                });

        }
    );

}


/* =========================================================
   PERFORM SEARCH
========================================================= */

function performSearch() {

    const input =
        document.getElementById(
            "searchInput"
        );

    const filter =
        document.getElementById(
            "searchFilter"
        );


    const query =
        input.value
            .trim()
            .toLowerCase();


    const type =
        filter.value;


    const results =
        contentData.filter(
            item => {

                const matchesType =
                    type === "All content" ||
                    item.type === type;


                const searchableText = [

                    item.title,

                    item.category,

                    item.description,

                    item.type

                ]
                    .join(" ")
                    .toLowerCase();


                const matchesSearch =
                    query === "" ||
                    searchableText.includes(query);


                return (
                    matchesType &&
                    matchesSearch
                );

            }
        );


    updateGalleryFilterButtons(
        type
    );


    renderGallery(results);

}


/* =========================================================
   GALLERY FILTERS
========================================================= */

function initializeGalleryFilters() {

    document
        .querySelectorAll(
            ".gallery-filter"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const type =
                        button.dataset.filter;


                    document
                        .getElementById(
                            "searchFilter"
                        )
                        .value = type;


                    document
                        .getElementById(
                            "searchInput"
                        )
                        .value = "";


                    updateGalleryFilterButtons(
                        type
                    );


                    const results =
                        type === "All content"
                            ? contentData
                            : contentData.filter(
                                item =>
                                    item.type === type
                            );


                    renderGallery(results);

                }
            );

        });

}


/* =========================================================
   UPDATE FILTER BUTTONS
========================================================= */

function updateGalleryFilterButtons(
    activeType
) {

    document
        .querySelectorAll(
            ".gallery-filter"
        )
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === activeType
            );

        });

}


/* =========================================================
   CATEGORIES
========================================================= */

function initializeCategories() {

    document
        .querySelectorAll(
            ".category-list button"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const category =
                        button.dataset.category;


                    const results =
                        contentData.filter(
                            item =>
                                item.category
                                    .toLowerCase() ===
                                category.toLowerCase()
                        );


                    document
                        .getElementById(
                            "searchInput"
                        )
                        .value = category;


                    document
                        .getElementById(
                            "searchFilter"
                        )
                        .value = "All content";


                    updateGalleryFilterButtons(
                        "All content"
                    );


                    renderGallery(results);


                    document
                        .getElementById(
                            "gallery"
                        )
                        ?.scrollIntoView({
                            behavior: "smooth"
                        });


                    showNotification(
                        `${category} collection opened.`
                    );

                }
            );

        });

}


/* =========================================================
   FAVORITES
========================================================= */

function initializeFavorites() {

    document.addEventListener(
        "click",
        event => {

            const button =
                event.target.closest(
                    ".favorite"
                );


            if (!button) {
                return;
            }


            const id =
                Number(
                    button.dataset.id
                );


            toggleFavorite(id);

        }
    );

}


/* =========================================================
   TOGGLE FAVORITE
========================================================= */

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites =
            favorites.filter(
                favoriteId =>
                    favoriteId !== id
            );


        showNotification(
            "Removed from favorites."
        );

    }

    else {

        favorites.push(id);

        showNotification(
            "Added to favorites ♥"
        );

    }


    localStorage.setItem(
        "visionstockFavorites",
        JSON.stringify(favorites)
    );


    refreshCurrentGallery();

    renderFavorites();

    updatePreviewFavorite();

}


/* =========================================================
   REFRESH CURRENT GALLERY
========================================================= */

function refreshCurrentGallery() {

    const input =
        document.getElementById(
            "searchInput"
        );

    const filter =
        document.getElementById(
            "searchFilter"
        );


    if (!input || !filter) {
        return;
    }


    const query =
        input.value
            .trim()
            .toLowerCase();


    const type =
        filter.value;


    const results =
        contentData.filter(
            item => {

                const matchesType =
                    type === "All content" ||
                    item.type === type;


                const text =
                    `${item.title}
                    ${item.category}
                    ${item.description}
                    ${item.type}`
                        .toLowerCase();


                return (
                    matchesType &&
                    (
                        query === "" ||
                        text.includes(query)
                    )
                );

            }
        );


    renderGallery(results);

}


/* =========================================================
   RENDER FAVORITES
========================================================= */

function renderFavorites() {

    const container =
        document.getElementById(
            "favoritesGrid"
        );


    if (!container) {
        return;
    }


    const saved =
        contentData.filter(
            item =>
                favorites.includes(item.id)
        );


    if (saved.length === 0) {

        container.innerHTML = `

            <div class="empty-favorites">

                <div class="empty-icon">
                    ♡
                </div>

                <h3>
                    No favorites yet
                </h3>

                <p>
                    Tap the heart on any content
                    to save it here.
                </p>

            </div>

        `;

        return;
    }


    container.innerHTML = "";


    saved.forEach(
        (item, index) => {

            container.appendChild(
                createGalleryCard(
                    item,
                    index
                )
            );

        }
    );

}


/* =========================================================
   PREVIEW SYSTEM
========================================================= */

function initializePreview() {

    const modal =
        document.getElementById(
            "previewModal"
        );


    const close =
        document.getElementById(
            "modalClose"
        );


    document.addEventListener(
        "click",
        event => {

            const viewButton =
                event.target.closest(
                    ".gallery-view"
                );


            if (!viewButton) {
                return;
            }


            const id =
                Number(
                    viewButton.dataset.id
                );


            openPreview(id);

        }
    );


    close?.addEventListener(
        "click",
        closePreview
    );


    modal
        ?.querySelector(".modal-backdrop")
        ?.addEventListener(
            "click",
            closePreview
        );


    document
        .getElementById(
            "previewFavorite"
        )
        ?.addEventListener(
            "click",
            () => {

                if (
                    currentPreviewId !== null
                ) {

                    toggleFavorite(
                        currentPreviewId
                    );

                }

            }
        );


    document
        .getElementById(
            "previewDownload"
        )
        ?.addEventListener(
            "click",
            downloadCurrentPreview
        );

}


/* =========================================================
   OPEN PREVIEW
========================================================= */

function openPreview(id) {

    const item =
        contentData.find(
            content =>
                content.id === id
        );


    if (!item) {
        return;
    }


    currentPreviewId = id;


    const modal =
        document.getElementById(
            "previewModal"
        );


    const media =
        document.getElementById(
            "previewMedia"
        );


    document.getElementById(
        "previewTitle"
    ).textContent =
        item.title;


    document.getElementById(
        "previewType"
    ).textContent =
        `${item.type} • ${item.category}`;


    document.getElementById(
        "previewDescription"
    ).textContent =
        item.description;


    if (item.image) {

        media.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.title}"
            >

        `;

    }

    else if (item.video) {

        media.innerHTML = `

            <video
                src="${item.video}"
                controls
                autoplay
                muted
                playsinline
            ></video>

        `;

    }

    else {

        media.innerHTML = `

            <div
                style="
                    width:100%;
                    height:100%;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    color:#52e66b;
                    font-size:25px;
                    font-weight:bold;
                "
            >
                ${item.type}
            </div>

        `;

    }


    updatePreviewFavorite();


    modal.classList.add("open");

    document.body.classList.add(
        "modal-open"
    );

}


/* =========================================================
   CLOSE PREVIEW
========================================================= */

function closePreview() {

    const modal =
        document.getElementById(
            "previewModal"
        );


    modal.classList.remove("open");

    document.body.classList.remove(
        "modal-open"
    );


    document.getElementById(
        "previewMedia"
    ).innerHTML = "";


    currentPreviewId = null;

}


/* =========================================================
   PREVIEW FAVORITE
========================================================= */

function updatePreviewFavorite() {

    if (currentPreviewId === null) {
        return;
    }


    const button =
        document.getElementById(
            "previewFavorite"
        );


    const active =
        favorites.includes(
            currentPreviewId
        );


    button.textContent =
        active ? "♥" : "♡";


    button.classList.toggle(
        "active",
        active
    );

}


/* =========================================================
   DOWNLOAD
========================================================= */

function downloadCurrentPreview() {

    if (currentPreviewId === null) {
        return;
    }


    const item =
        contentData.find(
            content =>
                content.id === currentPreviewId
        );


    if (!item) {
        return;
    }


    downloadItem(item);

}


/* =========================================================
   DOWNLOAD ITEM
========================================================= */

function downloadItem(item) {

    const file =
        item.image || item.video;


    if (!file) {

        showNotification(
            "This demo item has no downloadable asset yet."
        );

        return;

    }


    const link =
        document.createElement("a");


    link.href = file;


    link.download =
        file.split("/").pop();


    document.body.appendChild(link);

    link.click();

    link.remove();


    showNotification(
        `${item.title} download started.`
    );

}


/* =========================================================
   AUTHENTICATION UI
========================================================= */

function initializeAuth() {

    const authModal =
        document.getElementById(
            "authModal"
        );


    document
        .getElementById(
            "signInButton"
        )
        ?.addEventListener(
            "click",
            () => {

                openAuth("signin");

            }
        );


    document
        .getElementById(
            "joinButton"
        )
        ?.addEventListener(
            "click",
            () => {

                openAuth("join");

            }
        );


    document
        .getElementById(
            "authClose"
        )
        ?.addEventListener(
            "click",
            closeAuth
        );


    authModal
        ?.querySelector(".modal-backdrop")
        ?.addEventListener(
            "click",
            closeAuth
        );


    document
        .getElementById(
            "authSwitch"
        )
        ?.addEventListener(
            "click",
            () => {

                openAuth(
                    authMode === "signin"
                        ? "join"
                        : "signin"
                );

            }
        );


    document
        .getElementById(
            "authForm"
        )
        ?.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const email =
                    document.getElementById(
                        "authEmail"
                    ).value;


                closeAuth();


                showNotification(
                    authMode === "signin"
                        ? `Welcome back, ${email}`
                        : `Account created for ${email}`
                );

            }
        );

}


/* =========================================================
   OPEN AUTH
========================================================= */

function openAuth(mode) {

    authMode = mode;


    const modal =
        document.getElementById(
            "authModal"
        );


    const title =
        document.getElementById(
            "authTitle"
        );


    const subtitle =
        document.getElementById(
            "authSubtitle"
        );


    const switchText =
        document.getElementById(
            "authSwitchText"
        );


    const switchButton =
        document.getElementById(
            "authSwitch"
        );


    if (mode === "signin") {

        title.textContent =
            "Welcome back";

        subtitle.textContent =
            "Sign in to continue creating.";

        switchText.textContent =
            "Don't have an account?";

        switchButton.textContent =
            "Join VisionStock";

    }

    else {

        title.textContent =
            "Create your account";

        subtitle.textContent =
            "Start exploring VisionStock.";

        switchText.textContent =
            "Already have an account?";

        switchButton.textContent =
            "Sign in";

    }


    modal.classList.add("open");

    document.body.classList.add(
        "modal-open"
    );

}


/* =========================================================
   CLOSE AUTH
========================================================= */

function closeAuth() {

    document
        .getElementById(
            "authModal"
        )
        .classList.remove("open");


    document.body.classList.remove(
        "modal-open"
    );

}


/* =========================================================
   MOBILE MENU
========================================================= */

function initializeMobileMenu() {

    const menu =
        document.getElementById(
            "mobileMenu"
        );


    document
        .getElementById(
            "menuButton"
        )
        ?.addEventListener(
            "click",
            () => {

                menu.classList.add("open");

            }
        );


    document
        .getElementById(
            "mobileClose"
        )
        ?.addEventListener(
            "click",
            () => {

                menu.classList.remove("open");

            }
        );


    menu
        ?.querySelectorAll("a")
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    menu.classList.remove(
                        "open"
                    );

                }
            );

        });


    document
        .getElementById(
            "mobileSignIn"
        )
        ?.addEventListener(
            "click",
            () => {

                menu.classList.remove(
                    "open"
                );

                openAuth("signin");

            }
        );


    document
        .getElementById(
            "mobileJoin"
        )
        ?.addEventListener(
            "click",
            () => {

                menu.classList.remove(
                    "open"
                );

                openAuth("join");

            }
        );

}


/* =========================================================
   DESKTOP NAVIGATION
========================================================= */

function initializeNavigation() {

    document
        .querySelectorAll(
            ".desktop-nav a[data-type]"
        )
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    event.preventDefault();


                    const type =
                        link.dataset.type;


                    document
                        .getElementById(
                            "searchFilter"
                        )
                        .value = type;


                    document
                        .getElementById(
                            "searchInput"
                        )
                        .value = "";


                    const results =
                        contentData.filter(
                            item =>
                                item.type === type
                        );


                    updateGalleryFilterButtons(
                        type
                    );


                    renderGallery(results);


                    document
                        .getElementById(
                            "gallery"
                        )
                        ?.scrollIntoView({
                            behavior: "smooth"
                        });

                }
            );

        });

}


/* =========================================================
   PRICING
========================================================= */

function initializePricing() {

    document
        .querySelectorAll(
            ".price-button"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const plan =
                        button.dataset.plan;


                    openAuth("join");


                    showNotification(
                        `${plan} plan selected.`
                    );

                }
            );

        });

}


/* =========================================================
   HEADER SCROLL EFFECT
========================================================= */

function initializeHeader() {

    const header =
        document.getElementById(
            "mainHeader"
        );


    window.addEventListener(
        "scroll",
        () => {

            if (
                window.scrollY > 50
            ) {

                header.classList.add(
                    "header-scrolled"
                );

            }

            else {

                header.classList.remove(
                    "header-scrolled"
                );

            }

        }
    );

}


/* =========================================================
   KEYBOARD SHORTCUTS
========================================================= */

function initializeKeyboardShortcuts() {

    document.addEventListener(
        "keydown",
        event => {


            /* CTRL + K */

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();


                const input =
                    document.getElementById(
                        "searchInput"
                    );


                input?.focus();

            }


            /* ESCAPE */

            if (
                event.key === "Escape"
            ) {

                closePreview();

                closeAuth();


                document
                    .getElementById(
                        "mobileMenu"
                    )
                    ?.classList.remove(
                        "open"
                    );

            }

        }
    );

}


/* =========================================================
   GLOBAL GALLERY CLICK HANDLER
========================================================= */

document.addEventListener(
    "click",
    event => {

        const card =
            event.target.closest(
                ".gallery-card"
            );


        if (!card) {
            return;
        }


        const view =
            event.target.closest(
                ".gallery-view"
            );


        const favorite =
            event.target.closest(
                ".favorite"
            );


        if (
            view ||
            favorite
        ) {

            return;

        }

    }
);


/* =========================================================
   NOTIFICATION
========================================================= */

let notificationTimer;


function showNotification(
    message
) {

    const notification =
        document.getElementById(
            "notification"
        );


    const text =
        document.getElementById(
            "notificationText"
        );


    if (!notification || !text) {
        return;
    }


    text.textContent = message;


    notification.classList.add(
        "show"
    );


    clearTimeout(
        notificationTimer
    );


    notificationTimer =
        setTimeout(
            () => {

                notification.classList.remove(
                    "show"
                );

            },
            3000
        );

}


/* =========================================================
   DYNAMIC VISIONSTOCK TEXT
========================================================= */

function initializeDynamicText() {

    const heroContainer =
        document.getElementById(
            "heroDynamicWord"
        );

    const libraryContainer =
        document.getElementById(
            "libraryDynamicWord"
        );


    if (
        !heroContainer &&
        !libraryContainer
    ) {
        return;
    }


    const heroWords = [

        {
            text: "to life.",
            color: "dynamic-green"
        },

        {
            text: "to create.",
            color: "dynamic-aqua"
        },

        {
            text: "to inspire.",
            color: "dynamic-violet"
        },

        {
            text: "to explore.",
            color: "dynamic-blue"
        },

        {
            text: "to discover.",
            color: "dynamic-mint"
        },

        {
            text: "to imagine.",
            color: "dynamic-green"
        }

    ];


    const libraryWords = [

        {
            text: "to create.",
            color: "dynamic-green"
        },

        {
            text: "to inspire.",
            color: "dynamic-aqua"
        },

        {
            text: "to design.",
            color: "dynamic-violet"
        },

        {
            text: "to explore.",
            color: "dynamic-blue"
        },

        {
            text: "to discover.",
            color: "dynamic-mint"
        },

        {
            text: "to imagine.",
            color: "dynamic-green"
        }

    ];


    function createAnimator(
    container,
    words,
    delay
) {

    if (
        !container ||
        !words.length
    ) {
        return;
    }

    let index = 0;

    /* Find the longest phrase */
    const longestWord =
        words.reduce(
            (longest, word) =>
                word.text.length > longest.length
                    ? word.text
                    : longest,
            ""
        );

    /* Invisible sizing element */
    const sizer =
        document.createElement("span");

    sizer.className =
        "dynamic-word dynamic-word-sizer";

    sizer.textContent =
        longestWord;

    container.innerHTML = "";

    container.appendChild(
        sizer
    );

    /* First visible word */
    let current =
        document.createElement("span");

    current.className =
        `dynamic-word active ${words[0].color} glow`;

    current.textContent =
        words[0].text;

    container.appendChild(
        current
    );


    setInterval(
        () => {

            const nextIndex =
                (index + 1) %
                words.length;

            const nextWord =
                words[nextIndex];


            const next =
                document.createElement("span");

            next.className =
                `dynamic-word ${nextWord.color} glow`;

            next.textContent =
                nextWord.text;


            container.appendChild(
                next
            );


            requestAnimationFrame(
                () => {

                    requestAnimationFrame(
                        () => {

                            current.classList.remove(
                                "active"
                            );

                            current.classList.add(
                                "exit"
                            );

                            next.classList.add(
                                "active"
                            );

                        }
                    );

                }
            );


            setTimeout(
                () => {

                    current.remove();

                    current = next;

                    index = nextIndex;

                },
                700
            );

        },
        delay
    );

}


    createAnimator(
        heroContainer,
        heroWords,
        3600
    );


    createAnimator(
        libraryContainer,
        libraryWords,
        4700
    );

}


/* =========================================================
   CONSOLE
========================================================= */

console.log(
    "%cVISIONSTOCK",
    "font-size:25px;font-weight:900;color:#45df5d;"
);

console.log(
    "Premium creative platform initialized."
);

console.log(
    `Content library: ${contentData.length} items`
);