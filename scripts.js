// E-Library Management System - Application Scripts

// Mock Database
const mockDb = {
    books: [
        { id: 1, title: "The Constitution of India", author: "Dr. B.R. Ambedkar", category: "Constitution Law", rating: 4.9, year: 2023, language: "English", coverBg: "#0B3D91", desc: "A comprehensive commentary on the supreme law of India, updated with the latest constitutional amendments.", downloads: 1240, active: true },
        { id: 2, title: "Ratanlal & Dhirajlal: The Indian Penal Code", author: "Y.V. Chandrachud", category: "Criminal Law", rating: 4.8, year: 2022, language: "English", coverBg: "#8B0000", desc: "The definitive authority on substantive criminal law in India, providing section-by-section analysis and case laws.", downloads: 950, active: true },
        { id: 3, title: "Mulla: The Code of Civil Procedure", author: "Sir Dinshaw Fardunji Mulla", category: "Civil Law", rating: 4.7, year: 2021, language: "English", coverBg: "#1F4E37", desc: "An exhaustive commentary on civil procedure, outlining court jurisdictions, decree executions, and appeals.", downloads: 820, active: true },
        { id: 4, title: "Corporate Law Manual", author: "Dr. Avtar Singh", category: "Corporate Law", rating: 4.6, year: 2024, language: "English", coverBg: "#4B0082", desc: "Practical insights into corporate governance, company mergers, and compliance structures under Companies Act.", downloads: 610, active: true },
        { id: 5, title: "Cyber Law & Information Technology", author: "Talwant Singh", category: "Cyber Law", rating: 4.5, year: 2023, language: "English", coverBg: "#008080", desc: "Examines legal frameworks governing electronic transactions, data privacy, and prosecution of cyber crimes.", downloads: 490, active: false },
        { id: 6, title: "Law of Intellectual Property Rights", author: "V.K. Ahuja", category: "Intellectual Property", rating: 4.7, year: 2022, language: "English", coverBg: "#B22222", desc: "Covers legal statutes of copyright, patents, trademarks, and industrial designs in India and international treaties.", downloads: 410, active: true },
        { id: 7, title: "Principles of Taxation Law", author: "Dr. Kailash Rai", category: "Taxation Law", rating: 4.4, year: 2023, language: "English", coverBg: "#556B2F", desc: "Provides concepts of direct and indirect taxes, corporate taxation, and landmark GST adjudications.", downloads: 350, active: true },
        { id: 8, title: "Arbitration & Conciliation Act Commentary", author: "Justice O.P. Malhotra", category: "Arbitration", rating: 4.8, year: 2024, language: "English", coverBg: "#4A5568", desc: "Critical analysis of domestic arbitration, international commercial arbitration, conciliation, and enforcement of foreign awards.", downloads: 290, active: true },
        { id: 9, title: "Sarkar's Law of Evidence", author: "S.C. Sarkar", category: "Criminal Law", rating: 4.9, year: 2023, language: "English", coverBg: "#3B2F2F", desc: "Comprehensive treatise on the law of evidence, containing detailed references to modern electronic evidence and admissibility.", downloads: 1100, active: true },
        { id: 10, title: "Labour and Industrial Laws", author: "S.N. Misra", category: "Labour Law", rating: 4.3, year: 2021, language: "English", coverBg: "#7B3F00", desc: "A standard text book outlining trade unions, industrial disputes, social security, and wage legislation.", downloads: 220, active: false }
    ],
    caseLaws: [
        { id: 1, name: "Kesavananda Bharati v. State of Kerala", citation: "AIR 1973 SC 1461", court: "Supreme Court of India", date: "1973-04-24", category: "Constitution Law", url: "#" },
        { id: 2, name: "Maneka Gandhi v. Union of India", citation: "AIR 1978 SC 597", court: "Supreme Court of India", date: "1978-01-25", category: "Constitution Law", url: "#" },
        { id: 3, name: "Vishaka & Ors v. State of Rajasthan", citation: "AIR 1997 SC 3011", court: "Supreme Court of India", date: "1997-08-13", category: "Criminal Law", url: "#" },
        { id: 4, name: "Navtej Singh Johar v. Union of India", citation: "W. P. (Crl.) No. 76 of 2016", court: "Supreme Court of India", date: "2018-09-06", category: "Constitution Law", url: "#" },
        { id: 5, name: "K.S. Puttaswamy v. Union of India", citation: "(2017) 10 SCC 1", court: "Supreme Court of India", date: "2017-08-24", category: "Cyber Law", url: "#" },
        { id: 6, name: "Shreya Singhal v. Union of India", citation: "AIR 2015 SC 1523", court: "Supreme Court of India", date: "2015-03-24", category: "Cyber Law", url: "#" },
        { id: 7, name: "L. Chandra Kumar v. Union of India", citation: "AIR 1997 SC 1125", court: "Supreme Court of India", date: "1997-03-18", category: "Constitution Law", url: "#" },
        { id: 8, name: "D.K. Basu v. State of West Bengal", citation: "AIR 1997 SC 610", court: "Supreme Court of India", date: "1996-12-18", category: "Criminal Law", url: "#" },
        { id: 9, name: "M.C. Mehta v. Union of India", citation: "AIR 1987 SC 1086", court: "Supreme Court of India", date: "1986-12-20", category: "Civil Law", url: "#" },
        { id: 10, name: "T.S.R. Subramanian v. Union of India", citation: "(2013) 15 SCC 732", court: "Supreme Court of India", date: "2013-10-31", category: "Corporate Law", url: "#" }
    ],
    members: [
        { id: 1, name: "Adv. K. Rama Rao", enrollment: "AP/4023/2012", type: "Life Member", status: "Active", joinDate: "2012-06-15" },
        { id: 2, name: "Adv. Priyanka Sharma", enrollment: "D/1094/2018", type: "Ordinary Member", status: "Active", joinDate: "2018-11-20" },
        { id: 3, name: "Adv. Rahul Deshmukh", enrollment: "MAH/2083/2015", type: "Life Member", status: "Active", joinDate: "2015-03-10" },
        { id: 4, name: "Adv. Abha Chaurasia", enrollment: "UP/5112/2020", type: "Ordinary Member", status: "Active", joinDate: "2020-08-05" },
        { id: 5, name: "Adv. George Varghese", enrollment: "K/804/2008", type: "Life Member", status: "Suspended", joinDate: "2008-01-22" },
        { id: 6, name: "Adv. Sneha Kulkarni", enrollment: "MAH/3511/2019", type: "Ordinary Member", status: "Active", joinDate: "2019-09-14" },
        { id: 7, name: "Adv. Vikramjit Singh", enrollment: "PH/1202/2014", type: "Life Member", status: "Active", joinDate: "2014-04-18" },
        { id: 8, name: "Adv. Meera Nair", enrollment: "K/1305/2021", type: "Ordinary Member", status: "Pending Approval", joinDate: "2021-12-01" }
    ],
    readingHistory: [
        { id: 1, resource: "Indian Penal Code, 1860 (Sec 300)", date: "2026-06-25 09:15 AM", category: "Bare Acts", status: "Read Complete" },
        { id: 2, resource: "Kesavananda Bharati v. State of Kerala", date: "2026-06-24 04:30 PM", category: "Case Laws", status: "Bookmarked" },
        { id: 3, resource: "The Constitution of India", date: "2026-06-24 11:20 AM", category: "Digital Books", status: "Read Online" },
        { id: 4, resource: "Corporate Law Manual", date: "2026-06-23 02:45 PM", category: "Digital Books", status: "Downloaded" },
        { id: 5, resource: "Criminal Law Journal - Vol. 14", date: "2026-06-22 10:10 AM", category: "Legal Journals", status: "Read Online" }
    ],
    requestedBooks: []
};

// Global State
let state = {
    theme: localStorage.getItem('theme') || 'light',
    activeTab: 'dashboard',
    favorites: JSON.parse(localStorage.getItem('favorites')) || [1, 3],
    downloads: JSON.parse(localStorage.getItem('downloads')) || [4],
    caseLawSearch: '',
    caseLawSortColumn: 'date',
    caseLawSortDirection: 'desc',
    caseLawPage: 1,
    caseLawPageSize: 5,
    memberSearch: '',
    memberPage: 1,
    memberPageSize: 5,
    charts: {}
};

// Document Loaded
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    setupNavigation();
    initCharts();
    renderAllViews();
    setupEventListeners();
});

// Theme Management
function initTheme() {
    applyTheme(state.theme);
    const themeToggles = document.querySelectorAll('.theme-toggle');
    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
            localStorage.setItem('theme', state.theme);
            applyTheme(state.theme);
            updateChartsTheme();
        });
    });
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    const icons = document.querySelectorAll('.theme-toggle i');
    icons.forEach(icon => {
        if (theme === 'dark') {
            icon.className = 'bi bi-sun-fill';
            icon.style.color = '#D4AF37';
        } else {
            icon.className = 'bi bi-moon-fill';
            icon.style.color = '#0B3D91';
        }
    });
}

// Navigation / View Switcher
function setupNavigation() {
    const navLinks = document.querySelectorAll('.sidebar-link');
    const mobileOffcanvasEl = document.getElementById('sidebarOffcanvas');
    let offcanvasInstance = null;
    if (mobileOffcanvasEl) {
        offcanvasInstance = bootstrap.Offcanvas.getOrCreateInstance(mobileOffcanvasEl);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetTab = link.getAttribute('data-tab');
            if (targetTab === 'logout') {
                e.preventDefault();
                showToast("System Info", "You have been logged out of the system.", "secondary");
                return;
            }
            if (targetTab) {
                e.preventDefault();
                switchTab(targetTab);
                if (offcanvasInstance) {
                    offcanvasInstance.hide();
                }
            }
        });
    });

    // Handle branding click to navigate to dashboard
    const brand = document.querySelector('.navbar-brand-logo');
    if (brand) {
        brand.addEventListener('click', (e) => {
            e.preventDefault();
            switchTab('dashboard');
        });
    }
}

function switchTab(tabName) {
    state.activeTab = tabName;
    
    // Update active class on nav links (both desktop and mobile drawer)
    document.querySelectorAll('.sidebar-link').forEach(link => {
        if (link.getAttribute('data-tab') === tabName) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Hide all view elements and show target
    document.querySelectorAll('.view-pane').forEach(view => {
        view.classList.add('d-none');
    });

    const activeView = document.getElementById(`view-${tabName}`);
    if (activeView) {
        activeView.classList.remove('d-none');
        // Scroll to top of content
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        // Fallback placeholder
        const fallback = document.getElementById('view-placeholder');
        if (fallback) {
            fallback.classList.remove('d-none');
            document.getElementById('placeholder-title').innerText = tabName.charAt(0).toUpperCase() + tabName.slice(1).replace('-', ' ');
        }
    }

    // Trigger chart redraw if switching to reports/dashboard
    if (tabName === 'dashboard' || tabName === 'reports') {
        setTimeout(() => {
            initCharts();
        }, 150);
    }
}

// Render Engine
function renderAllViews() {
    renderFeaturedBooks();
    renderCategories();
    renderCaseLaws();
    renderDigitalLibrary();
    renderReadingHistory();
    renderMembers();
    renderBookRequests();
    updateDashboardStats();
}

function updateDashboardStats() {
    // Dynamic stat calculation
    document.getElementById('stat-total-books').innerText = mockDb.books.length;
    document.getElementById('stat-available-resources').innerText = mockDb.books.filter(b => b.active).length;
    document.getElementById('stat-digital-documents').innerText = mockDb.caseLaws.length + 15; // Mock offset
    document.getElementById('stat-active-members').innerText = mockDb.members.filter(m => m.status === 'Active').length;
    document.getElementById('stat-downloads').innerText = mockDb.books.reduce((acc, curr) => acc + curr.downloads, 0);
    document.getElementById('stat-research-papers').innerText = 38; // Constant mock
}

function renderFeaturedBooks() {
    const container = document.getElementById('featured-books-grid');
    if (!container) return;
    container.innerHTML = '';

    // Take top 4 books based on downloads/ratings
    const featuredList = mockDb.books.slice(0, 4);

    featuredList.forEach(book => {
        const isFav = state.favorites.includes(book.id);
        const card = createBookCardHtml(book, isFav);
        container.appendChild(card);
    });
}

function createBookCardHtml(book, isFav) {
    const col = document.createElement('div');
    col.className = 'col-xl-3 col-md-6 col-sm-12';
    
    col.innerHTML = `
        <div class="book-card">
            <div class="book-cover-container">
                <div class="book-cover-mock" style="background-color: ${book.coverBg};">
                    <div class="book-cover-badge">
                        <i class="bi bi-shield-check"></i> Verified
                    </div>
                    <div class="book-cover-title">${book.title}</div>
                    <div class="book-cover-author">${book.author}</div>
                </div>
                <button class="bookmark-btn ${isFav ? 'active' : ''}" data-id="${book.id}" aria-label="Bookmark resource">
                    <i class="bi ${isFav ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i>
                </button>
            </div>
            <div class="book-card-body">
                <div class="book-category">${book.category}</div>
                <h5 class="book-title text-truncate-2" title="${book.title}">${book.title}</h5>
                <p class="book-author">By ${book.author}</p>
                <div class="book-rating">
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-half"></i>
                    <span>${book.rating}</span>
                </div>
                <div class="book-card-footer">
                    <button class="btn btn-outline-primary btn-sm flex-grow-1 read-online-btn" data-id="${book.id}">
                        <i class="bi bi-book"></i> Read
                    </button>
                    <button class="btn btn-primary-custom btn-sm flex-grow-1 download-btn" data-id="${book.id}">
                        <i class="bi bi-download"></i> Get
                    </button>
                </div>
            </div>
        </div>
    `;

    // Event listener setup inside card
    const favBtn = col.querySelector('.bookmark-btn');
    favBtn.addEventListener('click', () => {
        toggleFavorite(book.id, favBtn);
    });

    const readBtn = col.querySelector('.read-online-btn');
    readBtn.addEventListener('click', () => {
        showToast("Access Grant", `Opening web reader for "${book.title}"...`, "success");
        // Log to reading history
        addToReadingHistory(book.title, book.category, "Read Online");
    });

    const downloadBtn = col.querySelector('.download-btn');
    downloadBtn.addEventListener('click', () => {
        showToast("Download Initialized", `Starting download of secure PDF for "${book.title}"...`, "primary");
        // Increment download counter & list
        if (!state.downloads.includes(book.id)) {
            state.downloads.push(book.id);
            localStorage.setItem('downloads', JSON.stringify(state.downloads));
            book.downloads += 1;
            updateDashboardStats();
        }
        addToReadingHistory(book.title, book.category, "Downloaded");
    });

    return col;
}

function toggleFavorite(bookId, element) {
    if (state.favorites.includes(bookId)) {
        state.favorites = state.favorites.filter(id => id !== bookId);
        element.classList.remove('active');
        element.querySelector('i').className = 'bi bi-bookmark';
        showToast("Favorites", "Removed from bookmarks.", "warning");
    } else {
        state.favorites.push(bookId);
        element.classList.add('active');
        element.querySelector('i').className = 'bi bi-bookmark-fill';
        showToast("Favorites", "Added to bookmarks.", "success");
    }
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
}

function addToReadingHistory(resourceName, category, status) {
    const now = new Date();
    const dateStr = now.getFullYear() + '-' + 
                    String(now.getMonth()+1).padStart(2, '0') + '-' + 
                    String(now.getDate()).padStart(2, '0') + ' ' + 
                    String(now.getHours() % 12 || 12).padStart(2, '0') + ':' + 
                    String(now.getMinutes()).padStart(2, '0') + 
                    (now.getHours() >= 12 ? ' PM' : ' AM');

    mockDb.readingHistory.unshift({
        id: mockDb.readingHistory.length + 1,
        resource: resourceName,
        date: dateStr,
        category: category,
        status: status
    });
    renderReadingHistory();
}

function renderCategories() {
    const container = document.getElementById('categories-grid');
    if (!container) return;
    container.innerHTML = '';

    const categories = [
        { name: "Constitution Law", icon: "bi-bank", count: 184 },
        { name: "Criminal Law", icon: "bi-shield-slash", count: 342 },
        { name: "Civil Law", icon: "bi-briefcase", count: 290 },
        { name: "Corporate Law", icon: "bi-building-gear", count: 120 },
        { name: "Family Law", icon: "bi-people", count: 98 },
        { name: "Labour Law", icon: "bi-person-workspace", count: 76 },
        { name: "Taxation Law", icon: "bi-cash-coin", count: 110 },
        { name: "Cyber Law", icon: "bi-laptop", count: 68 },
        { name: "Intellectual Property", icon: "bi-award", count: 52 },
        { name: "Arbitration", icon: "bi-vector-pen", count: 45 }
    ];

    categories.forEach(cat => {
        const col = document.createElement('div');
        col.className = 'col-lg-6 col-xl-4 col-sm-12';
        col.innerHTML = `
            <div class="category-card" style="cursor: pointer;">
                <div class="category-info">
                    <div class="category-icon">
                        <i class="bi ${cat.icon}"></i>
                    </div>
                    <div>
                        <div class="category-name">${cat.name}</div>
                        <div class="category-count">${cat.count} Resources</div>
                    </div>
                </div>
                <div class="category-arrow">
                    <i class="bi bi-chevron-right"></i>
                </div>
            </div>
        `;
        
        col.querySelector('.category-card').addEventListener('click', () => {
            // Navigate to catalog with this category filtered
            switchTab('library');
            const catSelect = document.getElementById('filter-category');
            if (catSelect) {
                catSelect.value = cat.name;
                triggerCatalogSearch();
            }
        });
        
        container.appendChild(col);
    });
}

// Case Laws Module (Search, Sort, Pagination)
function renderCaseLaws() {
    const tableBody = document.getElementById('case-laws-tbody');
    if (!tableBody) return;

    // Filter
    let filteredList = mockDb.caseLaws.filter(item => {
        const search = state.caseLawSearch.toLowerCase();
        return item.name.toLowerCase().includes(search) || 
               item.citation.toLowerCase().includes(search) || 
               item.court.toLowerCase().includes(search) || 
               item.category.toLowerCase().includes(search);
    });

    // Sort
    filteredList.sort((a, b) => {
        let valA = a[state.caseLawSortColumn];
        let valB = b[state.caseLawSortColumn];
        
        if (typeof valA === 'string') {
            valA = valA.toLowerCase();
            valB = valB.toLowerCase();
        }
        
        if (valA < valB) return state.caseLawSortDirection === 'asc' ? -1 : 1;
        if (valA > valB) return state.caseLawSortDirection === 'asc' ? 1 : -1;
        return 0;
    });

    // Pagination
    const totalItems = filteredList.length;
    const totalPages = Math.ceil(totalItems / state.caseLawPageSize) || 1;
    if (state.caseLawPage > totalPages) state.caseLawPage = totalPages;
    
    const startIndex = (state.caseLawPage - 1) * state.caseLawPageSize;
    const paginatedList = filteredList.slice(startIndex, startIndex + state.caseLawPageSize);

    // Render Rows
    tableBody.innerHTML = '';
    if (paginatedList.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">No case laws found matching the criteria.</td></tr>`;
    } else {
        paginatedList.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong class="text-dark">${item.name}</strong></td>
                <td><span class="badge-blue">${item.citation}</span></td>
                <td>${item.court}</td>
                <td>${item.date}</td>
                <td><span class="badge badge-gold bg-transparent">${item.category}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary read-case-btn" data-name="${item.name}">
                        <i class="bi bi-eye"></i> View
                    </button>
                </td>
            `;
            
            tr.querySelector('.read-case-btn').addEventListener('click', () => {
                showToast("Case Law Record", `Opening full legal docket for: ${item.name}`, "success");
                addToReadingHistory(item.name, "Case Laws", "Read Online");
            });
            tableBody.appendChild(tr);
        });
    }

    // Render Pagination Controls
    renderCaseLawPagination(totalPages);
}

function renderCaseLawPagination(totalPages) {
    const container = document.getElementById('case-laws-pagination');
    if (!container) return;
    container.innerHTML = '';

    // Previous Button
    const prevLi = document.createElement('li');
    prevLi.className = `page-item ${state.caseLawPage === 1 ? 'disabled' : ''}`;
    prevLi.innerHTML = `<a class="page-link" href="#" aria-label="Previous"><span aria-hidden="true">&laquo;</span></a>`;
    prevLi.addEventListener('click', (e) => {
        e.preventDefault();
        if (state.caseLawPage > 1) {
            state.caseLawPage--;
            renderCaseLaws();
        }
    });
    container.appendChild(prevLi);

    // Number Buttons
    for (let i = 1; i <= totalPages; i++) {
        const li = document.createElement('li');
        li.className = `page-item ${state.caseLawPage === i ? 'active' : ''}`;
        li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
        li.addEventListener('click', (e) => {
            e.preventDefault();
            state.caseLawPage = i;
            renderCaseLaws();
        });
        container.appendChild(li);
    }

    // Next Button
    const nextLi = document.createElement('li');
    nextLi.className = `page-item ${state.caseLawPage === totalPages ? 'disabled' : ''}`;
    nextLi.innerHTML = `<a class="page-link" href="#" aria-label="Next"><span aria-hidden="true">&raquo;</span></a>`;
    nextLi.addEventListener('click', (e) => {
        e.preventDefault();
        if (state.caseLawPage < totalPages) {
            state.caseLawPage++;
            renderCaseLaws();
        }
    });
    container.appendChild(nextLi);
}

// Digital Library Document Grids
function renderDigitalLibrary() {
    const container = document.getElementById('digital-library-grid');
    if (!container) return;
    container.innerHTML = '';

    const docs = [
        { title: "Bare Acts (Constitution & Codes)", icon: "bi-scale", desc: "Access verified, unamended and amended Bare Acts of India including IPC, CrPC, CPC, and Evidence Act.", count: "128 Acts", link: "bare-acts" },
        { title: "Government Notifications", icon: "bi-megaphone", desc: "Latest legislative notifications, gazette publications, and administrative directives from Union & State Govts.", count: "45 New", link: "digital-books" },
        { title: "Legal Journals & Reviews", icon: "bi-journal-richtext", desc: "Top Indian and global law journals, academic research papers, bar reviews, and legal digests.", count: "12 Subscribed", link: "legal-journals" },
        { title: "Judicial Precedents & Judgments", icon: "bi-briefcase-fill", desc: "Full text searchable database of landmark Supreme Court and High Court judgments from 1950 onwards.", count: "10,000+ Records", link: "case-laws" }
    ];

    docs.forEach(doc => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-sm-12';
        col.innerHTML = `
            <div class="doc-card d-flex flex-column justify-content-between h-100">
                <div>
                    <div class="doc-card-header">
                        <div class="doc-badge-icon">
                            <i class="bi ${doc.icon}"></i>
                        </div>
                        <span class="badge badge-gold bg-transparent">${doc.count}</span>
                    </div>
                    <h5 class="doc-title">${doc.title}</h5>
                    <p class="doc-desc">${doc.desc}</p>
                </div>
                <div class="doc-card-footer border-0 p-0 bg-transparent">
                    <button class="btn btn-link text-decoration-none p-0 doc-explore-btn text-primary-custom" data-link="${doc.link}">
                        Explore Repository <i class="bi bi-arrow-right align-middle ms-1"></i>
                    </button>
                </div>
            </div>
        `;
        
        col.querySelector('.doc-explore-btn').addEventListener('click', () => {
            switchTab(doc.link);
        });

        container.appendChild(col);
    });
}

// Reading History Timeline
function renderReadingHistory() {
    const container = document.getElementById('history-timeline');
    if (!container) return;
    container.innerHTML = '';

    const list = mockDb.readingHistory.slice(0, 5); // display 5 history items

    list.forEach(item => {
        const div = document.createElement('div');
        div.className = 'timeline-item';
        div.innerHTML = `
            <div class="timeline-marker"></div>
            <div class="timeline-date">${item.date}</div>
            <div class="timeline-title">${item.resource}</div>
            <div class="timeline-desc">Category: <strong>${item.category}</strong> &bull; Status: <span class="text-primary">${item.status}</span></div>
        `;
        container.appendChild(div);
    });
}

// Member Directory Page
function renderMembers() {
    const tableBody = document.getElementById('members-tbody');
    if (!tableBody) return;

    let filtered = mockDb.members.filter(m => {
        const search = state.memberSearch.toLowerCase();
        return m.name.toLowerCase().includes(search) || 
               m.enrollment.toLowerCase().includes(search) || 
               m.type.toLowerCase().includes(search) || 
               m.status.toLowerCase().includes(search);
    });

    // Pagination
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / state.memberPageSize) || 1;
    if (state.memberPage > totalPages) state.memberPage = totalPages;
    const startIndex = (state.memberPage - 1) * state.memberPageSize;
    const paginated = filtered.slice(startIndex, startIndex + state.memberPageSize);

    tableBody.innerHTML = '';
    if (paginated.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" class="text-center py-4 text-muted">No members found.</td></tr>`;
    } else {
        paginated.forEach(m => {
            let statusBadge = '';
            if (m.status === 'Active') statusBadge = '<span class="badge bg-success-subtle text-success border border-success-subtle">Active</span>';
            else if (m.status === 'Suspended') statusBadge = '<span class="badge bg-danger-subtle text-danger border border-danger-subtle">Suspended</span>';
            else statusBadge = '<span class="badge bg-warning-subtle text-warning border border-warning-subtle">Pending</span>';

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${m.name}</strong></td>
                <td><code>${m.enrollment}</code></td>
                <td>${m.type}</td>
                <td>${statusBadge}</td>
                <td>${m.joinDate}</td>
            `;
            tableBody.appendChild(tr);
        });
    }

    renderMemberPagination(totalPages);
}

function renderMemberPagination(totalPages) {
    const container = document.getElementById('members-pagination');
    if (!container) return;
    container.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
        const li = document.createElement('li');
        li.className = `page-item ${state.memberPage === i ? 'active' : ''}`;
        li.innerHTML = `<a class="page-link" href="#">${i}</a>`;
        li.addEventListener('click', (e) => {
            e.preventDefault();
            state.memberPage = i;
            renderMembers();
        });
        container.appendChild(li);
    }
}

// Book Request Form Handling
function renderBookRequests() {
    const tableBody = document.getElementById('requests-tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';
    if (mockDb.requestedBooks.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" class="text-center py-4 text-muted">No current book requests submitted. Use the form below to request a title.</td></tr>`;
    } else {
        mockDb.requestedBooks.forEach(req => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${req.name}</strong></td>
                <td>${req.author}</td>
                <td>${req.publisher || 'N/A'}</td>
                <td><span class="badge bg-info-subtle text-info border border-info-subtle">${req.category}</span></td>
                <td><span class="badge bg-warning text-dark">Pending Admin Review</span></td>
            `;
            tableBody.appendChild(tr);
        });
    }
}

// Event Listeners Configuration
function setupEventListeners() {
    // Top bar search submission (global search trigger)
    const searchForm = document.getElementById('global-search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const queryInput = searchForm.querySelector('input');
            const val = queryInput.value.trim();
            if (val) {
                showToast("Global Search", `Searching all archives for "${val}"...`, "primary");
                
                // Set library tab and search filters automatically
                switchTab('library');
                const catSearchInput = document.getElementById('search-catalog-input');
                if (catSearchInput) {
                    catSearchInput.value = val;
                    triggerCatalogSearch();
                }
            }
        });
    }

    // Case Laws Sorting
    document.querySelectorAll('#case-laws-table th[data-sort]').forEach(th => {
        th.style.cursor = 'pointer';
        th.addEventListener('click', () => {
            const col = th.getAttribute('data-sort');
            if (state.caseLawSortColumn === col) {
                state.caseLawSortDirection = state.caseLawSortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                state.caseLawSortColumn = col;
                state.caseLawSortDirection = 'asc';
            }
            // Update UI sorting indicator
            document.querySelectorAll('#case-laws-table th i').forEach(icon => {
                icon.className = 'bi bi-arrow-down-up ms-1 text-muted';
            });
            const directionIcon = state.caseLawSortDirection === 'asc' ? 'bi-arrow-up' : 'bi-arrow-down';
            th.querySelector('i').className = `bi ${directionIcon} ms-1 text-primary`;

            renderCaseLaws();
        });
    });

    // Case Laws Search Input
    const caseLawSearchInput = document.getElementById('case-laws-search');
    if (caseLawSearchInput) {
        caseLawSearchInput.addEventListener('input', (e) => {
            state.caseLawSearch = e.target.value;
            state.caseLawPage = 1;
            renderCaseLaws();
        });
    }

    // Member Search Input
    const memberSearchInput = document.getElementById('members-search');
    if (memberSearchInput) {
        memberSearchInput.addEventListener('input', (e) => {
            state.memberSearch = e.target.value;
            state.memberPage = 1;
            renderMembers();
        });
    }

    // Book Request Submission
    const reqForm = document.getElementById('book-request-form');
    if (reqForm) {
        reqForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('req-name').value.trim();
            const author = document.getElementById('req-author').value.trim();
            const publisher = document.getElementById('req-publisher').value.trim();
            const category = document.getElementById('req-category').value;
            const desc = document.getElementById('req-desc').value.trim();

            if (!name || !author || !category) {
                showToast("Validation Error", "Please fill in all required fields marked with *.", "danger");
                return;
            }

            // Save Request
            mockDb.requestedBooks.push({
                name, author, publisher, category, desc
            });

            showToast("Request Filed Successfully", `Your request for "${name}" has been registered in the database.`, "success");
            
            reqForm.reset();
            renderBookRequests();
        });

        reqForm.addEventListener('reset', () => {
            showToast("Form Reset", "Request form has been cleared.", "secondary");
        });
    }

    // Add Member Modal Setup
    const addMemberForm = document.getElementById('add-member-form');
    if (addMemberForm) {
        addMemberForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('m-name').value.trim();
            const enrollment = document.getElementById('m-enroll').value.trim();
            const type = document.getElementById('m-type').value;
            
            if (!name || !enrollment) {
                showToast("Validation Error", "Name and Enrollment details are mandatory.", "danger");
                return;
            }

            // Create Member
            const today = new Date().toISOString().split('T')[0];
            mockDb.members.unshift({
                id: mockDb.members.length + 1,
                name: "Adv. " + name,
                enrollment,
                type,
                status: "Active",
                joinDate: today
            });

            showToast("Member Enrolled", `Advocate ${name} has been enrolled successfully.`, "success");
            
            // Reset and close modal
            addMemberForm.reset();
            const modalEl = document.getElementById('addMemberModal');
            const modalInstance = bootstrap.Modal.getInstance(modalEl);
            if (modalInstance) modalInstance.hide();
            
            renderMembers();
            updateDashboardStats();
        });
    }

    // Catalog Search Event Listeners
    const catSearchBtn = document.getElementById('btn-catalog-search');
    if (catSearchBtn) {
        catSearchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            triggerCatalogSearch();
        });
    }

    const catResetBtn = document.getElementById('btn-catalog-reset');
    if (catResetBtn) {
        catResetBtn.addEventListener('click', (e) => {
            e.preventDefault();
            resetCatalogFilters();
        });
    }

    // Hero Section Quick Search Fields Connect
    const heroSearchBtn = document.getElementById('btn-hero-search');
    if (heroSearchBtn) {
        heroSearchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const titleVal = document.getElementById('hero-title').value.trim();
            const authorVal = document.getElementById('hero-author').value.trim();
            const categoryVal = document.getElementById('hero-category').value;
            const subjectVal = document.getElementById('hero-subject').value;
            const yearVal = document.getElementById('hero-year').value;

            // Go to library catalog page
            switchTab('library');
            
            // Map values to Library Page filters
            if (titleVal) document.getElementById('search-catalog-input').value = titleVal;
            if (authorVal) document.getElementById('filter-author').value = authorVal;
            if (categoryVal) document.getElementById('filter-category').value = categoryVal;
            if (yearVal) document.getElementById('filter-year').value = yearVal;

            triggerCatalogSearch();
            showToast("Search Filters Applied", "Showing catalog results matched from Dashboard Search.", "primary");
        });
    }
}

// Library Catalog Filter Logic
function triggerCatalogSearch() {
    const searchVal = document.getElementById('search-catalog-input').value.toLowerCase();
    const filterCat = document.getElementById('filter-category').value;
    const filterAuth = document.getElementById('filter-author').value.toLowerCase();
    const filterYear = document.getElementById('filter-year').value;
    const filterLang = document.getElementById('filter-language').value;

    const catalogGrid = document.getElementById('catalog-books-grid');
    if (!catalogGrid) return;

    let filtered = mockDb.books.filter(book => {
        const matchesText = book.title.toLowerCase().includes(searchVal) || 
                            book.author.toLowerCase().includes(searchVal) || 
                            book.desc.toLowerCase().includes(searchVal);
        const matchesCat = filterCat === "" || book.category === filterCat;
        const matchesAuth = filterAuth === "" || book.author.toLowerCase().includes(filterAuth);
        const matchesYear = filterYear === "" || book.year.toString() === filterYear;
        const matchesLang = filterLang === "" || book.language === filterLang;

        return matchesText && matchesCat && matchesAuth && matchesYear && matchesLang;
    });

    catalogGrid.innerHTML = '';
    
    if (filtered.length === 0) {
        catalogGrid.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-journal-x fs-1 text-muted mb-3 d-block"></i>
                <h5 class="text-muted">No resources match your current filter settings.</h5>
                <button class="btn btn-outline-secondary mt-2 btn-sm" onclick="resetCatalogFilters()">Reset Filters</button>
            </div>
        `;
    } else {
        filtered.forEach(book => {
            const isFav = state.favorites.includes(book.id);
            const card = createBookCardHtml(book, isFav);
            catalogGrid.appendChild(card);
        });
    }

    // Update results label
    const resultsCount = document.getElementById('catalog-results-count');
    if (resultsCount) {
        resultsCount.innerText = `Showing ${filtered.length} of ${mockDb.books.length} resources`;
    }
}

function resetCatalogFilters() {
    document.getElementById('search-catalog-input').value = '';
    document.getElementById('filter-category').value = '';
    document.getElementById('filter-author').value = '';
    document.getElementById('filter-year').value = '';
    document.getElementById('filter-language').value = '';
    
    triggerCatalogSearch();
    showToast("Filters Cleared", "Displaying complete E-Library collection.", "secondary");
}

// Toast Notifications Helper
function showToast(title, message, type = "primary") {
    const container = document.getElementById('toast-container-root');
    if (!container) return;

    let typeClass = 'bg-primary text-white';
    if (type === 'success') typeClass = 'bg-success text-white';
    else if (type === 'danger') typeClass = 'bg-danger text-white';
    else if (type === 'warning') typeClass = 'bg-warning text-dark';
    else if (type === 'secondary') typeClass = 'bg-secondary text-white';

    const toastEl = document.createElement('div');
    toastEl.className = `toast align-items-center ${typeClass} border-0`;
    toastEl.setAttribute('role', 'alert');
    toastEl.setAttribute('aria-live', 'assertive');
    toastEl.setAttribute('aria-atomic', 'true');
    toastEl.setAttribute('data-bs-delay', '4000');

    toastEl.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <strong>${title}</strong><br>${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;

    container.appendChild(toastEl);
    const toast = new bootstrap.Toast(toastEl);
    toast.show();

    // Clean up DOM after hide
    toastEl.addEventListener('hidden.bs.toast', () => {
        toastEl.remove();
    });
}

// Chart.js Implementations
function initCharts() {
    // Check if charts are already initialized, destroy them to avoid canvas overlay bugs on redraw
    if (Object.keys(state.charts).length > 0) {
        for (let key in state.charts) {
            state.charts[key].destroy();
        }
        state.charts = {};
    }

    const themeColors = getThemeChartColors();

    // Chart 1: Most Read Categories
    const ctx1 = document.getElementById('chart-categories');
    if (ctx1) {
        state.charts.categories = new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: ['Const Law', 'Criminal', 'Civil', 'Corporate', 'Cyber', 'IP Law'],
                datasets: [{
                    label: 'Advocate Queries',
                    data: [350, 480, 290, 180, 240, 150],
                    backgroundColor: themeColors.primary,
                    borderColor: themeColors.primaryBorder,
                    borderWidth: 1,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { backgroundColor: themeColors.tooltipBg, titleColor: themeColors.tooltipTxt, bodyColor: themeColors.tooltipTxt }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { color: themeColors.text } },
                    y: { grid: { color: themeColors.grid }, ticks: { color: themeColors.text } }
                }
            }
        });
    }

    // Chart 2: Monthly Downloads
    const ctx2 = document.getElementById('chart-downloads');
    if (ctx2) {
        state.charts.downloads = new Chart(ctx2, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'PDF Downloads',
                    data: [420, 580, 710, 680, 890, 1100],
                    borderColor: themeColors.secondary,
                    backgroundColor: themeColors.secondaryLight,
                    fill: true,
                    tension: 0.4,
                    borderWidth: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { backgroundColor: themeColors.tooltipBg, titleColor: themeColors.tooltipTxt, bodyColor: themeColors.tooltipTxt }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { color: themeColors.text } },
                    y: { grid: { color: themeColors.grid }, ticks: { color: themeColors.text } }
                }
            }
        });
    }

    // Chart 3: Resource Usage Share
    const ctx3 = document.getElementById('chart-usage');
    if (ctx3) {
        state.charts.usage = new Chart(ctx3, {
            type: 'doughnut',
            data: {
                labels: ['Books', 'Bare Acts', 'Journals', 'Case Laws', 'Papers'],
                datasets: [{
                    data: [40, 25, 15, 12, 8],
                    backgroundColor: [
                        '#0B3D91',
                        '#D4AF37',
                        '#2EC4B6',
                        '#9B5DE5',
                        '#F15BB5'
                    ],
                    borderWidth: themeColors.borderWidth,
                    borderColor: themeColors.bg
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            color: themeColors.text,
                            boxWidth: 12,
                            font: { size: 10 }
                        }
                    },
                    tooltip: { backgroundColor: themeColors.tooltipBg, titleColor: themeColors.tooltipTxt, bodyColor: themeColors.tooltipTxt }
                },
                cutout: '65%'
            }
        });
    }

    // Chart 4: Active Membership Growth
    const ctx4 = document.getElementById('chart-members');
    if (ctx4) {
        state.charts.members = new Chart(ctx4, {
            type: 'line',
            data: {
                labels: ['2021', '2022', '2023', '2024', '2025', '2026'],
                datasets: [{
                    label: 'Total Advocates',
                    data: [350, 480, 610, 780, 890, 1050],
                    borderColor: '#2EC4B6',
                    backgroundColor: 'rgba(46, 196, 182, 0.05)',
                    tension: 0.1,
                    borderWidth: 2,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { backgroundColor: themeColors.tooltipBg, titleColor: themeColors.tooltipTxt, bodyColor: themeColors.tooltipTxt }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { color: themeColors.text } },
                    y: { grid: { color: themeColors.grid }, ticks: { color: themeColors.text } }
                }
            }
        });
    }
}

function getThemeChartColors() {
    const isDark = state.theme === 'dark';
    return {
        text: isDark ? '#A0AEC0' : '#4A5568',
        grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
        primary: isDark ? 'rgba(125, 164, 255, 0.8)' : '#0B3D91',
        primaryBorder: isDark ? '#7DA4FF' : '#0B3D91',
        secondary: '#D4AF37',
        secondaryLight: isDark ? 'rgba(212, 175, 55, 0.1)' : 'rgba(212, 175, 55, 0.15)',
        tooltipBg: isDark ? '#1E222D' : '#ffffff',
        tooltipTxt: isDark ? '#ffffff' : '#12141C',
        bg: isDark ? '#1A1D26' : '#ffffff',
        borderWidth: isDark ? 2 : 1
    };
}

function updateChartsTheme() {
    if (Object.keys(state.charts).length === 0) return;
    
    const colors = getThemeChartColors();

    // Chart.js properties overrides
    ['categories', 'downloads', 'usage', 'members'].forEach(key => {
        const chart = state.charts[key];
        if (!chart) return;

        if (key === 'categories') {
            chart.data.datasets[0].backgroundColor = colors.primary;
            chart.data.datasets[0].borderColor = colors.primaryBorder;
            chart.options.scales.x.ticks.color = colors.text;
            chart.options.scales.y.ticks.color = colors.text;
            chart.options.scales.y.grid.color = colors.grid;
        } else if (key === 'downloads') {
            chart.data.datasets[0].backgroundColor = colors.secondaryLight;
            chart.options.scales.x.ticks.color = colors.text;
            chart.options.scales.y.ticks.color = colors.text;
            chart.options.scales.y.grid.color = colors.grid;
        } else if (key === 'usage') {
            chart.data.datasets[0].borderColor = colors.bg;
            chart.options.plugins.legend.labels.color = colors.text;
        } else if (key === 'members') {
            chart.options.scales.x.ticks.color = colors.text;
            chart.options.scales.y.ticks.color = colors.text;
            chart.options.scales.y.grid.color = colors.grid;
        }

        chart.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
        chart.options.plugins.tooltip.titleColor = colors.tooltipTxt;
        chart.options.plugins.tooltip.bodyColor = colors.tooltipTxt;

        chart.update();
    });
}
// Exporting globally for button inline triggers
window.resetCatalogFilters = resetCatalogFilters;
