/* ==========================================
   PromptVault
   theme.js
   Theme Manager
========================================== */

const Theme = {

    /* ======================================
       CONFIG
    ====================================== */

    STORAGE_KEY: "promptvault-theme",

    currentTheme: "light",

    toggleButton: null,

    icon: null,



    /* ======================================
       INITIALIZE
    ====================================== */

    init() {

        this.cacheDOM();

        this.loadTheme();

        this.bindEvents();

        this.watchSystemTheme();

    },



    /* ======================================
       CACHE DOM
    ====================================== */

    cacheDOM() {

        this.toggleButton =

            document.getElementById("themeToggle");

        this.icon =

            this.toggleButton?.querySelector("i");

    },



    /* ======================================
       LOAD SAVED THEME
    ====================================== */

    loadTheme() {

        try {

            const savedTheme = localStorage.getItem(

                this.STORAGE_KEY

            );

            if (

                savedTheme === "light" ||

                savedTheme === "dark"

            ) {

                this.currentTheme = savedTheme;

            }

            else {

                this.currentTheme =

                    window.matchMedia(

                        "(prefers-color-scheme: dark)"

                    ).matches

                        ? "dark"

                        : "light";

            }

        }

        catch (error) {

            console.error(

                "Unable to load theme.",

                error

            );

        }

        this.applyTheme();

    },



    /* ======================================
       SAVE THEME
    ====================================== */

    saveTheme() {

        try {

            localStorage.setItem(

                this.STORAGE_KEY,

                this.currentTheme

            );

        }

        catch (error) {

            console.error(

                "Unable to save theme.",

                error

            );

        }

    },



    /* ======================================
       APPLY THEME
    ====================================== */
applyTheme() {

    document.documentElement.classList.add(
        "theme-transition"
    );

    if (this.currentTheme === "dark") {

        document.documentElement.classList.add("dark");

    }

    else {

        document.documentElement.classList.remove("dark");

    }

    this.updateIcon();

    this.updateAccessibility();

    setTimeout(() => {

        document.documentElement.classList.remove(
            "theme-transition"
        );

    }, 250);

},



    /* ======================================
       TOGGLE
    ====================================== */

    toggleTheme() {

        this.currentTheme =

            this.currentTheme === "dark"

                ? "light"

                : "dark";

        this.saveTheme();

        this.applyTheme();

    },



    /* ======================================
       UPDATE ICON
    ====================================== */

    updateIcon() {

        if (!this.icon) return;

        this.icon.setAttribute(

            "data-lucide",

            this.currentTheme === "dark"

                ? "sun"

                : "moon"

        );

        if (

            typeof lucide !== "undefined"

        ) {

            lucide.createIcons();

        }

    },



    /* ======================================
       ACCESSIBILITY
    ====================================== */

    updateAccessibility() {

        if (!this.toggleButton) return;

        this.toggleButton.setAttribute(

            "aria-label",

            this.currentTheme === "dark"

                ? "Switch to Light Theme"

                : "Switch to Dark Theme"

        );

    },



    /* ======================================
       WATCH SYSTEM THEME
    ====================================== */

    watchSystemTheme() {

        const media = window.matchMedia(

            "(prefers-color-scheme: dark)"

        );

        media.addEventListener(

            "change",

            (event) => {

                try {

                    const saved = localStorage.getItem(

                        this.STORAGE_KEY

                    );

                    if (saved) {

                        return;

                    }

                }

                catch {}

                this.currentTheme =

                    event.matches

                        ? "dark"

                        : "light";

                this.applyTheme();

            }

        );

    },



    /* ======================================
       EVENTS
    ====================================== */

    bindEvents() {

        if (!this.toggleButton) return;

        this.toggleButton.addEventListener(

            "click",

            () => {

                this.toggleTheme();

            }

        );

    }

};



/* ==========================================
   INITIALIZE THEME
========================================== */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        Theme.init();

    }

);