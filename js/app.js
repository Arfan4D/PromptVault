/* ==========================================
   PromptVault
   app.js
   Part 1
   Application Bootstrap
========================================== */

/* ==========================================
   DOM READY
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeApp();

});

/* ==========================================
   INITIALIZE APPLICATION
========================================== */

function initializeApp() {

    initializeLucide();

    initializeSidebar();

    initializeKeyboardShortcuts();

    console.log("✅ PromptVault Initialized");

}

/* ==========================================
   INITIALIZE LUCIDE ICONS
========================================== */

function initializeLucide() {

    if (

        typeof lucide !== "undefined"

    ) {

        lucide.createIcons();

    }

}

/* ==========================================
   RESPONSIVE SIDEBAR
========================================== */

function initializeSidebar() {

    const menuButton = document.getElementById("menuBtn");

    const sidebar = document.getElementById("sidebar");

    if (

        !menuButton ||

        !sidebar

    ) {

        return;

    }

    /* ------------------------------
       Toggle Sidebar
    ------------------------------ */

    menuButton.addEventListener("click", () => {

        sidebar.classList.toggle("show");

    });

    /* ------------------------------
       Close on Outside Click
    ------------------------------ */

    document.addEventListener("click", (event) => {

        if (

            window.innerWidth > 992

        ) {

            return;

        }

        if (

            !sidebar.contains(event.target) &&

            !menuButton.contains(event.target)

        ) {

            sidebar.classList.remove("show");

        }

    });

}

/* ==========================================
   PromptVault
   app.js
   Part 2
   Global Keyboard Shortcuts
========================================== */

/* ==========================================
   KEYBOARD SHORTCUTS
========================================== */

function initializeKeyboardShortcuts() {

    document.addEventListener("keydown", (event) => {

        const key = event.key.toLowerCase();

        /* ------------------------------
           Ctrl + K
           Focus Search
        ------------------------------ */

        if (

            event.ctrlKey &&

            key === "k"

        ) {

            event.preventDefault();

            const searchInput =

                document.getElementById("searchInput");

            searchInput?.focus();

        }

        /* ------------------------------
           Escape
        ------------------------------ */

        if (

            key === "escape"

        ) {

            /* Close Sidebar */

            document

                .getElementById("sidebar")

                ?.classList.remove("show");

            /* Close Prompt Modal */

            if (

                typeof UI !== "undefined" &&

                UI.modal &&

                !UI.modal.classList.contains("hidden")

            ) {

                UI.closeModal();

            }

        }

    });

}

/* ==========================================
   WINDOW RESIZE
========================================== */

window.addEventListener("resize", () => {

    if (

        window.innerWidth > 992

    ) {

        document

            .getElementById("sidebar")

            ?.classList.remove("show");

    }

});

/* ==========================================
   PAGE VISIBILITY
========================================== */

document.addEventListener(

    "visibilitychange",

    () => {

        if (

            document.visibilityState === "visible"

        ) {

            if (

                typeof lucide !== "undefined"

            ) {

                lucide.createIcons();

            }

        }

    }

);

/* ==========================================
   GLOBAL ERROR LOGGER
========================================== */

window.addEventListener("error", (event) => {

    console.error(

        "PromptVault Error:",

        event.error || event.message

    );

});

/* ==========================================
   UNHANDLED PROMISE REJECTIONS
========================================== */

window.addEventListener(

    "unhandledrejection",

    (event) => {

        console.error(

            "Unhandled Promise:",

            event.reason

        );

    }

);

/* ==========================================
   END OF FILE
========================================== */