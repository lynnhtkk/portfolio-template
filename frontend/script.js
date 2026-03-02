// Global Projects Database
const projectsData = [
    {
        id: 'taskflow',
        name: 'TaskFlow',
        shortDescription: 'A full-stack productivity app with real-time collaboration and Kanban board UI.',
        featuredImages: ['assets/project-dummy.jpg'],
        fullDescription: 'TaskFlow is a full-stack project management application I built to explore real-time collaboration at scale. I designed the React front-end with a drag-and-drop Kanban interface and engineered the Node.js/Express backend with WebSocket support for live updates. Data is persisted in MongoDB with an efficient schema for nested task hierarchies. Deployed on AWS using Docker containers orchestrated with ECS, with a CI/CD pipeline through GitHub Actions.',
        techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'WebSockets', 'Docker', 'AWS'],
        githubUrl: 'https://github.com/alexrivera-dev/taskflow',
        featuredOnHome: true
    },
    {
        id: 'cloudwatch-dashboard',
        name: 'CloudWatch Dashboard',
        shortDescription: 'A real-time infrastructure monitoring dashboard aggregating metrics from multiple cloud providers.',
        featuredImages: ['assets/project-dummy.jpg'],
        fullDescription: 'Built a unified monitoring dashboard that ingests live telemetry from AWS CloudWatch, GCP Monitoring, and Azure Monitor via their respective SDKs. A Python FastAPI backend normalizes the data into a common schema and pushes it to the React front-end over Server-Sent Events. The dashboard supports custom alert thresholds, time-range queries, and exportable reports — reducing mean time to detection for infrastructure incidents in a study group deployment.',
        techStack: ['Python', 'FastAPI', 'React', 'AWS SDK', 'PostgreSQL', 'Redis', 'Docker'],
        githubUrl: 'https://github.com/alexrivera-dev/cloudwatch-dashboard',
        featuredOnHome: true
    },
    {
        id: 'openchat',
        name: 'OpenChat',
        shortDescription: 'A secure, end-to-end encrypted real-time messaging application.',
        featuredImages: ['assets/project-dummy.jpg'],
        fullDescription: 'OpenChat is a real-time messaging app with end-to-end encryption using the Signal Protocol. I implemented the cryptographic handshake in TypeScript, built the chat UI in React, and wrote the presence and message relay server in Node.js backed by Redis pub/sub for horizontal scaling. User accounts and message metadata are stored in PostgreSQL. The project deepened my understanding of applied cryptography and stateful WebSocket architecture.',
        techStack: ['TypeScript', 'React', 'Node.js', 'Redis', 'PostgreSQL', 'WebSockets'],
        githubUrl: 'https://github.com/alexrivera-dev/openchat',
        featuredOnHome: true
    },
    {
        id: 'pathfinder',
        name: 'PathFinder',
        shortDescription: 'An interactive graph algorithm visualizer supporting Dijkstra, A*, BFS, and DFS.',
        featuredImages: ['assets/project-dummy.jpg'],
        fullDescription: 'PathFinder is a browser-based algorithm visualizer built with vanilla JavaScript and the HTML5 Canvas API — no frameworks, no dependencies. Users can draw custom mazes or generate them procedurally using recursive backtracking, then watch shortest-path and traversal algorithms animate step-by-step. The project was a deep dive into efficient canvas rendering, requestAnimationFrame scheduling, and making classic CS algorithms tangible through visuals.',
        techStack: ['JavaScript', 'HTML5 Canvas', 'CSS', 'HTML'],
        githubUrl: 'https://github.com/alexrivera-dev/pathfinder',
        featuredOnHome: false
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initChat();
    initProjects();
    initProjectDetailPage();
    initTerminal();
    playTypingAnimation();
});

// Theme Logic
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');

    // Check system preference if no saved theme
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-theme');
    }

    themeToggle.addEventListener('click', () => {
        // Trigger spin animation
        themeToggle.classList.remove('spin-anim');
        void themeToggle.offsetWidth; // Reflow to restart animation natively
        themeToggle.classList.add('spin-anim');

        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

// Navigation Logic
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.page-section');

    function showSection(targetId) {
        // Hide all sections and remove animation class
        sections.forEach(section => {
            section.classList.add('hidden');
            section.classList.remove('page-active');
        });

        // Strip inactive formatting
        navLinks.forEach(link => link.classList.remove('nav-active'));

        // Show the matched sector
        const targetSection = document.getElementById(targetId.replace('#', ''));
        if (targetSection) {
            targetSection.classList.remove('hidden');
            // Trigger browser reflow to effectively restart the fade-in animation
            void targetSection.offsetWidth;
            targetSection.classList.add('page-active');
        }

        // Apply visual active status to the triggering navigation link
        document.querySelectorAll(`.nav-link[href="${targetId}"]`).forEach(link => {
            link.classList.add('nav-active');
        });
    }

    // Attach event listeners to all links bridging sections
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                showSection(targetId);
                history.pushState(null, null, targetId); // sync browser URL
                window.scrollTo(0, 0); // explicitly reset window scroll

                if (targetId === '#home') {
                    playTypingAnimation();
                }
            }
        });
    });

    // Support deep-linking on initial payload
    const hash = window.location.hash || '#home';
    showSection(hash);

    // --- Hamburger menu toggle ---
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileNavOverlay = document.getElementById('mobile-nav-overlay');

    function closeMobileMenu() {
        if (!hamburgerBtn || !mobileNavOverlay) return;
        hamburgerBtn.classList.remove('is-open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        mobileNavOverlay.classList.remove('is-open');
        mobileNavOverlay.setAttribute('aria-hidden', 'true');
    }

    if (hamburgerBtn && mobileNavOverlay) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = hamburgerBtn.classList.toggle('is-open');
            hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
            mobileNavOverlay.classList.toggle('is-open', isOpen);
            mobileNavOverlay.setAttribute('aria-hidden', String(!isOpen));
        });

        // Close the menu when a mobile nav link is tapped
        mobileNavOverlay.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        // Close the menu when tapping anywhere outside the header
        document.addEventListener('click', (e) => {
            if (!hamburgerBtn.classList.contains('is-open')) return;
            const header = document.querySelector('header');
            if (header && !header.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
}

// Chat Overlay Logic
function initChat() {
    const chatOverlay = document.getElementById('chat-overlay');
    const openChatBtn = document.getElementById('open-chat-btn');
    const closeChatBtn = document.getElementById('close-chat-btn');
    const widgetContainer = document.querySelector('.chat-widget-container');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatContent = document.querySelector('.chat-content');
    const presetBtns = document.querySelectorAll('.preset-btn');

    // Replace with the URL of your deployed backend
    const API_URL = 'https://your-backend-url.example.com/api/chat';

    // NOTE: If you are running the backend locally, use the following URL.
    // And make sure that the backend's CORS settings permit `http://localhost:8000`
    // const API_URL = "http://localhost:8000/api/chat"

    // --- Open / Close overlay ---
    if (openChatBtn) {
        openChatBtn.addEventListener('click', () => {
            chatOverlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeChatBtn) {
        closeChatBtn.addEventListener('click', () => {
            chatOverlay.classList.add('hidden');
            document.body.style.overflow = '';
            if (widgetContainer) widgetContainer.classList.remove('active');
        });
    }

    // --- Expand pill on focus ---
    if (chatInput && widgetContainer) {
        chatInput.addEventListener('focus', () => {
            widgetContainer.classList.add('active');
        });
    }

    // --- Collapse pill on click outside ---
    document.addEventListener('click', (e) => {
        if (!widgetContainer || !widgetContainer.classList.contains('active')) return;
        const clickedInside = widgetContainer.contains(e.target);
        const clickedOpenBtn = openChatBtn && openChatBtn.contains(e.target);
        if (!clickedInside && !clickedOpenBtn) {
            widgetContainer.classList.remove('active');
        }
    });

    // --- Append a message to the chat ---
    function appendMessage(text, sender) {
        if (!chatContent) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;

        if (sender === 'bot') {
            const parsed = (typeof marked !== 'undefined') ? marked.parse(text) : text;
            msgDiv.innerHTML = `
                <span class="material-symbols-outlined text-primary" style="color: var(--primary);">face</span>
                <div class="bot-text">${parsed}</div>
            `;
        } else {
            msgDiv.innerHTML = `<p>${text}</p>`;
        }

        chatContent.appendChild(msgDiv);
        chatContent.scrollTop = chatContent.scrollHeight;
        return msgDiv;
    }

    // --- Handle sending a message ---
    async function handleSend() {
        const text = chatInput ? chatInput.value.trim() : '';
        if (!text) return;

        // Clear input and collapse presets
        if (chatInput) chatInput.value = '';
        if (widgetContainer) widgetContainer.classList.remove('active');

        // Show user message immediately
        appendMessage(text, 'user');

        // Show typing indicator
        const typingBubble = appendMessage('Typing...', 'bot');
        if (typingBubble) typingBubble.classList.add('typing-indicator');

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text })
            });

            // Remove typing indicator
            if (typingBubble) typingBubble.remove();

            if (response.status === 429) {
                appendMessage('Thank you for taking an interest in my profile! To ensure the security of my API and prevent potential service abuse, a daily limit of 30 messages is currently in place. You have reached this limit for today, but I would still love to connect. Please feel free to come back tomorrow or reach out to me directly via email!', 'bot');

                // Disable input and send button
                if (chatInput) {
                    chatInput.disabled = true;
                    chatInput.placeholder = "Daily limit reached.";
                    chatInput.style.cursor = 'not-allowed';
                }
                if (chatSendBtn) {
                    chatSendBtn.disabled = true;
                    chatSendBtn.style.cursor = 'not-allowed';
                    chatSendBtn.style.opacity = '0.5';
                }

                // Disable preset buttons
                presetBtns.forEach(btn => {
                    btn.disabled = true;
                    btn.style.cursor = 'not-allowed';
                    btn.style.opacity = '0.5';
                });

                return;
            }

            if (!response.ok) {
                throw new Error(`Server responded with ${response.status}`);
            }

            const data = await response.json();
            appendMessage(data.reply, 'bot');
        } catch (error) {
            // Remove typing indicator on error
            if (typingBubble && typingBubble.parentNode) typingBubble.remove();
            appendMessage('Sorry, I couldn\'t reach the server. Please try again later.', 'bot');
            console.error('Chat API error:', error);
        }
    }

    // --- Send button click ---
    if (chatSendBtn) {
        chatSendBtn.addEventListener('click', () => handleSend());
    }

    // --- Enter key to send ---
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSend();
            }
        });
    }

    // --- Preset buttons ---
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const prompt = btn.getAttribute('data-prompt');
            if (chatInput) chatInput.value = prompt;
            handleSend();
        });
    });
}

let typingTimer; // Global reference for the typing timeout

// Typewriter Animation Logic
function playTypingAnimation() {
    const textElement = document.getElementById('typewriter-text');
    if (!textElement) return;

    clearTimeout(typingTimer); // Clear ongoing animation to prevent overlapping glitches

    const textToType = 'Alex Rivera';
    let index = 0;
    textElement.textContent = ''; // Ensure it's clear before typing

    function typeChar() {
        if (index < textToType.length) {
            textElement.textContent += textToType.charAt(index);
            index++;
            typingTimer = setTimeout(typeChar, 100); // 100ms delay per character
        }
    }

    // Small initial delay before typing starts
    typingTimer = setTimeout(typeChar, 300);
}

// Dynamic Projects Rendering Logic
function initProjects() {
    const featuredGrid = document.querySelector('.featured-projects .mini-grid');
    const fullGrid = document.querySelector('.projects-container .full-grid');

    // Helper function to dynamically generate a project card's HTML string
    function createProjectCard(project) {
        // We add 'project-card' and 'data-project-id' for event delegation targeting
        return `
            <div class="card project-card" data-project-id="${project.id}" style="cursor: pointer;">
                <div class="card-img placeholder" style="background-image: url('${project.featuredImages[0]}'); background-size: cover; background-position: center; min-height: 15rem; border-radius: 8px; margin-bottom: 1.5rem; border: 1px solid var(--card-border);"></div>
                <h3 style="margin-bottom: 0.5rem;">${project.name}</h3>
                <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">${project.shortDescription}</p>
            </div>
        `;
    }

    // 1. Render Featured Projects Grid (on #home page)
    if (featuredGrid) {
        // Filter the array for projects explicitly flagged for the home page, capped at 3
        const featuredProjects = projectsData.filter(p => p.featuredOnHome).slice(0, 3);
        featuredGrid.innerHTML = featuredProjects.map(createProjectCard).join('');
    }

    // 2. Render Full Projects Grid (on #projects page)
    if (fullGrid) {
        // Map the entire array directly into the grid wrapper
        fullGrid.innerHTML = projectsData.map(createProjectCard).join('');
    }
}

// Full-Page Project Detail Logic
function initProjectDetailPage() {
    const detailPage = document.getElementById('project-detail-page');
    if (!detailPage) return;

    const backBtn = document.getElementById('project-back-btn');
    const galleryEl = document.getElementById('detail-gallery');
    const techStackEl = document.getElementById('detail-tech-stack');
    const linksEl = document.getElementById('detail-links');
    const descEl = document.getElementById('detail-description');
    const backTopBtn = document.getElementById('detail-back-top-btn');

    // Track which page section was active before opening detail
    let previousSection = null;

    function openProjectDetail(project) {
        // Remember the current active page section so back button can restore it
        previousSection = document.querySelector('.page-section:not(.hidden)');

        // --- 2. Gallery ---
        if (galleryEl) {
            if (!project.featuredImages || project.featuredImages.length === 0) {
                galleryEl.innerHTML = '';
            } else if (project.featuredImages.length === 1) {
                galleryEl.innerHTML = `<img src="${project.featuredImages[0]}" alt="${project.name}" class="detail-featured-image" />`;
            } else {
                const imagesHtml = project.featuredImages
                    .map(src => `<img src="${src}" alt="${project.name}" class="carousel-image" />`)
                    .join('');
                galleryEl.innerHTML = `
                    <div class="carousel-wrapper">
                        <div class="carousel-track">${imagesHtml}</div>
                        <button class="carousel-btn prev">&#10094;</button>
                        <button class="carousel-btn next">&#10095;</button>
                    </div>
                `;
                const track = galleryEl.querySelector('.carousel-track');
                galleryEl.querySelector('.carousel-btn.prev').addEventListener('click', () => {
                    track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
                });
                galleryEl.querySelector('.carousel-btn.next').addEventListener('click', () => {
                    track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
                });
            }
        }

        // --- 3. Tech Stack ---
        if (techStackEl) {
            const chips = project.techStack
                ? project.techStack.map(t => `<span class="tech-chip">${t}</span>`).join('')
                : '';
            techStackEl.innerHTML = `
                <h4>Tech Stack</h4>
                <div class="detail-tech-chips">${chips}</div>
            `;
        }

        // --- 4. Links ---
        if (linksEl) {
            const githubIcon = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`;
            let linksHtml = '';
            if (project.githubUrl) {
                linksHtml += `<a href="${project.githubUrl}" target="_blank" rel="noopener" class="detail-link-btn">${githubIcon} View on GitHub</a>`;
            }
            if (project.liveUrl) {
                linksHtml += `<a href="${project.liveUrl}" target="_blank" rel="noopener" class="detail-link-btn">
                    <span class="material-symbols-outlined" style="font-size:1rem;">open_in_new</span> Live Demo
                </a>`;
            }
            linksEl.innerHTML = linksHtml;
        }

        // --- 5. Description ---
        if (descEl) {
            descEl.innerHTML = `
                <h2>${project.name}</h2>
                <p>${project.fullDescription || project.description || ''}</p>
            `;
        }

        // --- Show detail page, hide previous section ---
        document.querySelectorAll('.page-section').forEach(s => s.classList.add('hidden'));
        detailPage.classList.remove('hidden');
        detailPage.scrollTop = 0;
        document.body.style.overflow = 'hidden'; // let detailPage handle scrolling
    }

    function closeProjectDetail() {
        detailPage.classList.add('hidden');
        document.body.style.overflow = '';
        // Restore previously active page section
        if (previousSection) {
            previousSection.classList.remove('hidden');
        } else {
            // Fallback: show home section
            const home = document.getElementById('home');
            if (home) home.classList.remove('hidden');
        }
    }

    // Back button
    if (backBtn) backBtn.addEventListener('click', closeProjectDetail);

    // Back to top
    if (backTopBtn) {
        backTopBtn.addEventListener('click', () => {
            detailPage.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Escape key to go back
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !detailPage.classList.contains('hidden')) {
            closeProjectDetail();
        }
    });

    // Event delegation: handle clicks on project cards anywhere on the page
    document.body.addEventListener('click', (e) => {
        if (!e.target || typeof e.target.closest !== 'function') return;
        const card = e.target.closest('.project-card');
        if (!card) return;
        const projectId = card.getAttribute('data-project-id');
        const project = projectsData.find(p => String(p.id) === String(projectId));
        if (project) openProjectDetail(project);
    });
}

// ASCII Art Banner for the Terminal
const TERMINAL_BANNER = `$$\\      $$\\ $$$$$$$$\\ $$\\       $$$$$$\\   $$$$$$\\  $$\\      $$\\ $$$$$$$$\\ 
$$ | $\\  $$ |$$  _____|$$ |     $$  __$$\\ $$  __$$\\ $$$\\    $$$ |$$  _____|
$$ |$$$\\ $$ |$$ |      $$ |     $$ /  \\__|$$ /  $$ |$$$$\\  $$$$ |$$ |      
$$ $$ $$\\$$ |$$$$$\\    $$ |     $$ |      $$ |  $$ |$$\\$$\\$$ $$ |$$$$$\\    
$$$$  _$$$$ |$$  __|   $$ |     $$ |      $$ |  $$ |$$ \\$$$  $$ |$$  __|   
$$$  / \\$$$ |$$ |      $$ |     $$ |  $$\\ $$ |  $$ |$$ |\\$  /$$ |$$ |      
$$  /   \\$$ |$$$$$$$$\\ $$$$$$$$\\\\$$$$$$  | $$$$$$  |$$ | \\_/ $$ |$$$$$$$$\\ 
\\__/     \\__|\\________|\\________|\\______/  \\______/ \\__|     \\__|\\________|
`;

// ===== Terminal Interface Logic =====
function initTerminal() {
    const trigger = document.getElementById('terminal-trigger');
    const overlay = document.getElementById('full-terminal-overlay');
    const container = document.getElementById('terminal-container');
    const output = document.getElementById('terminal-output');
    const input = document.getElementById('terminal-input');
    const visibleInput = document.getElementById('visible-input');

    // Safety check: bail if any critical element is missing
    if (!trigger || !overlay || !container || !output || !input || !visibleInput) return;

    // --- Open Terminal ---
    function openTerminal(e) {
        // Calculate bottom-center of the trigger for a liquid-expand origin
        if (e) {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = rect.left + (rect.width / 2);
            const y = rect.bottom;
            overlay.style.setProperty('--click-x', `${x}px`);
            overlay.style.setProperty('--click-y', `${y}px`);
        }

        overlay.classList.add('terminal-open');
        document.body.style.overflow = 'hidden';

        // Clear previous session and inject ASCII banner + welcome message
        output.innerHTML = '';
        appendOutput(`<pre class="ascii-art">${TERMINAL_BANNER}</pre>`);
        appendOutput("Welcome to Termfolio, Alex Rivera's Portfolio Terminal.");
        appendOutput("Type <span style='color:#8b5cf6;'>help</span> to see available commands.\n");

        // Focus the input field immediately
        setTimeout(() => input.focus(), 50);
    }

    // --- Close Terminal ---
    function closeTerminal() {
        overlay.classList.remove('terminal-open');
        document.body.style.overflow = '';
        input.value = '';
        visibleInput.textContent = '';
    }

    // --- Append a line of output to the terminal ---
    function appendOutput(html) {
        const line = document.createElement('div');
        line.innerHTML = html;
        output.appendChild(line);
        // Autoscroll the container to the bottom
        container.scrollTop = container.scrollHeight;
    }

    // --- Append the user's command as an echoed prompt line ---
    function appendCommand(cmd) {
        appendOutput(`<span class="term-user">visitor</span><span class="term-at">@</span><span class="term-host">alexrivera.dev</span><span class="term-symbol">:~$</span> <span class="term-command">${cmd}</span>`);
    }

    // --- Process the entered command ---
    function processCommand(cmd) {
        const rawCmd = cmd.trim();
        const command = rawCmd.toLowerCase();
        if (!command) return; // Ignore empty input

        // Echo the command back into the output
        appendCommand(rawCmd);

        // Handle 'echo' separately since it takes arguments
        if (command.startsWith('echo ')) {
            appendOutput(rawCmd.substring(5));
            return;
        }
        if (command === 'echo') {
            appendOutput('');
            return;
        }

        switch (command) {
            case 'help':
                appendOutput(`<pre style="margin:0.5rem 0;line-height:1.6;">  <span style="color:#8b5cf6;">about</span>      - about Alex Rivera
  <span style="color:#8b5cf6;">clear</span>      - clear the terminal
  <span style="color:#8b5cf6;">dark</span>       - switch to dark theme
  <span style="color:#8b5cf6;">echo</span>       - print out anything
  <span style="color:#8b5cf6;">education</span>  - my education background
  <span style="color:#8b5cf6;">exit</span>       - close the terminal
  <span style="color:#8b5cf6;">light</span>      - switch to light theme
  <span style="color:#8b5cf6;">projects</span>   - view featured projects
  <span style="color:#8b5cf6;">pwd</span>        - print current working directory
  <span style="color:#8b5cf6;">socials</span>    - check out my social accounts
  <span style="color:#8b5cf6;">whoami</span>     - about current user</pre>`);
                break;

            case 'about':
                appendOutput(`👨🏻‍💻 Computer Science student at MIT, passionate about full-stack development, cloud-native infrastructure, and open-source software.
                    My focus is on building reliable, scalable applications from the front-end all the way down to the infrastructure layer.
                    Currently based in Cambridge, MA. Open to internship and full-time software engineering opportunities.<br>`);
                break;

            case 'dark':
                overlay.classList.remove('force-term-light');
                overlay.classList.add('force-term-dark');
                appendOutput('Theme set to dark mode.');
                break;

            case 'light':
                overlay.classList.remove('force-term-dark');
                overlay.classList.add('force-term-light');
                appendOutput('Theme set to light mode.');
                break;

            case 'whoami':
                const ua = navigator.userAgent;
                let os = "UnknownOS";
                if (ua.indexOf("Win") !== -1) os = "Windows";
                else if (ua.indexOf("Android") !== -1) os = "Android";
                else if (ua.indexOf("like Mac") !== -1) os = "iOS";
                else if (ua.indexOf("Mac") !== -1) os = "MacOS";
                else if (ua.indexOf("Linux") !== -1) os = "Linux";

                let browser = "UnknownBrowser";
                if (ua.indexOf("Firefox") !== -1) browser = "Firefox";
                else if (ua.indexOf("OPR") !== -1 || ua.indexOf("Opera") !== -1) browser = "Opera";
                else if (ua.indexOf("Edg") !== -1) browser = "Edge";
                else if (ua.indexOf("Chrome") !== -1) browser = "Chrome";
                else if (ua.indexOf("Safari") !== -1) browser = "Safari";

                appendOutput(`visitor@${os}-${browser}`);
                break;

            case 'pwd':
                appendOutput('/home/visitor');
                break;

            case 'education':
                appendOutput(`<span style="color:#3b82f6;font-weight:600;">Education:</span>`);
                appendOutput(`  🎓 <span style="color:#8b5cf6;">Massachusetts Institute of Technology (MIT)</span>`);
                appendOutput(`     B.Sc. Computer Science — 2022–Present`);
                appendOutput(`     Cambridge, MA, USA<br>`);
                break;

            case 'projects':
                appendOutput(`<span style="color:#3b82f6;font-weight:600;">Featured Projects:</span>`);
                projectsData.forEach(p => {
                    appendOutput(`  → <span style="color:#8b5cf6;">${p.name}</span> — ${p.shortDescription}`);
                });
                appendOutput('');
                break;

            case 'socials':
                appendOutput(`<span style="color:#3b82f6;font-weight:600;">Socials:</span>`);
                appendOutput(`  GitHub   → <a href="https://github.com/alexrivera-dev" target="_blank" style="color:#8b5cf6;">github.com/alexrivera-dev</a>`);
                appendOutput(`  LinkedIn → <a href="https://linkedin.com/in/alexrivera-dev" target="_blank" style="color:#8b5cf6;">linkedin.com/in/alexrivera-dev</a>`);
                appendOutput(`  Email    → <a href="mailto:alex.rivera@example.com" style="color:#8b5cf6;">alex.rivera@example.com</a><br>`);
                break;

            case 'clear':
                output.innerHTML = '';
                break;

            case 'exit':
                closeTerminal();
                return;

            default:
                appendOutput(`command not found: ${rawCmd}. Type <span style="color:#8b5cf6;">help</span> to see available commands.`);
                break;
        }
    }

    // --- Event Listeners ---

    // Click the minimalist trigger to open the terminal
    trigger.addEventListener('click', (e) => openTerminal(e));

    // Clicking anywhere on the terminal background refocuses the input
    overlay.addEventListener('click', (e) => {
        // Don't steal focus from links in the output
        if (e.target.tagName !== 'A') {
            input.focus();
        }
    });

    // Mirror input value to visible span on every keystroke
    input.addEventListener('input', () => {
        visibleInput.textContent = input.value;
    });

    // Handle keyboard input on the terminal
    input.addEventListener('keydown', (e) => {
        // CTRL+U: Erase from cursor to beginning of line
        if (e.ctrlKey && e.key === 'u') {
            e.preventDefault();
            const pos = input.selectionStart;
            input.value = input.value.substring(pos);
            input.setSelectionRange(0, 0);
            visibleInput.textContent = input.value;
            return;
        }

        // CTRL+K: Erase from cursor to end of line
        if (e.ctrlKey && e.key === 'k') {
            e.preventDefault();
            const pos = input.selectionStart;
            input.value = input.value.substring(0, pos);
            visibleInput.textContent = input.value;
            return;
        }

        // Enter: process command or echo empty prompt
        if (e.key === 'Enter') {
            e.preventDefault();
            const cmd = input.value;
            input.value = '';
            visibleInput.textContent = '';

            if (!cmd.trim()) {
                // Empty enter — just echo a blank prompt line
                appendCommand('');
            } else {
                processCommand(cmd);
            }
        }
    });
}
