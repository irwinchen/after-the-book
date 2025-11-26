// DARK MODE TOGGLE
(function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
})();

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// MARGIN NOTES POSITIONING
function positionMarginNotes() {
    const marginColumn = document.querySelector('.margin-column');
    if (!marginColumn || window.innerWidth <= 640) return;

    const notes = marginColumn.querySelectorAll('.margin-note');
    const articleContent = document.querySelector('.article-content');
    let lastNoteBottom = 0;

    notes.forEach(note => {
        const targetId = note.dataset.for;
        const targetAnchor = document.querySelector(`.note-anchor[data-note-id="${targetId}"]`);

        if (targetAnchor) {
            const anchorRect = targetAnchor.getBoundingClientRect();
            const contentRect = articleContent.getBoundingClientRect();
            const relativeTop = anchorRect.top - contentRect.top + articleContent.scrollTop;

            let targetY = relativeTop - 2;

            if (targetY < lastNoteBottom + 10) {
                targetY = lastNoteBottom + 15;
            }

            note.style.top = `${targetY}px`;
            lastNoteBottom = targetY + note.offsetHeight;

            note.dataset.anchorId = targetId;
            note.dataset.yPos = targetY;
        }
    });

    marginColumn.classList.remove('loading');
    marginColumn.classList.add('loaded');
}

// DESKTOP HOVER INTERACTIONS
function initDesktopHover() {
    if (window.innerWidth <= 640) return;

    const notes = document.querySelectorAll('.margin-note');
    notes.forEach(note => {
        note.addEventListener('mouseenter', () => {
            const anchorId = note.dataset.for;
            const anchor = document.querySelector(`.note-anchor[data-note-id="${anchorId}"]`);
            if (anchor) {
                anchor.classList.add('highlighted');
            }
        });

        note.addEventListener('mouseleave', () => {
            const anchorId = note.dataset.for;
            const anchor = document.querySelector(`.note-anchor[data-note-id="${anchorId}"]`);
            if (anchor) {
                anchor.classList.remove('highlighted');
            }
        });
    });

    const anchors = document.querySelectorAll('.note-anchor');
    anchors.forEach(anchor => {
        anchor.addEventListener('mouseenter', () => {
            const noteId = anchor.dataset.noteId;
            const note = document.querySelector(`.margin-note[data-for="${noteId}"]`);
            if (note) {
                // Add 'hovered' class to trigger CSS hover effects
                note.classList.add('hovered');
            }
        });

        anchor.addEventListener('mouseleave', () => {
            const noteId = anchor.dataset.noteId;
            const note = document.querySelector(`.margin-note[data-for="${noteId}"]`);
            if (note) {
                // Remove 'hovered' class
                note.classList.remove('hovered');
            }
        });
    });
}

// MOBILE TAP INTERACTIONS
function initMobileTap() {
    if (window.innerWidth > 640) return;

    const anchors = document.querySelectorAll('.note-anchor');
    anchors.forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.stopPropagation();
            anchor.classList.toggle('active');
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.classList.contains('note-anchor')) {
            document.querySelectorAll('.note-anchor.active').forEach(a => {
                a.classList.remove('active');
            });
        }
    });
}

// UPDATE PAGE WIDTH CSS VARIABLE
function updatePageWidth() {
    const pageWidth = Math.min(window.innerWidth, 1440);
    document.documentElement.style.setProperty('--page-width', `${pageWidth}px`);
}

// LIGHTBOX FUNCTIONALITY
function initLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-close">×</div>
        <img class="lightbox-content" src="" alt="">
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox-content');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    document.querySelectorAll('.figure img').forEach(img => {
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    initDesktopHover();
    initMobileTap();
    initLightbox();
    updatePageWidth();
});

window.addEventListener('load', positionMarginNotes);
window.addEventListener('resize', () => {
    requestAnimationFrame(positionMarginNotes);
    updatePageWidth();
});

if (document.fonts) {
    document.fonts.ready.then(positionMarginNotes);
}
