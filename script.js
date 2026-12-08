function getSavedTheme() {
    try {
        return localStorage.getItem('portfolio_theme');
    } catch (err) {
        return null;
    }
}

function saveTheme(mode) {
    try {
        localStorage.setItem('portfolio_theme', mode);
    } catch (err) {
        return;
    }
}

if (getSavedTheme() === 'dark') {
    document.body.classList.add('dark-mode');
}

function escapeHtml(text) {
    const divElement = document.createElement('div');
    divElement.textContent = text == null ? '' : String(text);
    return divElement.innerHTML;
}

const projectList = [
    {
        title: 'MediaLog Web Application',
        category: 'web',
        tech: 'HTML, CSS, JavaScript, Node.js, Express',
        year: 2026,
        summary: 'Full-stack media catalog and review platform featuring session login, personal ranked logs, review voting, and a persistent dark-mode toggle.'
    },
    {
        title: 'LastCall 3D Wave Survival',
        category: 'unity',
        tech: 'Unity 3D, C#',
        year: 2026,
        summary: 'Collaborative 3D survival game featuring dynamic enemy wave spawners, rank progression UI, and menu state transitions.'
    },
    {
        title: '3D Castle Environment & Combat Demo',
        category: 'unity',
        tech: 'Unity 3D, ProBuilder, C#',
        year: 2026,
        summary: 'Custom terrain and ProBuilder castle level integrating spatial audio, dynamic music transitions, and enemy AI combat.'
    },
    {
        title: 'WordSearch Grid Generator',
        category: 'java',
        tech: 'Java, Eclipse IDE',
        year: 2026,
        summary: 'Multi-class object-oriented application generating customizable word-search grids with horizontal, vertical, and diagonal overlaps.'
    },
    {
        title: 'Custom Generic Data Structures',
        category: 'java',
        tech: 'Java',
        year: 2026,
        summary: 'From-scratch implementations of generic hash maps, priority queues, array/linked stacks and queues, and recursive backtracking solvers.'
    },
    {
        title: 'Battleship & Markov Text Suite',
        category: 'python',
        tech: 'Python',
        year: 2026,
        summary: 'Collection of data-driven Python programs including a Battleship game simulator, a Markov chain text generator, and CSV statistical analyzers.'
    }
];

function renderNav() {
    const navElement = document.getElementById('nav');
    if (!navElement) return;

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const isDark = document.body.classList.contains('dark-mode');

    navElement.innerHTML =
        '<button id="themeToggleBtn" class="theme-btn" type="button">'
        + (isDark ? 'Light Mode' : 'Dark Mode') + '</button>'
        + '<a href="index.html"' + (currentPath === 'index.html' ? ' class="active"' : '') + '>About</a>'
        + '<a href="projects.html"' + (currentPath === 'projects.html' ? ' class="active"' : '') + '>Projects</a>'
        + '<a href="experience.html"' + (currentPath === 'experience.html' ? ' class="active"' : '') + '>Experience</a>';

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const darkActive = document.body.classList.toggle('dark-mode');
            saveTheme(darkActive ? 'dark' : 'light');
            themeBtn.textContent = darkActive ? 'Light Mode' : 'Dark Mode';
        });
    }
}

function renderProjects() {
    const gridElement = document.getElementById('projectGrid');
    if (!gridElement) return;

    const selectedCategory = document.getElementById('categoryFilter').value;
    const searchQuery = document.getElementById('searchBox').value.trim().toLowerCase();

    const filteredProjects = projectList.filter(item => {
        const matchesCategory = !selectedCategory || item.category === selectedCategory;
        const matchesSearch = !searchQuery
            || item.title.toLowerCase().includes(searchQuery)
            || item.tech.toLowerCase().includes(searchQuery)
            || item.summary.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (filteredProjects.length === 0) {
        gridElement.innerHTML = '<p>No matching projects found.</p>';
        return;
    }

    gridElement.innerHTML = filteredProjects.map(item =>
        '<div class="card">'
        + '<h3>' + escapeHtml(item.title) + '</h3>'
        + '<p class="muted">' + escapeHtml(item.tech) + ' · ' + escapeHtml(item.year) + '</p>'
        + '<p>' + escapeHtml(item.summary) + '</p>'
        + '</div>'
    ).join('');
}

function initPage() {
    renderNav();
    const categorySelect = document.getElementById('categoryFilter');
    const searchInput = document.getElementById('searchBox');
    if (categorySelect && searchInput) {
        categorySelect.addEventListener('change', renderProjects);
        searchInput.addEventListener('input', renderProjects);
        renderProjects();
    }
}

initPage();