/* ════════════════════════════════
   TOAST SYSTEM
════════════════════════════════ */
const toastIcons = {
    success: 'fa-circle-check',
    info: 'fa-circle-info',
    warn: 'fa-triangle-exclamation',
    error: 'fa-circle-xmark',
};
const toastTitles = {
    success: 'Success',
    info: 'Welcome',
    warn: 'Notice',
    error: 'Error',
};

function showToast(type, message, duration = 3000) {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fa-solid ${toastIcons[type]} toast-icon"></i>
        <div class="toast-body">
            <div class="toast-title">${toastTitles[type]}</div>
            <div class="toast-msg">${message}</div>
            <div class="toast-progress"></div>
        </div>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 350);
    }, duration);
}


/* ════════════════════════════════
   AUTH STATE
════════════════════════════════ */
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
let currentPlan = localStorage.getItem("currentPlan") || "free";

/* ════════════════════════════════
   MOBILE MENU
════════════════════════════════ */
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const icon = document.getElementById('menuIcon');
    const isHidden = menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !isHidden);
    icon.className = isHidden ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}


/* ════════════════════════════════
   AUTH MODAL
════════════════════════════════ */
function openAuthModal() {
    document.getElementById('authModal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.classList.add('hidden');
        document.getElementById('menuIcon').className = 'fa-solid fa-bars';
    }
}

function closeAuthModal() {
    document.getElementById('authModal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
}

function switchTab(mode) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginBtn = document.getElementById('loginTabBtn');
    const signupBtn = document.getElementById('signupTabBtn');
    const on = 'flex-1 pb-3 text-amber-400 border-b-2 border-amber-400 transition';
    const off = 'flex-1 pb-3 modal-tab-inactive transition';
    if (mode === 'login') {
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        loginBtn.className = on; signupBtn.className = off;
    } else {
        signupForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
        signupBtn.className = on; loginBtn.className = off;
    }
}

function handleAuthSubmit(event, type) {
    event.preventDefault();
    currentUser = {username: "User"};

    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    if (type === 'signup') {
        showToast('success', 'Your account has been registered.');
    } else {
        showToast('info', 'Welcome back to Naga Flix!');
    }
    updateAuthUI();
    closeAuthModal();
}

function updateAuthUI() {
    const navAuth       = document.getElementById('navAuthSection');
    const mobileNavAuth = document.getElementById('mobileNavAuthSection');

    if (currentUser) {
        if (navAuth) navAuth.innerHTML = `
            <div class="nf-profile-wrap">
                <span class="nf-profile-name">
                    ${currentUser.username || 'User'}
                </span>
                <img src="./img/image1.png" alt="Profile" class="nf-profile-img">
                <button onclick="handleLogout()" class="nf-logout-btn">
                    Log Out
                </button>
            </div>`;

        if (mobileNavAuth) mobileNavAuth.innerHTML = `
            <div class="flex flex-col items-center gap-3">
                <img src="./img/image1.png" alt="Profile"
                    class="w-16 h-16 rounded-full object-cover border-2 border-amber-400">
                <span style="font-size:13px;font-weight:600;color:var(--text-primary);">
                    ${currentUser.username || 'User'}
                </span>
                <button onclick="handleLogout()"
                    class="w-full nf-logout-btn rounded-xl py-2 font-bold text-center">
                    Log Out
                </button>
            </div>`;
    } else {
        if (navAuth) navAuth.innerHTML = `
            <button onclick="openAuthModal()" class="nf-signin-btn">
                Sign In
            </button>`;

        if (mobileNavAuth) mobileNavAuth.innerHTML = `
            <button onclick="openAuthModal(); toggleMobileMenu()"
                class="nf-signin-btn" style="width:100%;justify-content:center;">
                Sign In
            </button>`;
    }

    // Always sync plan badge separately
    updateSubscriptionUI();
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem("currentUser");
    showToast('warn', 'You have been logged out.');
    updateAuthUI();
}

function handleSearch(value) {
    console.log('Searching for:', value);
}


/* ════════════════════════════════
   DAY / NIGHT THEME
════════════════════════════════ */
let isDayMode = false;

function toggleTheme() {
    isDayMode = !isDayMode;
    document.body.classList.toggle('day-mode', isDayMode);
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    const iconMob = document.getElementById('themeIconMobile');
    const labelMob = document.getElementById('themeLabelMobile');
    if (isDayMode) {
        if (icon) icon.className = 'fa-solid fa-sun';
        if (label) label.textContent = 'Night';
        if (iconMob) iconMob.className = 'fa-solid fa-sun';
        if (labelMob) labelMob.textContent = 'Switch to Night Mode';
        showToast('info', 'Switched to Day Mode.');
    } else {
        if (icon) icon.className = 'fa-solid fa-moon';
        if (label) label.textContent = 'Day';
        if (iconMob) iconMob.className = 'fa-solid fa-moon';
        if (labelMob) labelMob.textContent = 'Switch to Day Mode';
        showToast('info', 'Switched to Night Mode.');
    }
}


/* ════════════════════════════════
   TRAILER AUTO-ROTATE
════════════════════════════════ */
const trailerData = [
    {
        title: 'scream 7', genre: 'Action / Thriller',
        year: '2025', dur: '2h 18m', rating: 'PG-13', tag: 'NEW',
        img: 'https://images.hdqwalls.com/wallpapers/scream-7-aa.jpg',
        youtubeId: 'UJrghaPJ0RY',
        desc: 'A rogue intelligence operative must stop a shadow network from triggering global chaos before time runs out.',
        cat: 'Trailer',
    },
    {
        title: 'spdier noor', genre: 'action / Drama / comedy',
        year: '2025', dur: '1h 54m', rating: 'R', tag: 'TRENDING',
        img: 'https://4kwallpapers.com/images/wallpapers/spider-noir-2026-3840x2160-24881.jpg',
        youtubeId: 'QlN1ekA7QjE',
        desc: 'In a fractured city split between humans and machines, one engineer uncovers a truth that could unite or destroy both worlds.',
        cat: 'Trailer',
    },
    {
        title: 'Avengers Secret Wars', genre: 'Adventure / Marvel',
        year: '2025', dur: '2h 05m', rating: 'PG', tag: 'EXCLUSIVE',
        img: 'https://imgix.bustle.com/uploads/image/2022/7/23/b97f5340-9906-4d90-b1f4-a4952fd996b0-secret_wars_001.jpeg',
        youtubeId: 'TcMBFSGVi1c',
        desc: 'Two strangers stranded on a remote island must navigate survival, secrets, and an unexpected connection.',
        cat: 'Trailer',
    },
    {
        title: 'One Piece', genre: 'Action-Adventure, Fantasy, Comedy-Drama',
        year: '2026', dur: '1245 ep', rating: 'A', tag: 'HOT',
        img: 'https://preview.redd.it/one-piece-volume-99-100-101-cover-in-anime-style-v0-m6c3r97t3h271.jpg?auto=webp&s=c4bfda98d9242b103c2650e11f24d6eff790ec92',
        youtubeId: '6XsEtyeEdag',
        desc: 'Monkey D. Luffy and his pirate crew sail the Grand Line in search of the legendary treasure One Piece to become King of the Pirates.',
        cat: 'Trailer',
    },
];

let trailerIndex = 0;
let trailerProgress = 0;
let trailerTimer = null;
const TRAILER_DURATION = 5000;
const TRAILER_TICK = 80;

function buildTrailerDots() {
    const wrap = document.getElementById('trailerDots');
    if (!wrap) return;
    wrap.innerHTML = trailerData.map((_, i) =>
        `<button onclick="goToTrailer(${i})"
            class="w-2 h-2 rounded-full border-none transition-all duration-300 ${i === 0 ? 'bg-amber-400 scale-125' : 'bg-zinc-600 hover:bg-zinc-400'}"
            aria-label="Trailer ${i + 1}"></button>`
    ).join('');
}

function setTrailerDot(i) {
    document.querySelectorAll('#trailerDots button').forEach((d, j) => {
        d.className = `w-2 h-2 rounded-full border-none transition-all duration-300 ${j === i ? 'bg-amber-400 scale-125' : 'bg-zinc-600 hover:bg-zinc-400'
            }`;
    });
}

function showTrailer(i) {
    const m = trailerData[i];
    const img = document.getElementById('trailerImg');
    img.style.opacity = '0';
    setTimeout(() => { img.src = m.img; img.alt = m.title; img.style.opacity = '1'; }, 250);
    document.getElementById('trailerTag').textContent = m.tag;
    document.getElementById('trailerTitle').textContent = m.title;
    document.getElementById('trailerGenre').textContent = m.genre;
    document.getElementById('trailerYear').textContent = m.year;
    document.getElementById('trailerDur').textContent = m.dur;
    document.getElementById('trailerRating').textContent = m.rating;
    setTrailerDot(i);
}

function startTrailerTimer() {
    clearInterval(trailerTimer);
    trailerProgress = 0;
    document.getElementById('trailerProgress').style.width = '0%';
    trailerTimer = setInterval(() => {
        trailerProgress += TRAILER_TICK;
        document.getElementById('trailerProgress').style.width =
            Math.min((trailerProgress / TRAILER_DURATION) * 100, 100) + '%';
        if (trailerProgress >= TRAILER_DURATION) {
            trailerIndex = (trailerIndex + 1) % trailerData.length;
            showTrailer(trailerIndex);
            trailerProgress = 0;
        }
    }, TRAILER_TICK);
}

function goToTrailer(i) {
    trailerIndex = i;
    showTrailer(i);
    startTrailerTimer();
}


/* ════════════════════════════════
   WATCH MODAL STATE
════════════════════════════════ */
let currentModalKey = null;   // unique key = title slug
let modalLiked = false;
let modalUserRating = 0;

// Persistent store: { [key]: { likes, ratings:[], comments:[] } }
// const mediaStore = {};
 let mediaStore = JSON.parse(localStorage.getItem('mediaStore')) || {};
 function saveMediaStore() {
    localStorage.setItem(
        'mediaStore',
        JSON.stringify(mediaStore)
    );
}



function getStore(key) {
    if (!mediaStore[key]) {
        mediaStore[key] = {
            likes: Math.floor(Math.random() * 400) + 20,
            ratings: [],
            comments: [],
        };
    }
    return mediaStore[key];
}

function slugify(str) {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '-');
}

// for subscription
function canAccessContent(cat) {
    if (currentPlan === "vip") return true;
    if (currentPlan === "premium") return true;

    const blockedForFree = ["Anime", "Hollywood"];
    return !blockedForFree.includes(cat);
}


/* ────────────────────────────────
   Open watch modal
──────────────────────────────── */
function openWatchModal(title, year, dur, rating, cat, youtubeId, desc) {

    if (!canAccessContent(cat)) {
    showToast("error", "This content is locked. Upgrade your plan.");
    return;
    }

    // ❌ BLOCK VIP CONTENT EXAMPLE
    if (cat === "Hollywood" && currentPlan === "free") {
        showToast("error", "Upgrade to Premium to watch this content.");
        return;
    }

    if (cat === "Anime" && currentPlan === "free") {
        showToast("warn", "Anime is available for Premium users.");
        return;
    }
    const key = slugify(title);
    // fro ContinueWatching
    saveContinueWatching({
    title,
    year,
    dur,
    rating,
    cat,
    youtubeId,
    desc
    });


    currentModalKey = key;
    const store = getStore(key);

    // Header
    document.getElementById('watchModalTitle').textContent = title;
    document.getElementById('watchModalYear').textContent = year || '—';
    document.getElementById('watchModalDur').textContent = dur || '—';
    document.getElementById('watchModalRating').textContent = rating || '—';

    // Category badge
    const badgeEl = document.getElementById('watchModalBadge');
    const bMap = { TVSeries: 'badge-tvseries', Movie: 'badge-movie', Anime: 'badge-anime', Hollywood: 'badge-hollywood' };
    badgeEl.className = `content-type-badge ${bMap[cat] || ''}`;
    badgeEl.textContent = cat || '';

    // Description
    document.getElementById('watchModalDesc').textContent = desc || 'No description available.';

    // YouTube embed — pause trailer timer
    clearInterval(trailerTimer);
    console.log("youtubeId:", youtubeId);
    document.getElementById('watchIframe').src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;

    // Like state
    modalLiked = store.likedByUser || false;
    renderLikeBtn(store);

    // Stars
    modalUserRating = store.userRating || 0;
    renderStars(modalUserRating);
    renderRatingCount(store);

    // Comments
    renderComments(store);

    // Open
    document.getElementById('watchModal').classList.add('open');
    document.body.classList.add('overflow-hidden');
    renderContinueWatching();
}

function closeWatchModal() {
    document.getElementById('watchModal').classList.remove('open');
    document.getElementById('watchIframe').src = '';
    document.body.classList.remove('overflow-hidden');
    // Resume trailer timer
    startTrailerTimer();
}

function handleWatchModalBackdrop(e) {
    if (e.target === document.getElementById('watchModal')) closeWatchModal();
}


/* ────────────────────────────────
   Like
──────────────────────────────── */
function toggleLike() {
    if (!currentModalKey) return;
    const store = getStore(currentModalKey);
    if (store.likedByUser) {
        store.likedByUser = false;
        store.likes = Math.max(0, store.likes - 1);
        showToast('warn', 'Removed from your likes.');
    } else {
        store.likedByUser = true;
        store.likes++;
        showToast('success', 'Added to your likes!');
    }
    modalLiked = store.likedByUser;
    saveMediaStore();
    renderLikeBtn(store);
    renderContentGrid(); // refresh card stats
    renderMyList();
    
}

function renderLikeBtn(store) {
    const btn = document.getElementById('watchLikeBtn');
    const cnt = document.getElementById('watchLikeCount');
    if (!btn || !cnt) return;
    cnt.textContent = store.likes;
    if (store.likedByUser) {
        btn.classList.add('liked');
        btn.innerHTML = `<i class="fa-solid fa-heart" style="color:#ef4444"></i> <span id="watchLikeCount">${store.likes}</span>`;
    } else {
        btn.classList.remove('liked');
        btn.innerHTML = `<i class="fa-regular fa-heart"></i> <span id="watchLikeCount">${store.likes}</span>`;
    }
}


/* ────────────────────────────────
   Star rating
──────────────────────────────── */
function rateStar(n) {
    if (!currentModalKey) return;
    const store = getStore(currentModalKey);
    store.userRating = n;
    modalUserRating = n;
    store.ratings.push(n);
    saveMediaStore();
    renderStars(n);
    renderRatingCount(store);
    showToast('success', `You rated this ${n} star${n > 1 ? 's' : ''}!`);
}

function renderStars(active) {
    document.querySelectorAll('.star-btn').forEach(btn => {
        const s = parseInt(btn.dataset.star);
        btn.classList.toggle('active', s <= active);
    });
}

function renderRatingCount(store) {
    const el = document.getElementById('watchRatingCount');
    if (!el) return;
    if (!store.ratings.length) { el.textContent = 'No rating yet'; return; }
    const avg = (store.ratings.reduce((a, b) => a + b, 0) / store.ratings.length).toFixed(1);
    el.textContent = `${avg} / 5  (${store.ratings.length} vote${store.ratings.length > 1 ? 's' : ''})`;
}


/* ────────────────────────────────
   Comments
──────────────────────────────── */
const guestNames = ['Somnang', 'Dara', 'Sreyla', 'Piseth', 'Borey', 'Channary', 'Virak', 'Maly', 'Kosal', 'Sothea'];
let guestIndex = 0;

function submitComment() {
    const input = document.getElementById('commentInput');
    const text = input.value.trim();
    if (!text || !currentModalKey) return;

    const store = getStore(currentModalKey);
    const userName = currentUser === 'User'
        ? 'You'
        : guestNames[guestIndex++ % guestNames.length];

    store.comments.unshift({
        user: userName,
        text,
        time: new Date().toLocaleTimeString([], {
             hour: '2-digit', 
             minute: '2-digit' 
            }),
    });

    saveMediaStore();

    input.value = '';
    renderComments(store);
    showToast('success', 'Comment posted!');
}

function renderComments(store) {
    const list = document.getElementById('commentsList');
    const cnt = document.getElementById('watchCommentCount');
    if (!list) return;
    if (cnt) cnt.textContent = store.comments.length;

    if (!store.comments.length) {
        list.innerHTML = `<p style="font-size:12px;color:var(--text-muted);text-align:center;padding:10px 0;">No comments yet. Be the first!</p>`;
        return;
    }

    list.innerHTML = store.comments.map(c => `
        <div class="comment-item">
            <div class="comment-avatar">${c.user.charAt(0).toUpperCase()}</div>
            <div class="comment-bubble">
                <div class="comment-user">${c.user}</div>
                <div class="comment-text">${c.text}</div>
                <div class="comment-time">${c.time}</div>
            </div>
        </div>
    `).join('');
}


/* ════════════════════════════════
   CATEGORY FILTER + CONTENT GRID
════════════════════════════════ */
const contentData = [

    // ── TV Series (20) ────────────────────────────────────────────────────
    { title: 'Stranger Things', cat: 'TVSeries', year: '2022', dur: '50m/ep', rating: 'TV-14', youtubeId: 'b9EkMc79ZSU', desc: 'A group of kids in Hawkins uncover supernatural secrets tied to a terrifying parallel dimension.', img: 'https://deadline.com/wp-content/uploads/2025/11/Stranger-Things-5_33a02d.jpg?w=1024' },
    { title: 'Squid Game S2', cat: 'TVSeries', year: '2024', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'oqxAJKy0ii4', desc: 'Gi-hun returns to the deadly games seeking answers and revenge against the organisation.', img: 'https://static0.colliderimages.com/wordpress/wp-content/uploads/2025/01/sg2.jpg' },
    { title: 'Breaking Bad', cat: 'TVSeries', year: '2008', dur: '47m/ep', rating: 'TV-MA', youtubeId: 'HhesaQXLuRY', desc: 'A chemistry teacher turned methamphetamine producer descends into the criminal underworld.', img: 'https://static0.colliderimages.com/wordpress/wp-content/uploads/2025/04/the-10-best-breaking-bad-characters-ranked.jpg?w=1200&h=628&fit=crop' },
    { title: 'The Last of Us', cat: 'TVSeries', year: '2023', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'uLtkt8BonwM', desc: 'A smuggler escorts a girl who may be humanity\'s last hope across a post-pandemic America.', img: 'https://backend.artreview.com/wp-content/uploads/2023/02/lastofus-2048x1000.jpg' },
    { title: 'House of the Dragon', cat: 'TVSeries', year: '2022', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'DotnJ7tTA34', desc: 'The prequel to Game of Thrones following the Targaryen civil war 200 years earlier.', img: 'https://m.media-amazon.com/images/M/MV5BZWZhMDRlZWMtN2Y5MS00MTY5LTgwMmYtOGU0MjA3NDk1NWFlXkEyXkFqcGc@._V1_.jpg' },
    { title: 'Wednesday', cat: 'TVSeries', year: '2022', dur: '50m/ep', rating: 'TV-14', youtubeId: 'Di310WS63oM', desc: 'Wednesday Addams investigates a murder mystery at Nevermore Academy while mastering her psychic powers.', img: 'https://editorial.rottentomatoes.com/wp-content/uploads/2025/08/Wednesday_S2_Reviews1.jpg?w=700' },
    { title: 'The Witcher', cat: 'TVSeries', year: '2019', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'ndl1W4ltcmg', desc: 'Geralt of Rivia, a mutated monster-hunter, struggles to find his place in a world where people prove more wicked than beasts.', img: 'https://www.whats-on-netflix.com/wp-content/uploads/2025/09/the-witcher-season-4-release-date-and-first-looks-released.jpg' },
    { title: 'Dark', cat: 'TVSeries', year: '2017', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'rrwycJ08PSA', desc: 'A time travel conspiracy spanning several generations unravels in the German town of Winden.', img: 'https://variety.com/wp-content/uploads/2018/04/the-dark.jpg' },
    { title: 'Game of Thrones', cat: 'TVSeries', year: '2011', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'bjqEWgDVPe0', desc: 'Noble families wage war to sit on the Iron Throne while an ancient enemy rises beyond the Wall.', img: 'https://i.ytimg.com/vi/xpGP5a4sAr8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA2L3ETPJP8FqNigQIrWaiBiAcmnQ' },
    { title: 'Peaky Blinders', cat: 'TVSeries', year: '2013', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'oVzVdvGIC7U', desc: 'The Shelby crime family rises from the streets of Birmingham to control an empire in post-WWI Britain.', img: 'https://cdn.britannica.com/77/283277-050-B4F0B208/Season-Three-Promotional-Image-Peaky-Blinders-Starring-Cillian-Murphy-Paul-Anderson-Joe-Cole-Helen-McCrory-Sophie-Rundle.jpg' },
    { title: 'Money Heist', cat: 'TVSeries', year: '2017', dur: '1h/ep', rating: 'TV-MA', youtubeId: '_InqQJRqGW4', desc: 'A criminal mastermind orchestrates two ambitious heists with a band of thieves who take hostages.', img: 'https://cdn.sweetescape.com/images/blogs/article-covers/619/231694be-5d00-4531-9022-99cd091a365b-1080.jpg' },
    { title: 'Ozark', cat: 'TVSeries', year: '2017', dur: '1h/ep', rating: 'TV-MA', youtubeId: '5LOuDhTUBN8', desc: 'A financial advisor is forced to relocate his family to the Ozarks after a money-laundering scheme goes wrong.', img: 'https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQegiP9ERNuNqZ7-8d_JlYWFW9FazEbPy77KiZEYRgLVrB1Hyn-UW1r_PjiZO1W88yvAc_mAeeH5CB4nUq0ujSHCVxrNWudVf5GAb4TNjva3oqW_KIe8WVV03IiCWD5oGTfd38JUe8jq7WEv_WuYqzR9rciA.jpg?r=869' },
    { title: 'Severance', cat: 'TVSeries', year: '2022', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'xEQP4VVuyrY', desc: 'Employees at a biotech firm undergo a procedure to surgically divide their work and personal memories.', img: 'https://crisismagazinecom.s3.amazonaws.com/wp-content/uploads/2025/03/Severance-scaled-1.jpg' },
    { title: 'The Bear', cat: 'TVSeries', year: '2022', dur: '30m/ep', rating: 'TV-MA', youtubeId: 'vnhPfgRCq_M', desc: 'A fine-dining chef returns to run his family\'s sandwich shop in Chicago after a personal tragedy.', img: 'https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12267_p_v8_ab.jpg' },
    { title: 'Euphoria', cat: 'TVSeries', year: '2019', dur: '1h/ep', rating: 'TV-MA', youtubeId: '_hT5eMwRLCQ', desc: 'A group of high school students navigate love, trauma, addiction, and identity in the digital age.', img: 'https://i.ytimg.com/vi/4vENCBQvc6A/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCQDmZSXjA66KIEPH6evH_6YLQzfg' },
    { title: 'Succession', cat: 'TVSeries', year: '2018', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'OzYxJV_rmE8', desc: 'The Roy family battles over control of their global media empire as the patriarch\'s health declines.', img: 'https://beam-images.warnermediacdn.com/2024-02/succession-og-image.jpg?host=wbd-dotcom-drupal-prd-us-east-1.s3.amazonaws.com' },
    { title: 'The Crown', cat: 'TVSeries', year: '2016', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'JWtnJjn6ng0', desc: 'The political rivalries and romances that shaped the reign of Queen Elizabeth II.', img: 'https://i.ytimg.com/vi/UJTEin8hkb0/maxresdefault.jpg' },
    { title: 'Black Mirror', cat: 'TVSeries', year: '2011', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'jDiYGjDjRdc', desc: 'Standalone anthology episodes exploring dark, satirical tales about technology and modern society.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8Toeh-UL9veg8osCFfUT1Xpfk8ZRI27s7lg&s' },
    { title: 'Arcane', cat: 'TVSeries', year: '2021', dur: '45m/ep', rating: 'TV-14', youtubeId: '4Ps6nV4wiCE', desc: 'Set in the League of Legends universe, two sisters find themselves on opposite sides of a brewing war.', img: 'https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQbBix0E1ikMlutISo51QoXIc-GH1zpGyutZshgz96IPSxDRy2wF9K9o2xhmrp0plidxgs7TTxJAwa257QU0_LE8y0Sg4OBv2zwVSGViUGAh6-LJzv8C57c0O0lUdySDkHFFjChIAkmgAXQNaYVHLpeuefMs.jpg?r=730' },
    { title: 'The Boys', cat: 'TVSeries', year: '2019', dur: '1h/ep', rating: 'TV-MA', youtubeId: 'M1bhOaLV4dU', desc: 'A group of vigilantes takes on corrupt superheroes who abuse their powers in a satirical dark world.', img: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=400&q=70' },

    // ── Movie (20) ────────────────────────────────────────────────────────
    { title: 'Inception', cat: 'Movie', year: '2010', dur: '2h 28m', rating: 'PG-13', youtubeId: 'YoHD9XEInc0', desc: 'A thief who enters people\'s dreams to steal secrets is given a chance to have his crimes erased if he plants an idea.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2NE9bhAXoNnf9M5yvDP-QLr702m3S8DJxPA&s' },
    { title: 'Dune Part 2', cat: 'Movie', year: '2024', dur: '2h 46m', rating: 'PG-13', youtubeId: 'Way9Dexny3w', desc: 'Paul Atreides unites with the Fremen to wage war against the Harkonnens and fulfil a mysterious destiny.', img: 'https://m.media-amazon.com/images/M/MV5BNTY5MWQxZTUtNWFjNC00Nzk5LThiM2EtNDk0NGRlYzQwY2U4XkEyXkFqcGdeQXZ3ZXNsZXk@._V1_QL75_UX500_CR0,0,500,281_.jpg' },
    { title: 'The Batman', cat: 'Movie', year: '2022', dur: '2h 56m', rating: 'PG-13', youtubeId: 'mqqft2x_Aa4', desc: 'Batman ventures into Gotham\'s criminal underworld when a serial killer targets the city\'s corrupt elite.', img: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400&q=70' },
    { title: 'Avatar 2', cat: 'Movie', year: '2025', dur: 'TBA', rating: 'PG-13', youtubeId: 'a8Gx8wiNbs8', desc: 'Jake Sully and the Na\'vi face a new threat as the conflict on Pandora escalates across the planet.', img: 'https://i.ytimg.com/vi/nb_fFj_0rq8/maxresdefault.jpg' },
    { title: 'Inside Out 2', cat: 'Movie', year: '2024', dur: '1h 40m', rating: 'PG', youtubeId: 'LEjhY15eCx0', desc: 'Riley enters adolescence and her emotions headquarters gets an unexpected makeover when Anxiety arrives.', img: 'https://i.ytimg.com/vi/VWavstJydZU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA15PLv6VyQ7Acjp7UtSGxKpTM61w' },
    { title: 'Spider-Man NWH', cat: 'Movie', year: '2021', dur: '2h 28m', rating: 'PG-13', youtubeId: 'JfVOs4VSpmA', desc: 'Spider-Man asks Doctor Strange to make everyone forget he is Peter Parker, with dangerous multiverse consequences.', img: 'https://www.tohsthelancer.org/wp-content/uploads/2022/01/NWHreviewpic.jpg' },
    { title: 'John Wick 4', cat: 'Movie', year: '2023', dur: '2h 49m', rating: 'R', youtubeId: 'qEVUtrk8_B4', desc: 'John Wick uncovers a path to defeat the High Table but must face a new enemy with powerful alliances.', img: 'https://i.ytimg.com/vi/qEVUtrk8_B4/maxresdefault.jpg' },
    { title: 'Guardians Vol. 3', cat: 'Movie', year: '2023', dur: '2h 30m', rating: 'PG-13', youtubeId: 'u3V5KDHRQvk', desc: 'The Guardians embark on a mission to protect Rocket that threatens to break up the team for good.', img: 'https://i.ytimg.com/vi/u3V5KDHRQvk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLABMW-6JRq8O__9TrQyzmWbOhyqpg' },
    { title: 'Wonka', cat: 'Movie', year: '2023', dur: '1h 56m', rating: 'PG', youtubeId: 'otNh9bTjXWg', desc: 'A young Willy Wonka arrives in a new city with dreams of opening his own chocolate shop.', img: 'https://i.ytimg.com/vi/otNh9bTjXWg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCBn459J-SraPrApHt-VzYsXHpBAQ' },
    { title: 'Past Lives', cat: 'Movie', year: '2023', dur: '1h 46m', rating: 'PG-13', youtubeId: 'rFqt0EpHWo0', desc: 'Two childhood friends are separated then reunited twice over 24 years, while one is married to another man.', img: 'https://i.ytimg.com/vi/kA244xewjcI/maxresdefault.jpg' },
    { title: 'Poor Things', cat: 'Movie', year: '2023', dur: '2h 21m', rating: 'R', youtubeId: 'RlbR5N6veqw', desc: 'The incredible story of Bella Baxter, brought back to life by a brilliant scientist eager to conduct experiments.', img: 'https://i.ytimg.com/vi/RlbR5N6veqw/maxresdefault.jpg' },
    { title: 'Deadpool & Wolverine', cat: 'Movie', year: '2024', dur: '2h 8m', rating: 'R', youtubeId: '73_1biulkYk', desc: 'Deadpool is recruited by the TVA and must team up with a reluctant Wolverine to save his world.', img: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400&q=70' },
    { title: 'A Quiet Place 3', cat: 'Movie', year: '2025', dur: 'TBA', rating: 'PG-13', youtubeId: 'WR7cc5t69s', desc: 'A new chapter in the silent apocalypse explores fresh survivors struggling against sound-hunting creatures.', img: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=70' },
    { title: 'Alien Romulus', cat: 'Movie', year: '2024', dur: '1h 59m', rating: 'R', youtubeId: 'x2xtKrCvVbE', desc: 'A group of young space colonisers discover a derelict space station and face the ultimate life form.', img: 'https://www.khmertimeskh.com/wp-content/uploads/2024/08/87445.jpg' },
    { title: 'Twisters', cat: 'Movie', year: '2024', dur: '2h 3m', rating: 'PG-13', youtubeId: 'HDMB5AFAH_8', desc: 'A storm chaser returns to the field and encounters a reckless social media tornado hunter on the plains.', img: 'https://images.unsplash.com/photo-1579033461380-adb47c3eb938?w=400&q=70' },
    { title: 'Wicked', cat: 'Movie', year: '2024', dur: '2h 40m', rating: 'PG', youtubeId: '6COmYeLsz4c', desc: 'The untold story of Glinda and Elphaba, two sorcery students whose unlikely friendship shapes the land of Oz.', img: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=70' },
    { title: 'Mission Impossible 8', cat: 'Movie', year: '2025', dur: '2h 49m', rating: 'PG-13', youtubeId: 'avz3KMSbEtk', desc: 'Ethan Hunt races against impossible odds as a new global threat targets the entire intelligence world.', img: 'https://www.joblo.com/wp-content/uploads/2025/02/tom-cruise-last-mission-impossible-movie.jpg' },
    { title: 'Killers of the Moon', cat: 'Movie', year: '2023', dur: '3h 26m', rating: 'R', youtubeId: 'EP34Yoxs3FQ', desc: 'Members of the Osage Nation are murdered after oil is discovered beneath their land in 1920s Oklahoma.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5qSyyRev5P7kTJaabsi1TU3rz4bOJeH0Brg&s' },
    { title: 'Aquaman 2', cat: 'Movie', year: '2023', dur: '2h 4m', rating: 'PG-13', youtubeId: '2QOfPSjMuDE', desc: 'Arthur Curry forges an uneasy alliance with his enemy Black Manta to protect Atlantis and his family.', img: 'https://images.thedirect.com/media/article_full/aquaman-2-art.jpg' },
    { title: 'The Marvels.', cat: 'Movie', year: '2023', dur: '1h 45m', rating: 'PG-13', youtubeId: 'wS_qbDztgVY', desc: 'Carol Danvers, Kamala Khan, and Monica Rambeau find their powers entangled and must work together.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbCw27TvYBGLvpeaH-TTK1PAO7s4zlqWYzBA&s' },

    // ── Anime (20) ────────────────────────────────────────────────────────
    { title: 'Demon Slayer', cat: 'Anime', year: '2019', dur: '24m/ep', rating: 'TV-14', youtubeId: 'VQGCKyvzIM4', desc: 'Tanjiro Kamado trains to become a demon slayer after his family is slaughtered and his sister turned into a demon.', img: 'https://asia.sega.com/kimetsu_hinokami2/assets/img/top/kv.jpg' },
    { title: 'Attack on Titan', cat: 'Anime', year: '2013', dur: '24m/ep', rating: 'TV-MA', youtubeId: 'MGRm4IzK1SQ', desc: 'Humanity fights for survival against giant humanoid Titans that devour people and threaten extinction.', img: 'https://m.media-amazon.com/images/M/MV5BZjliODY5MzQtMmViZC00MTZmLWFhMWMtMjMwM2I3OGY1MTRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
    { title: 'Jujutsu Kaisen', cat: 'Anime', year: '2020', dur: '24m/ep', rating: 'TV-14', youtubeId: '4A_X-RA43ms', desc: 'A boy swallows a cursed talisman and joins a secret school of Jujutsu Sorcerers to fight Cursed Spirits.', img: 'https://m.media-amazon.com/images/M/MV5BMjBlNTExMDAtMWZjZi00MDc5LWFkMjgtZDU0ZWQ5ODk3YWY5XkEyXkFqcGc@._V1_.jpg' },
    { title: 'One Punch Man', cat: 'Anime', year: '2015', dur: '24m/ep', rating: 'TV-14', youtubeId: '0FDMBHRgLn0', desc: 'A hero who can defeat any opponent with a single punch becomes bored with his overwhelming power.', img: 'https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12178386_b_v8_aa.jpg' },
    { title: 'Vinland Saga', cat: 'Anime', year: '2019', dur: '24m/ep', rating: 'TV-MA', youtubeId: 'MbkhZNGzc_M', desc: 'A young Norse warrior seeks revenge against the man who killed his father in a brutal Viking age saga.', img: 'https://m.media-amazon.com/images/M/MV5BNDA3MGNmZTEtMzFiMy00ZmViLThhNmQtMjQ4ZDc5MDEyN2U1XkEyXkFqcGc@._V1_.jpg' },
    { title: 'Spy x Family', cat: 'Anime', year: '2022', dur: '24m/ep', rating: 'TV-PG', youtubeId: 'G3Njzx8XQGE', desc: 'A spy forges a fake family with a telepath and an assassin to complete a mission, unaware of each other\'s secrets.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMl6ItRRyjUkLKkMcFTyXnqmi2t3DwY7K_AA&s' },
    { title: 'Chainsaw Man', cat: 'Anime', year: '2022', dur: '24m/ep', rating: 'TV-MA', youtubeId: 'dNfBRBDLMRE', desc: 'A devil-human hybrid joins a government agency that hunts devils in a dark and visceral action series.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq19IM0GeH-G5iqw8bZedp5BKFZiXMBaGpUA&s' },
    { title: 'Fullmetal Alchemist', cat: 'Anime', year: '2009', dur: '24m/ep', rating: 'TV-14', youtubeId: '--IcmZkvL0Q', desc: 'Two brothers use alchemy to try to restore their bodies after a failed attempt to resurrect their mother.', img: 'https://m.media-amazon.com/images/M/MV5BNDczZWMyMjEtZDI0ZS00YThjLWE2MjEtNTIxNmVmZDhkNDg5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
    { title: 'Hunter x Hunter', cat: 'Anime', year: '2011', dur: '24m/ep', rating: 'TV-14', youtubeId: 'D5QL_J9lHuY', desc: 'Gon discovers his father is a legendary Hunter and embarks on a journey to become a Hunter himself.', img: 'https://m.media-amazon.com/images/I/71CirqcvjKL._AC_UF894,1000_QL80_.jpg' },
    { title: 'Naruto Shippuden', cat: 'Anime', year: '2007', dur: '23m/ep', rating: 'TV-14', youtubeId: 'QczGoCmX3pM', desc: 'Naruto Uzumaki returns after training to confront a new threat — the criminal organisation Akatsuki.', img: 'https://m.media-amazon.com/images/M/MV5BNTk3MDA1ZjAtNTRhYS00YzNiLTgwOGEtYWRmYTQ3NjA0NTAwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
    { title: 'Dragon Ball Super', cat: 'Anime', year: '2015', dur: '24m/ep', rating: 'TV-PG', youtubeId: 'TQFCt3AGXK0', desc: 'Goku and friends face powerful new enemies including gods and a universe-destroying villain.', img: 'https://m.media-amazon.com/images/M/MV5BYTgyMzA5MjEtNDY3Ny00ZDkyLWJhYzEtYzI2Nzk5Mzc3ZDk1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
    { title: 'One Piece', cat: 'Anime', year: '1999', dur: '24m/ep', rating: 'TV-PG', youtubeId: 'MC3x5IQTOD0', desc: 'Monkey D. Luffy and his pirate crew sail the Grand Line in search of the legendary treasure One Piece.', img: 'https://static.beebom.com/wp-content/uploads/2023/02/One-Piece-movies.jpg?w=1250&quality=75' },
    { title: 'Bleach TYBW', cat: 'Anime', year: '2022', dur: '24m/ep', rating: 'TV-14', youtubeId: '3BIbmAGMGiE', desc: 'Ichigo Kurosaki battles the most dangerous Quincy army as the Soul Society faces complete annihilation.', img: 'https://m.media-amazon.com/images/M/MV5BMDYyZDEzNzktNDVhNS00MjJiLWJlZjgtY2IzZDY0OTNjMDU3XkEyXkFqcGc@._V1_.jpg' },
    { title: 'Cowboy Bebop', cat: 'Anime', year: '1998', dur: '24m/ep', rating: 'TV-14', youtubeId: 'qvMdQdSBwSU', desc: 'A ragtag crew of bounty hunters travel the solar system chasing criminals while haunted by their pasts.', img: 'https://upload.wikimedia.org/wikipedia/en/a/a9/Cowboy_Bebop_key_visual.jpg' },
    { title: 'Tokyo Revengers', cat: 'Anime', year: '2021', dur: '24m/ep', rating: 'TV-14', youtubeId: '3_dElVkDDCk', desc: 'A man travels back in time to his middle school days to save his girlfriend from a deadly gang.', img: 'https://m.media-amazon.com/images/M/MV5BNGYzMjBhMTMtM2Q4YS00OGMyLTk2ZWItYTg3MDk2YWIxNmVkXkEyXkFqcGc@._V1_.jpg' },
    { title: 'My Hero Academia', cat: 'Anime', year: '2016', dur: '24m/ep', rating: 'TV-14', youtubeId: 'EPVkcxyLOg8', desc: 'In a world where most people have superpowers, a powerless boy strives to become the greatest hero.', img: 'https://m.media-amazon.com/images/M/MV5BY2QzODA5OTQtYWJlNi00ZjIzLThhNTItMDMwODhlYzYzMjA2XkEyXkFqcGc@._V1_.jpg' },
    { title: 'Frieren', cat: 'Anime', year: '2023', dur: '24m/ep', rating: 'TV-PG', youtubeId: '8TSpMMMCPho', desc: 'An elven mage reflects on her journey with a legendary hero party long after their adventure ended.', img: 'https://m.media-amazon.com/images/M/MV5BZTI4ZGMxN2UtODlkYS00MTBjLWE1YzctYzc3NDViMGI0ZmJmXkEyXkFqcGc@._V1_.jpg' },
    { title: 'Oshi no Ko', cat: 'Anime', year: '2023', dur: '24m/ep', rating: 'TV-14', youtubeId: 'vDbxBcHQFXk', desc: 'A doctor is reborn as the son of his favourite idol and navigates the dark side of the entertainment industry.', img: 'https://m.media-amazon.com/images/M/MV5BYzM3ZGJkN2YtOTQ5Ny00MzEyLTlkMzQtZDVhYzM3YWFlM2QwXkEyXkFqcGc@._V1_QL75_UY281_CR5,0,190,281_.jpg' },
    { title: 'Blue Lock', cat: 'Anime', year: '2022', dur: '24m/ep', rating: 'TV-14', youtubeId: 'Y4AiG5BNYVY', desc: '300 strikers compete in a radical training program to become Japan\'s ultimate egotistical football weapon.', img: 'https://bluelock-anime-en.com/wp-content/themes/anime/assets/images/mv241103_sp.jpg' },
    { title: 'Mushoku Tensei', cat: 'Anime', year: '2021', dur: '24m/ep', rating: 'TV-MA', youtubeId: 'nDc3VqBDySM', desc: 'A man reincarnates into a fantasy world as a baby and vows to live life to the fullest with his knowledge.', img: 'https://m.media-amazon.com/images/M/MV5BYWQwNjk3MDItNDAxMS00YTQ2LWEyNDctMGYyZTE5OGQxNGQ1XkEyXkFqcGc@._V1_.jpg' },

    // ── Hollywood (20) ────────────────────────────────────────────────────
    { title: 'Oppenheimer', cat: 'Hollywood', year: '2023', dur: '3h 0m', rating: 'R', youtubeId: 'uYPbbksJxIg', desc: 'The story of J. Robert Oppenheimer and his role in the development of the atomic bomb during WWII.', img: 'https://preview.redd.it/how-do-you-feel-about-oppenheimer-now-v0-njyj3e2gjnie1.jpeg?auto=webp&s=e59db546c6c847e54a0ff7e68342fb941a6a1235' },
    { title: 'Interstellar', cat: 'Hollywood', year: '2014', dur: '2h 49m', rating: 'PG-13', youtubeId: 'zSWdZVtXT7E', desc: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', img: 'https://images.fandango.com/ImageRenderer/500/0/redesign/static/img/default_poster--dark-mode.png/0/images/masterrepository/Fandango/176739/Interstellar-Film.jpg' },
    { title: 'Top Gun Maverick', cat: 'Hollywood', year: '2022', dur: '2h 11m', rating: 'PG-13', youtubeId: 'giXco2jaZ_4', desc: 'After decades of service, Maverick is called back to train a new generation for a dangerous mission.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiis_xjmEqBxaAjKRQF3z6Al8ShiHl8CvTlg&s' },
    { title: 'Gladiator II', cat: 'Hollywood', year: '2024', dur: '2h 28m', rating: 'R', youtubeId: 'b2SpHBYUJlA', desc: 'Years after the events of Gladiator, a young fighter rises through Rome\'s brutal arena seeking vengeance.', img: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/04/Gladiator_II_%282024%29_poster.jpg/250px-Gladiator_II_%282024%29_poster.jpg' },
    { title: 'The Dark Knight', cat: 'Hollywood', year: '2008', dur: '2h 32m', rating: 'PG-13', youtubeId: 'EXeTwQWrcwY', desc: 'Batman faces the Joker, a criminal mastermind who plunges Gotham into anarchy in this acclaimed superhero epic.', img: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg' },
    { title: 'Avengers Endgame', cat: 'Hollywood', year: '2019', dur: '3h 1m', rating: 'PG-13', youtubeId: 'TcMBFSGVi1c', desc: 'The Avengers assemble once more to reverse Thanos\'s actions and restore order to the universe.', img: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_.jpg' },
    { title: 'Barbie', cat: 'Hollywood', year: '2023', dur: '1h 54m', rating: 'PG-13', youtubeId: 'pBk4NYhWNMM', desc: 'Barbie sets off on a journey of self-discovery after a perfect life in Barbieland is thrown into question.', img: 'https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p13472534_p_v8_am.jpg' },
    { title: 'The Revenant', cat: 'Hollywood', year: '2015', dur: '2h 36m', rating: 'R', youtubeId: 'LoebZZ8K5N0', desc: 'A frontiersman on a fur trading expedition fights for survival after being mauled by a bear.', img: 'https://xkestrel.com/wp-content/uploads/2021/01/the-revenant-574edb6a3789c.jpg' },
    { title: 'Mad Max Fury Road', cat: 'Hollywood', year: '2015', dur: '2h 0m', rating: 'R', youtubeId: 'hEJnMQG9ev8', desc: 'In a post-apocalyptic wasteland, Max and Furiosa must outrun a warlord to reach a promised homeland.', img: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6e/Mad_Max_Fury_Road.jpg/250px-Mad_Max_Fury_Road.jpg' },
    { title: 'Django Unchained', cat: 'Hollywood', year: '2012', dur: '2h 45m', rating: 'R', youtubeId: 'eUdM9vrCbow', desc: 'A freed slave teams with a German bounty hunter to rescue his wife from a brutal plantation owner.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ-DnvWxJod1PVKTq_-59myuMD4oLS52ewyA&s' },
    { title: 'The Wolf of Wall St', cat: 'Hollywood', year: '2013', dur: '3h 0m', rating: 'R', youtubeId: 'iszwuX1AK6A', desc: 'Based on the true story of Jordan Belfort\'s rise and fall as a wealthy New York stockbroker.', img: 'https://images-na.ssl-images-amazon.com/images/I/91m2MB2lYFL.jpg' },
    { title: 'Parasite', cat: 'Hollywood', year: '2019', dur: '2h 12m', rating: 'R', youtubeId: '5xH0HfJHsaY', desc: 'A poor family schemes to become employed by a wealthy family in this award-winning Korean thriller.', img: 'https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg' },
    { title: 'Joker', cat: 'Hollywood', year: '2019', dur: '2h 2m', rating: 'R', youtubeId: 'zAGVQLHvwOY', desc: 'A failed comedian descends into madness and becomes the criminal mastermind known as the Joker.', img: 'https://m.media-amazon.com/images/M/MV5BMGQ1ZGZmNTAtM2MyYi00NmZhLTkwYmYtNTNlZDRhMzU2ZTgwXkEyXkFqcGdeQW1yb3NzZXI@._V1_.jpg' },
    { title: 'Everything Everywhere', cat: 'Hollywood', year: '2022', dur: '2h 19m', rating: 'R', youtubeId: 'wxN1T1uxQ2g', desc: 'A middle-aged Chinese-American laundromat owner must connect with parallel universe versions of herself.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy8ddr3Qz0IFu6mv_BQM6HjLYsT19e1bVY9g&s' },
    { title: 'Dune Part 1', cat: 'Hollywood', year: '2021', dur: '2h 35m', rating: 'PG-13', youtubeId: '8g18jFHCLXk', desc: 'A noble family becomes embroiled in a war for control of the universe\'s most valuable asset on a desert planet.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7UpoVgHmJNRArM8Q1jr0peVgxqsLJfS2uJA&shttps://cdn.mediaplaynews.com/wp-content/uploads/2021/11/Dune_4K.jpeg' },
    { title: 'The Menu', cat: 'Hollywood', year: '2022', dur: '1h 47m', rating: 'R', youtubeId: 'nar6Y0HUOHI', desc: 'A couple travels to a remote island restaurant where the eccentric chef has prepared a horrifying surprise.', img: 'https://m.media-amazon.com/images/M/MV5BN2Q0YWE1MjktODJlMi00NTRiLWI2ZTctZTAxNjkyODVjM2EyXkEyXkFqcGc@._V1_.jpg' },
    { title: 'Tár', cat: 'Hollywood', year: '2022', dur: '2h 38m', rating: 'R', youtubeId: '3UEN4-Fk6gY', desc: 'A renowned female conductor faces the unraveling of her personal and professional life under scrutiny.', img: 'https://upload.wikimedia.org/wikipedia/en/thumb/1/19/T%C3%A1r_poster.jpg/250px-T%C3%A1r_poster.jpg' },
    { title: 'The Irishman', cat: 'Hollywood', year: '2019', dur: '3h 29m', rating: 'R', youtubeId: 'RS3aHkkyvCo', desc: 'A mob hitman recalls his possible involvement with the killing of Jimmy Hoffa in this Scorsese epic.', img: 'https://occ-0-8407-2219.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABeiY4eQt0thGir1n-peo7yt_boCyxgxiZTNeWTxKf2Yz9Tfva0_zXN40PWs4Qadfe-xQ3ONTGzPVz5HuOrqge8ixKEJTWGMxnPrU.jpg?r=44e' },
    { title: '1917', cat: 'Hollywood', year: '2019', dur: '1h 59m', rating: 'R', youtubeId: 'YqNYrYUiMfg', desc: 'Two British soldiers race against time to deliver a message that could save 1,600 lives in WWI.', img: 'https://upload.wikimedia.org/wikipedia/en/f/fe/1917_%282019%29_Film_Poster.jpeg' },
    { title: 'Blade Runner 2049', cat: 'Hollywood', year: '2017', dur: '2h 44m', rating: 'R', youtubeId: 'gCcx85zbxz4', desc: 'A new blade runner unearths a long-buried secret that has the potential to plunge society into chaos.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXIGK_OIyih2iwse36yeywRq4nYLocWtLjcQ&s' },

    // Upcoming MOvie
    
    
    { title: 'Avatar: Fire and Ash',cat: 'Movie',year: '2026',dur: 'TBA',rating: 'R',youtubeId: 'd9MyW72ELq0',desc: 'A new Predator story set in a dangerous frontier world.',img: 'https://resizing.flixster.com/Pq8B1yv0h4jocOwrukzjlvcdQDQ=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzRlNjBlZDhkLTg3NjItNDgzNy05OWYyLTE4ODI0MjBmMGU0OC5qcGc=',type: 'upcoming'},
    { title: 'Fire Force Season 3',cat: 'Anime',year: '2026',dur: '24m',rating: 'TBA',youtubeId: 'Ytx0HjR4qno',desc: 'Shinra and Company 8 uncover the final secrets behind the Infernals.',img: 'https://imgsrv.crunchyroll.com/cdn-cgi/image/fit=contain,format=auto,quality=85,width=1200,height=675/catalog/crunchyroll/86a1341f9d211bbf478cf2921823dc09.png',type: 'upcoming'},
    { title: 'Kaiju No. 8 Season 2',cat: 'Anime',year: '2026',dur: '24m',rating: 'TBA',youtubeId: 'CFjI21M9wZs',desc: 'Kafka Hibino continues his battle against powerful kaiju threats.',img: 'https://i.ytimg.com/vi/CFjI21M9wZs/maxresdefault.jpg',type: 'upcoming'},
    { title: 'Solo Leveling Season 3',cat: 'Anime',year: '2026',dur: '24m',rating: 'TBA',youtubeId: 'I6JIwjWOhnQ',desc: 'Sung Jin-Woo faces even stronger enemies as his powers grow.', img: 'https://i.ytimg.com/vi/I6JIwjWOhnQ/maxresdefault.jpg',type: 'upcoming'},
    { title: 'Blue Lock Season 3',cat: 'Anime',year: '2026',dur: '24m',rating: 'TBA',youtubeId: 'IVsII3dLbWc',desc: 'The battle to become Japan’s greatest striker continues.',img: 'https://i.ytimg.com/vi/IVsII3dLbWc/maxresdefault.jpg',type: 'upcoming'},
    { title: 'Dune: Part 3',cat: 'Movie',year: '2026',dur: 'TBA',rating: 'PG-13',youtubeId: 'a8Gx8wiNbs8',desc: 'Paul Atreides faces the consequences of his rise to power.',img: 'https://m.media-amazon.com/images/M/MV5BMDA2MDVmNWItODA3My00Mzc2LThmODMtMThhYTVlMGJkYjA4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',type: 'upcoming'},
    { title: 'The Batman Part II',cat: 'Movie',year: '2027',dur: 'TBA',rating: 'PG-13', youtubeId: 'mqqft2x_Aa4', desc: 'Batman investigates a series of mysterious crimes that threaten Gotham City.',img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStJTLBj5wocHJ345SmqvRA2eDL7y6bqhA_9w&s',type: 'upcoming'},
    { title: 'Toy Story 5',cat: 'Movie',year: '2026',dur: 'TBA', rating: 'PG-13',youtubeId: 'a8Gx8wiNbs8',desc: 'Christopher Nolan adapts Homer’s legendary epic.',img: 'https://lumiere-a.akamaihd.net/v1/images/p_toystory5_payoff_poster_f0c85b8c.jpeg?region=0%2C0%2C540%2C810',type: 'upcoming'}
    

];

const badgeClass = {
    TVSeries: 'badge-tvseries',
    Movie: 'badge-movie',
    Anime: 'badge-anime',
    Hollywood: 'badge-hollywood',
};

let activeCategory = 'All';

function filterCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        const t = btn.textContent.trim().replace(/\s+/g, '');
        const c = cat.replace(/\s+/g, '');
        btn.classList.toggle('active',
            t === c || (cat === 'All' && btn.textContent.trim() === 'All')
        );
    });
    renderContentGrid();
}

function renderContentGrid() {
    const filtered = activeCategory === 'All'
        ? contentData
        : contentData.filter(x => x.cat === activeCategory);

    const grid = document.getElementById('contentGrid');
    if (!grid) return;

    grid.innerHTML = filtered.map(m => {
        const store = getStore(slugify(m.title));
        const avgRating = store.ratings.length
            ? (store.ratings.reduce((a, b) => a + b, 0) / store.ratings.length).toFixed(1)
            : null;
        const likeCount = store.likes;
        const commentCount = store.comments.length;

        return `
        <div class="content-card" onclick="openWatchModal(
            '${m.title.replace(/'/g, "\\'")}',
            '${m.year}',
            '${m.dur}',
            '${m.rating}',
            '${m.cat}',
            '${m.youtubeId}',
            '${(m.desc || '').replace(/'/g, "\\'")}')">
            <img src="${m.img}" alt="${m.title}" loading="lazy">
            <div class="content-card-body">
                <div class="content-card-title">${m.title}</div>
                <div class="content-card-sub">${m.year} · ${m.dur}</div>
                <span class="content-type-badge ${badgeClass[m.cat]}">${m.cat}</span>
                <div class="card-stats-row">
                    <span class="card-stat ${store.likedByUser ? 'liked-stat' : ''}">
                        <i class="fa-${store.likedByUser ? 'solid' : 'regular'} fa-heart"></i>
                        ${likeCount}
                    </span>
                    <span class="card-stat">
                        <i class="fa-regular fa-star"></i>
                        ${avgRating ? avgRating : '—'}
                    </span>
                    <span class="card-stat">
                        <i class="fa-regular fa-comment"></i>
                        ${commentCount}
                    </span>
                </div>
            </div>
        </div>`;
    }).join('');
}

// for upcoming movie
function renderUpcomingGrid() {
    const grid = document.getElementById('upcomingMoviesGrid');
    if (!grid) return;

    const upcoming = contentData.filter(m => m.type === 'upcoming');

    grid.innerHTML = upcoming.map(m => {
        const store = getStore(slugify(m.title));

        return `
        <div class="content-card" onclick="openWatchModal(
            '${m.title.replace(/'/g, "\\'")}',
            '${m.year}',
            '${m.dur}',
            '${m.rating}',
            '${m.cat}',
            '${m.youtubeId}',
            '${(m.desc || '').replace(/'/g, "\\'")}')">

            <div class="relative">
                <img src="${m.img}" alt="${m.title}">
                <span class="upcoming-badge">Coming Soon</span>
            </div>

            <div class="content-card-body">
                <div class="content-card-title">${m.title}</div>
                <div class="content-card-sub">${m.year} · ${m.dur}</div>

                <p class="text-amber-400 font-semibold text-sm mt-1">
                    Release: ${m.year}
                </p>

                <div class="card-stats-row">
                    <span class="card-stat">
                        <i class="fa-regular fa-heart"></i>
                        ${store.likes}
                    </span>
                    <span class="card-stat">
                        <i class="fa-regular fa-comment"></i>
                        ${store.comments.length}
                    </span>
                </div>

            </div>
        </div>
        `;
    }).join('');
}
/* ==========================================
   SEARCH MOVIES
========================================== */

const searchInput = document.getElementById("searchInput");
const mobileSearchInput = document.getElementById("mobileSearchInput");
const showSearch = document.getElementById("showSearch");

function searchMovies(keyword) {

    const key = keyword.toLowerCase().trim();

    if (!key) {
        showSearch.innerHTML = "";
        showSearch.classList.add("hidden");
        return;
    }

    const results = contentData.filter(movie =>
        movie.title.toLowerCase().includes(key)
    );

    renderSearch(results);
}

function renderSearch(data) {

    showSearch.innerHTML = "";

    if (!data.length) {

        showSearch.innerHTML = `
            <div class="p-4 text-center text-zinc-400">
                No movies found.
            </div>
        `;

        showSearch.classList.remove("hidden");
        return;
    }

    data.forEach(movie => {

        showSearch.innerHTML += `
            <div
                class="flex items-center gap-3 p-3 border-b border-zinc-800 hover:bg-zinc-800 cursor-pointer transition"
                onclick="selectMovie('${movie.title}')">

                <img
                    src="${movie.img}"
                    alt="${movie.title}"
                    class="w-14 h-14 rounded-lg object-cover">

                <div>
                    <p class="font-semibold text-white">
                        ${movie.title}
                    </p>

                    <p class="text-xs text-zinc-400">
                        ${movie.year} • ${movie.cat}
                    </p>
                </div>

            </div>
        `;
    });

    showSearch.classList.remove("hidden");
}

function selectMovie(title) {

    const movie = contentData.find(item => item.title === title);

    if (!movie) return;

    openWatchModal(
        movie.title,
        movie.year,
        movie.dur,
        movie.rating,
        movie.cat,
        movie.youtubeId,
        movie.desc
    );

    showSearch.classList.add("hidden");

    if (searchInput) {
        searchInput.value = "";
    }

    if (mobileSearchInput) {
        mobileSearchInput.value = "";
    }
}

/* ==========================================
   EVENTS
========================================== */

if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        searchMovies(e.target.value);
    });

    searchInput.addEventListener("focus", () => {
        if (searchInput.value.trim()) {
            showSearch.classList.remove("hidden");
        }
    });
}

if (mobileSearchInput) {
    mobileSearchInput.addEventListener("input", (e) => {
        searchMovies(e.target.value);
    });
}

document.addEventListener("click", (e) => {

    if (
        showSearch &&
        !showSearch.contains(e.target) &&
        searchInput &&
        !searchInput.contains(e.target)
    ) {
        showSearch.classList.add("hidden");
    }

});
/* ════════════════════════════════
   PARTNERS
════════════════════════════════ */
const partners = [
    "./img/nf.png",
    "./img/aba.png",
    "./img/cm.png",
    "./img/Cellcard.jpg"

];

function renderPartners() {
    const container = document.getElementById("partnerContainer");

    container.innerHTML = partners.map(logo => `
        <img
            src="${logo}"
            alt="Partner"
            class="w-12 h-12 rounded-full object-cover border-2 border-zinc-700 hover:border-amber-400 hover:scale-110 transition duration-300"
        >
    `).join('');
}

// for my favorite 
function renderMyList() {

    const grid = document.getElementById('myListGrid');
    const section = document.getElementById('myListSection');

    if (!grid || !section) return;

    const likedMovies = contentData.filter(movie => {
        const store = getStore(slugify(movie.title));
        return store.likedByUser;
    });

    // Hide section when empty
    if (likedMovies.length === 0) {
        section.style.display = "none";
        return;
    }

    // Show section when movies exist
    section.style.display = "block";

    grid.innerHTML = likedMovies.map(movie => `
        <div class="content-card"
             onclick="openWatchModal(
                '${movie.title.replace(/'/g,"\\'")}',
                '${movie.year}',
                '${movie.dur}',
                '${movie.rating}',
                '${movie.cat}',
                '${movie.youtubeId}',
                '${(movie.desc || '').replace(/'/g,"\\'")}'
             )">

            <img src="${movie.img}" alt="${movie.title}">

            <div class="content-card-body">

                <div class="content-card-title">
                    ${movie.title}
                </div>

                <div class="content-card-sub">
                    ${movie.year} · ${movie.dur}
                </div>

                <span class="content-type-badge ${badgeClass[movie.cat]}">
                    ${movie.cat}
                </span>

            </div>

        </div>
    `).join('');
}

// Continue Watching

function renderContinueWatching() {

    const container = document.getElementById("continueContainer");
    const section = document.getElementById("continueSection");

    if (!container || !section) return;

    let savedMovies;

    try {
        savedMovies = JSON.parse(
            localStorage.getItem("continueWatching")
        );
    } catch (e) {
        savedMovies = [];
    }

    if (!Array.isArray(savedMovies)) {
        savedMovies = [];
    }

    // Hide section when no movies exist
    if (savedMovies.length === 0) {
        section.style.display = "none";
        return;
    }

    // Show section when movies exist
    section.style.display = "block";

    container.innerHTML = savedMovies
        .map(saved => {

            const movie = contentData.find(
                m => m.title === saved.title
            );

            if (!movie) return null;

            return `
                <div class="content-card"
                     onclick="openWatchModal(
                        '${movie.title.replace(/'/g, "\\'")}',
                        '${movie.year}',
                        '${movie.dur}',
                        '${movie.rating}',
                        '${movie.cat}',
                        '${movie.youtubeId}',
                        '${(movie.desc || '').replace(/'/g, "\\'")}'
                     )">

                    <img src="${movie.img}" alt="${movie.title}">

                    <div class="content-card-body">

                        <div class="content-card-title">
                            ${movie.title}
                        </div>

                        <div class="content-card-sub">
                            ${movie.year} · ${movie.dur}
                        </div>

                        <span class="content-type-badge ${badgeClass[movie.cat]}">
                            ${movie.cat}
                        </span>

                    </div>
                </div>
            `;
        })
        .filter(Boolean)
        .join('');
}
//Continue Watching Storage
function saveContinueWatching(movie) {

    let stored = localStorage.getItem("continueWatching");

    let list;

    try {
        list = JSON.parse(stored);
    } catch (e) {
        list = [];
    }

    if (!Array.isArray(list)) {
        list = [];
    }

    // Remove duplicate movie
    list = list.filter(m => m.title !== movie.title);

    // Add newest movie to top
    list.unshift(movie);

    // Keep only 10 movies
    list = list.slice(0, 10);

    localStorage.setItem("continueWatching", JSON.stringify(list));
}

// subscription
function updateSubscriptionUI() {
    const badge = document.getElementById('navPlanBadge');
    if (!badge) return;

    if (!currentUser) {
        badge.classList.add('hidden');
        badge.innerHTML = '';
        return;
    }

    const colors = {
        vip:     'background:#7c3aed;color:#fff;',
        premium: 'background:#facc15;color:#000;',
        free:    'background:#3f3f46;color:#a1a1aa;',
    };

    const style = colors[currentPlan] || colors.free;

    badge.classList.remove('hidden');
    badge.innerHTML = `
        <span style="${style} font-size:10px; font-weight:800;
            padding:4px 10px; border-radius:999px;
            letter-spacing:0.05em; white-space:nowrap;
            cursor:pointer;"
            onclick="openSubModal()">
            ${currentPlan.toUpperCase()}
        </span>
    `;
}
// subcription
function requirePremium(feature) {
    if (currentPlan === "free") {
        showToast("warn", `${feature} requires Premium`);
        return false;
    }
    return true;
}
function getUserKey() {
    return currentUser || "guest";
}

function savePlan(plan) {
    currentPlan = plan;
    localStorage.setItem(getUserKey() + "_plan", plan);
    updateSubscriptionUI();
    showToast("success", `Plan upgraded to ${plan.toUpperCase()}`);
}

function loadPlan() {
    currentPlan = localStorage.getItem(getUserKey() + "_plan") || "free";
}
function openSubModal() {
    if (!currentUser) {
        showToast('warn', 'Please sign in to access Subscriptions.');
        openAuthModal();
        return;
    }
    document.getElementById('subModal').classList.remove('hidden');
}

function closeSubModal() {
    document.getElementById("subModal").classList.add("hidden");
}
function setPlan(plan) {
    currentPlan = plan;
    localStorage.setItem('currentPlan', plan);
    updateSubscriptionUI();
}

function confirmPayment() {
    if (!pendingPlan) return;
    setPlan(pendingPlan);
    document.getElementById('paymentModal').classList.add('hidden');
    closeSubModal();
    showToast('success', `Payment successful! Welcome to ${pendingPlan.toUpperCase()}`);
    pendingPlan = null;
}
// Payment
let pendingPlan = null;

function openPayment(plan) {

    pendingPlan = plan;

    document.getElementById("selectedPlan").textContent =
        plan.toUpperCase();

    let price = "$0";

    if (plan === "premium") {
        price = "$4.99";
    } else if (plan === "vip") {
        price = "$9.99";
    }

    document.getElementById("selectedPrice").textContent =
        price;

    document.getElementById("paymentModal")
        .classList.remove("hidden");
}

function confirmPayment() {

    if (!pendingPlan) return;

    setPlan(pendingPlan);

    document.getElementById("paymentModal")
        .classList.add("hidden");

    showToast(
        "success",
        `Payment successful! Welcome to ${pendingPlan.toUpperCase()}`
    );
}
/* ════════════════════════════════
   INIT
════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
    buildTrailerDots();
    showTrailer(0);
    startTrailerTimer();
    renderContentGrid();
    renderMyList();
    renderContinueWatching();
    renderUpcomingGrid();
    renderPartners();
    updateSubscriptionUI();
    updateAuthUI(); 
    loadPlan();
    openSubModal();
    closeSubModal();
});