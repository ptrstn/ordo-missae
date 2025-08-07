/**
 * JavaScript for Ordo Missae - Enhanced functionality
 * Features: Toggle explanations, navigation, dialog formatting, scroll spy
 */

(function() {
    'use strict';
    
    // State management
    let explanationsVisible = true;
    let navigationOpen = false;
    let toggleButton;
    let navToggleButton;
    let sidebar;
    let chapterIndicator;
    let currentChapter = '';
    
    /**
     * Initialize all functionality when DOM is loaded
     */
    function initialize() {
        createUI();
        createNavigation();
        setupEventListeners();
        fixTableColumns();
        formatDialogElements();
        formatBibleVerses();
        initializeScrollSpy();
        
        // Initial state - show all explanations
        showAllExplanations();
    }
    
    /**
     * Create UI elements
     */
    function createUI() {
        // Create explanation toggle button
        toggleButton = document.createElement('button');
        toggleButton.className = 'explanation-toggle';
        toggleButton.innerHTML = '📖 Erklärungen ausblenden';
        toggleButton.setAttribute('aria-label', 'Erklärungen ein- oder ausblenden');
        toggleButton.setAttribute('title', 'Alle Erklärungen (graue Kästen) ein- oder ausblenden');
        document.body.appendChild(toggleButton);
        
        // Create navigation toggle button
        navToggleButton = document.createElement('button');
        navToggleButton.className = 'nav-toggle';
        navToggleButton.innerHTML = '☰';
        navToggleButton.setAttribute('aria-label', 'Navigation öffnen/schließen');
        navToggleButton.setAttribute('title', 'Kapitelliste ein- oder ausblenden');
        document.body.appendChild(navToggleButton);
        
        // Create chapter indicator
        chapterIndicator = document.createElement('div');
        chapterIndicator.className = 'chapter-indicator';
        chapterIndicator.innerHTML = 'Ordo Missæ';
        document.body.appendChild(chapterIndicator);
    }
    
    /**
     * Set up event listeners
     */
    function setupEventListeners() {
        toggleButton.addEventListener('click', toggleExplanations);
        navToggleButton.addEventListener('click', toggleNavigation);
        
        // Keyboard accessibility
        document.addEventListener('keydown', function(e) {
            // Toggle explanations with Ctrl+E or Alt+E
            if ((e.ctrlKey || e.altKey) && e.key === 'e') {
                e.preventDefault();
                toggleExplanations();
            }
            // Toggle navigation with Ctrl+N or Alt+N
            if ((e.ctrlKey || e.altKey) && e.key === 'n') {
                e.preventDefault();
                toggleNavigation();
            }
            // Close navigation with Escape
            if (e.key === 'Escape' && navigationOpen) {
                toggleNavigation();
            }
        });
        
        // Close navigation when clicking outside
        document.addEventListener('click', function(e) {
            if (navigationOpen && sidebar && !sidebar.contains(e.target) && e.target !== navToggleButton) {
                toggleNavigation();
            }
        });
        
        // Scroll spy
        window.addEventListener('scroll', throttle(updateScrollSpy, 100));
    }
    
    /**
     * Toggle visibility of all explanations
     */
    function toggleExplanations() {
        explanationsVisible = !explanationsVisible;
        
        if (explanationsVisible) {
            showAllExplanations();
            toggleButton.innerHTML = '📖 Erklärungen ausblenden';
            toggleButton.setAttribute('title', 'Alle Erklärungen (graue Kästen) ausblenden');
        } else {
            hideAllExplanations();
            toggleButton.innerHTML = '📖 Erklärungen einblenden';
            toggleButton.setAttribute('title', 'Alle Erklärungen (graue Kästen) einblenden');
        }
        
        // Add visual feedback
        toggleButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            toggleButton.style.transform = 'scale(1)';
        }, 100);
    }
    
    /**
     * Show all blockquote explanations with fade-in effect
     */
    function showAllExplanations() {
        const blockquotes = document.querySelectorAll('blockquote');
        
        blockquotes.forEach((blockquote, index) => {
            // Remove hidden class
            blockquote.classList.remove('hidden');
            
            // Add fade-in animation with slight delay for each element
            setTimeout(() => {
                blockquote.classList.add('fade-in');
                blockquote.style.opacity = '1';
            }, index * 50); // Stagger the animations
            
            // Clean up animation class
            setTimeout(() => {
                blockquote.classList.remove('fade-in');
            }, 300 + (index * 50));
        });
    }
    
    /**
     * Hide all blockquote explanations with fade-out effect
     */
    function hideAllExplanations() {
        const blockquotes = document.querySelectorAll('blockquote');
        
        blockquotes.forEach((blockquote, index) => {
            // Add fade-out animation
            blockquote.classList.add('fade-out');
            blockquote.style.opacity = '0';
            
            // Hide after animation completes
            setTimeout(() => {
                blockquote.classList.add('hidden');
                blockquote.classList.remove('fade-out');
            }, 300);
        });
    }
    
    /**
     * Count visible explanations for accessibility
     */
    function updateToggleButtonText() {
        const totalExplanations = document.querySelectorAll('blockquote').length;
        const visibleExplanations = document.querySelectorAll('blockquote:not(.hidden)').length;
        
        if (visibleExplanations === 0) {
            toggleButton.setAttribute('aria-label', `Alle ${totalExplanations} Erklärungen sind ausgeblendet`);
        } else if (visibleExplanations === totalExplanations) {
            toggleButton.setAttribute('aria-label', `Alle ${totalExplanations} Erklärungen sind sichtbar`);
        } else {
            toggleButton.setAttribute('aria-label', `${visibleExplanations} von ${totalExplanations} Erklärungen sind sichtbar`);
        }
    }
    
    /**
     * Handle responsive layout changes
     */
    function handleResize() {
        // Adjust button position on mobile
        if (window.innerWidth <= 768) {
            toggleButton.style.position = 'static';
            toggleButton.style.width = '100%';
            toggleButton.style.marginBottom = '20px';
        } else {
            toggleButton.style.position = 'fixed';
            toggleButton.style.width = 'auto';
            toggleButton.style.marginBottom = '0';
        }
    }
    
    /**
     * Save user preference to localStorage
     */
    function savePreference() {
        try {
            localStorage.setItem('ordo-missae-explanations-visible', explanationsVisible);
        } catch (e) {
            // localStorage might not be available (e.g., in private browsing)
            console.log('Could not save preference to localStorage');
        }
    }
    
    /**
     * Load user preference from localStorage
     */
    function loadPreference() {
        try {
            const saved = localStorage.getItem('ordo-missae-explanations-visible');
            if (saved !== null) {
                explanationsVisible = saved === 'true';
            }
        } catch (e) {
            // localStorage might not be available
            console.log('Could not load preference from localStorage');
        }
    }
    
    /**
     * Create hierarchical navigation sidebar
     */
    function createNavigation() {
        sidebar = document.createElement('nav');
        sidebar.className = 'nav-sidebar';
        
        const title = document.createElement('h3');
        title.textContent = 'Navigation';
        sidebar.appendChild(title);
        
        const ul = document.createElement('ul');
        
        // Wait a bit for DOM to be fully ready, then find headings
        setTimeout(() => {
            const allHeadings = document.querySelectorAll('h2, h3');
            // Filter out navigation title and any headings inside nav-sidebar
            const headings = Array.from(allHeadings).filter(heading => {
                return !heading.closest('.nav-sidebar') && heading.textContent.trim() !== 'Navigation';
            });
            console.log(`Found ${headings.length} headings total`); // Debug
            
            let currentChapterItem = null;
            let currentSubList = null;
            let chapterCount = 0;
            let subCount = 0;
            
            headings.forEach((heading, index) => {
                console.log(`Processing heading ${index + 1}: ${heading.tagName} - "${heading.textContent}"`); // Debug
                
                const li = document.createElement('li');
                const a = document.createElement('a');
                
                if (heading.tagName === 'H2') {
                    // Main chapter
                    chapterCount++;
                    subCount = 0;
                    const id = `chapter-${chapterCount}`;
                    heading.id = id;
                    
                    a.href = `#${id}`;
                    a.textContent = heading.textContent;
                    a.className = 'chapter-main';
                    
                    // Add expand/collapse toggle for chapters with subsections
                    const toggle = document.createElement('span');
                    toggle.className = 'chapter-toggle';
                    toggle.innerHTML = '▶';
                    toggle.style.display = 'none'; // Initially hidden, shown if subsections exist
                    
                    a.appendChild(toggle);
                    
                    // Click handler for main chapter
                    a.addEventListener('click', function(e) {
                        e.preventDefault();
                        
                        // Check if clicking on toggle
                        if (e.target.classList.contains('chapter-toggle')) {
                            toggleSubsections(li);
                        } else {
                            heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            // Close navigation on mobile after clicking
                            if (window.innerWidth <= 768) {
                                toggleNavigation();
                            }
                        }
                    });
                    
                    li.appendChild(a);
                    ul.appendChild(li);
                    
                    currentChapterItem = li;
                    currentSubList = null;
                    
                } else if (heading.tagName === 'H3') {
                    // Subsection - but if no current chapter, create a standalone entry
                    if (!currentChapterItem) {
                        // Create a standalone H3 entry
                        chapterCount++;
                        const id = `chapter-${chapterCount}`;
                        heading.id = id;
                        
                        a.href = `#${id}`;
                        a.textContent = heading.textContent;
                        a.className = 'chapter-main'; // Treat as main chapter
                        
                        a.addEventListener('click', function(e) {
                            e.preventDefault();
                            heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            if (window.innerWidth <= 768) {
                                toggleNavigation();
                            }
                        });
                        
                        li.appendChild(a);
                        ul.appendChild(li);
                        
                    } else {
                        // Regular subsection under current chapter
                        subCount++;
                        const id = `chapter-${chapterCount}-${subCount}`;
                        heading.id = id;
                        
                        // Create subsection list if it doesn't exist
                        if (!currentSubList) {
                            currentSubList = document.createElement('ul');
                            currentSubList.className = 'nav-subsections'; // Start collapsed
                            currentChapterItem.appendChild(currentSubList);
                            
                            // Show the toggle arrow for the parent chapter
                            const toggle = currentChapterItem.querySelector('.chapter-toggle');
                            if (toggle) {
                                toggle.style.display = 'inline';
                                toggle.innerHTML = '▶'; // Start with closed arrow
                                toggle.classList.remove('expanded');
                            }
                        }
                        
                        a.href = `#${id}`;
                        a.textContent = heading.textContent;
                        a.className = 'chapter-sub';
                        
                        a.addEventListener('click', function(e) {
                            e.preventDefault();
                            heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            // Close navigation on mobile after clicking
                            if (window.innerWidth <= 768) {
                                toggleNavigation();
                            }
                        });
                        
                        li.appendChild(a);
                        currentSubList.appendChild(li);
                    }
                }
            });
            
            console.log(`Navigation created with ${ul.children.length} main items`); // Debug
        }, 100); // Small delay to ensure DOM is ready
        
        sidebar.appendChild(ul);
        document.body.appendChild(sidebar);
    }
    
    /**
     * Toggle subsections visibility
     */
    function toggleSubsections(chapterItem) {
        const subsections = chapterItem.querySelector('.nav-subsections');
        const toggle = chapterItem.querySelector('.chapter-toggle');
        
        if (subsections && toggle) {
            const isExpanded = subsections.classList.contains('expanded');
            
            if (isExpanded) {
                subsections.classList.remove('expanded');
                toggle.innerHTML = '▶';
                toggle.classList.remove('expanded');
            } else {
                subsections.classList.add('expanded');
                toggle.innerHTML = '▼';
                toggle.classList.add('expanded');
            }
        }
    }
    
    /**
     * Toggle navigation sidebar
     */
    function toggleNavigation() {
        navigationOpen = !navigationOpen;
        
        if (navigationOpen) {
            sidebar.classList.add('open');
            document.body.classList.add('nav-open');
            navToggleButton.innerHTML = '✕';
            navToggleButton.setAttribute('title', 'Navigation schließen');
        } else {
            sidebar.classList.remove('open');
            document.body.classList.remove('nav-open');
            navToggleButton.innerHTML = '☰';
            navToggleButton.setAttribute('title', 'Navigation öffnen');
        }
    }
    
    /**
     * Fix table column widths to be exactly 50/50
     */
    function fixTableColumns() {
        const tables = document.querySelectorAll('table');
        
        tables.forEach(table => {
            // Add colgroup with fixed widths
            const colgroup = document.createElement('colgroup');
            const col1 = document.createElement('col');
            const col2 = document.createElement('col');
            
            col1.style.width = '50%';
            col2.style.width = '50%';
            
            colgroup.appendChild(col1);
            colgroup.appendChild(col2);
            
            // Insert colgroup as first child
            table.insertBefore(colgroup, table.firstChild);
        });
    }
    
    /**
     * Format dialog elements with beautiful liturgical colors
     */
    function formatDialogElements() {
        const tables = document.querySelectorAll('table');
        
        tables.forEach(table => {
            const rows = table.querySelectorAll('tr');
            
            rows.forEach(row => {
                const firstCell = row.querySelector('td:first-child');
                const secondCell = row.querySelector('td:last-child');
                
                if (firstCell && secondCell) {
                    const firstText = firstCell.textContent.trim();
                    const secondText = secondCell.textContent.trim();
                    
                    // Check for liturgical symbols and apply styling to entire row
                    if (firstText.includes('℣')) { // Versicle (Priest)
                        // Color the symbols in both columns
                        firstCell.innerHTML = firstCell.innerHTML.replace(/℣/g, '<span class="dialog-versicle">℣</span>');
                        if (secondText.includes('℣')) {
                            secondCell.innerHTML = secondCell.innerHTML.replace(/℣/g, '<span class="dialog-versicle">℣</span>');
                        }
                        row.classList.add('dialog-row-versicle');
                        
                    } else if (firstText.includes('℟')) { // Response (People)
                        // Color the symbols in both columns
                        firstCell.innerHTML = firstCell.innerHTML.replace(/℟/g, '<span class="dialog-response">℟</span>');
                        if (secondText.includes('℟')) {
                            secondCell.innerHTML = secondCell.innerHTML.replace(/℟/g, '<span class="dialog-response">℟</span>');
                        }
                        row.classList.add('dialog-row-response');
                    }
                }
            });
        });
    }
    
    /**
     * Format bible verses automatically
     */
    function formatBibleVerses() {
        // Find italic text that looks like bible verses (contains "Psalm" or numbers with dashes)
        const italicElements = document.querySelectorAll('em');
        
        italicElements.forEach(em => {
            const text = em.textContent.trim();
            // Check if it matches bible verse patterns
            if (text.match(/^(Psalm|Psalmus|Canticum|\d+\s*Könige|\d+\s*Samuel|\d+\s*Chronik)\s*\d+/i) ||
                text.match(/\d+,\s*\d+[–—-]\d+/) ||
                text.match(/^[A-Za-z]+\s*\d+,\s*\d+/)) {
                
                em.classList.add('bible-verse');
            }
        });
    }
    
    
    /**
     * Initialize scroll spy functionality
     */
    function initializeScrollSpy() {
        updateScrollSpy();
    }
    
    /**
     * Update scroll spy - highlight current section and expand parent
     */
    function updateScrollSpy() {
        const allHeadings = document.querySelectorAll('h2, h3');
        const navLinks = document.querySelectorAll('.nav-sidebar a');
        let currentElement = null;
        let currentChapterElement = null;
        
        // Find current section based on scroll position
        allHeadings.forEach(heading => {
            const rect = heading.getBoundingClientRect();
            if (rect.top <= 100) {
                currentElement = heading;
                if (heading.tagName === 'H2') {
                    currentChapterElement = heading;
                }
            }
        });
        
        // If we're in a subsection, find its parent chapter
        if (currentElement && currentElement.tagName === 'H3' && !currentChapterElement) {
            const prevH2 = findPreviousH2(currentElement);
            if (prevH2) {
                currentChapterElement = prevH2;
            }
        }
        
        // Update navigation highlighting
        navLinks.forEach(link => link.classList.remove('active'));
        
        if (currentElement) {
            // Highlight current section
            const targetHref = `#${currentElement.id}`;
            const activeLink = document.querySelector(`.nav-sidebar a[href="${targetHref}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
                
                // If it's a subsection, expand its parent chapter
                if (activeLink.classList.contains('chapter-sub')) {
                    const parentLi = activeLink.closest('.nav-sidebar > ul > li');
                    if (parentLi) {
                        const subsections = parentLi.querySelector('.nav-subsections');
                        const toggle = parentLi.querySelector('.chapter-toggle');
                        if (subsections && !subsections.classList.contains('expanded')) {
                            subsections.classList.add('expanded');
                            toggle.innerHTML = '▼';
                            toggle.classList.add('expanded');
                        }
                    }
                }
            }
            
            // Update chapter indicator with current section
            const displayText = currentChapterElement ? currentChapterElement.textContent : currentElement.textContent;
            chapterIndicator.textContent = displayText;
            chapterIndicator.style.opacity = '1';
            
            // Hide indicator after 3 seconds if not scrolling
            clearTimeout(chapterIndicator.hideTimeout);
            chapterIndicator.hideTimeout = setTimeout(() => {
                chapterIndicator.style.opacity = '0';
            }, 3000);
        }
    }
    
    /**
     * Find the previous H2 heading for a given H3
     */
    function findPreviousH2(h3Element) {
        let current = h3Element.previousElementSibling;
        while (current) {
            if (current.tagName === 'H2') {
                return current;
            }
            current = current.previousElementSibling;
        }
        return null;
    }
    
    /**
     * Throttle function for better performance
     */
    function throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    /**
     * Enhanced toggle with preference saving
     */
    function toggleExplanations() {
        explanationsVisible = !explanationsVisible;
        
        if (explanationsVisible) {
            showAllExplanations();
            toggleButton.innerHTML = '📖 Erklärungen ausblenden';
            toggleButton.setAttribute('title', 'Alle Erklärungen (graue Kästen) ausblenden');
        } else {
            hideAllExplanations();
            toggleButton.innerHTML = '📖 Erklärungen einblenden';
            toggleButton.setAttribute('title', 'Alle Erklärungen (graue Kästen) einblenden');
        }
        
        // Save preference
        savePreference();
        
        // Update accessibility info
        setTimeout(updateToggleButtonText, 350);
        
        // Add visual feedback
        toggleButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            toggleButton.style.transform = 'scale(1)';
        }, 100);
    }
    
    /**
     * Initialize everything when DOM is ready
     */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
    
    // Handle window resize for responsive design
    window.addEventListener('resize', handleResize);
    
    // Load user preference
    loadPreference();
    
    // Apply initial state based on preference
    document.addEventListener('DOMContentLoaded', function() {
        if (!explanationsVisible) {
            setTimeout(() => {
                hideAllExplanations();
                toggleButton.innerHTML = '📖 Erklärungen einblenden';
                toggleButton.setAttribute('title', 'Alle Erklärungen (graue Kästen) einblenden');
            }, 100);
        }
        
        // Initial responsive setup
        handleResize();
        
        // Initial accessibility setup
        setTimeout(updateToggleButtonText, 100);
    });
    
    // Export for testing purposes (if needed)
    window.OrdoMissae = {
        toggleExplanations: toggleExplanations,
        showExplanations: showAllExplanations,
        hideExplanations: hideAllExplanations,
        toggleNavigation: toggleNavigation,
        isExplanationsVisible: () => explanationsVisible,
        isNavigationOpen: () => navigationOpen,
        getCurrentChapter: () => currentChapter
    };
})();