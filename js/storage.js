/* ==========================================
   PromptVault
   storage.js
   Part 1
   Core Storage Manager
========================================== */

const Storage = {

    /* ======================================
       STORAGE KEY
    ====================================== */

    STORAGE_KEY: "promptvault-prompts",



    /* ======================================
       GENERATE ID
       (Fallback if crypto.randomUUID()
       is unavailable)
    ====================================== */

    generateId() {

        if (
            window.crypto &&
            typeof crypto.randomUUID === "function"
        ) {

            return crypto.randomUUID();

        }

        return (
            Date.now().toString(36) +
            Math.random()
                .toString(36)
                .substring(2, 10)
        );

    },



    /* ======================================
       GET ALL PROMPTS
    ====================================== */

    getPrompts() {

        try {

            const data = localStorage.getItem(
                this.STORAGE_KEY
            );

            if (!data) {

                return [];

            }

            const prompts = JSON.parse(data);

            return Array.isArray(prompts)
                ? prompts
                : [];

        }

        catch (error) {

            console.error(
                "Failed to load prompts:",
                error
            );

            return [];

        }

    },



    /* ======================================
       SAVE ALL PROMPTS
    ====================================== */

    savePrompts(prompts) {

        try {

            localStorage.setItem(

                this.STORAGE_KEY,

                JSON.stringify(prompts)

            );

            return true;

        }

        catch (error) {

            console.error(
                "Failed to save prompts:",
                error
            );

            return false;

        }

    },



    /* ======================================
       ADD NEW PROMPT
    ====================================== */

    addPrompt(promptData) {

        const prompts = this.getPrompts();

        const prompt = {

            id: this.generateId(),

            title: promptData.title || "",

            prompt: promptData.prompt || "",

            category: promptData.category || "General",

            model: promptData.model || "ChatGPT",

            tags: Array.isArray(promptData.tags)
                ? promptData.tags
                : [],

            favorite: false,

            pinned: false,

            createdAt: new Date().toISOString(),

            updatedAt: new Date().toISOString()

        };

        prompts.unshift(prompt);

        this.savePrompts(prompts);

        return prompt;

    },



    /* ======================================
       UPDATE PROMPT
    ====================================== */

    updatePrompt(id, updatedData) {

        const prompts = this.getPrompts();

        const index = prompts.findIndex(

            prompt => prompt.id === id

        );

        if (index === -1) {

            return false;

        }

        prompts[index] = {

            ...prompts[index],

            ...updatedData,

            updatedAt: new Date().toISOString()

        };

        this.savePrompts(prompts);

        return prompts[index];

    },

        /* ======================================
       DELETE PROMPT
    ====================================== */

    deletePrompt(id) {

        const prompts = this.getPrompts();

        const filtered = prompts.filter(

            prompt => prompt.id !== id

        );

        this.savePrompts(filtered);

        return true;

    },



    /* ======================================
       GET SINGLE PROMPT
    ====================================== */

    getPrompt(id) {

        return this.getPrompts().find(

            prompt => prompt.id === id

        ) || null;

    },



    /* ======================================
       TOGGLE FAVORITE
    ====================================== */

    toggleFavorite(id) {

        const prompt = this.getPrompt(id);

        if (!prompt) {

            return false;

        }

        return this.updatePrompt(id, {

            favorite: !prompt.favorite

        });

    },



    /* ======================================
       TOGGLE PINNED
    ====================================== */

    togglePinned(id) {

        const prompt = this.getPrompt(id);

        if (!prompt) {

            return false;

        }

        return this.updatePrompt(id, {

            pinned: !prompt.pinned

        });

    },



    /* ======================================
       SEARCH PROMPTS
    ====================================== */

    search(keyword = "") {

        const query = keyword

            .trim()

            .toLowerCase();

        if (!query) {

            return this.getPrompts();

        }

        return this.getPrompts().filter(prompt => {

            const title =
                (prompt.title || "").toLowerCase();

            const text =
                (prompt.prompt || "").toLowerCase();

            const category =
                (prompt.category || "").toLowerCase();

            const model =
                (prompt.model || "").toLowerCase();

            const tags =
                Array.isArray(prompt.tags)

                    ? prompt.tags.join(" ").toLowerCase()

                    : "";

            return (

                title.includes(query) ||

                text.includes(query) ||

                category.includes(query) ||

                model.includes(query) ||

                tags.includes(query)

            );

        });

    },



    /* ======================================
       FILTER BY CATEGORY
    ====================================== */

    getByCategory(category) {

        return this.getPrompts().filter(

            prompt =>

                prompt.category === category

        );

    },



    /* ======================================
       GET FAVORITES
    ====================================== */

    getFavorites() {

        return this.getPrompts().filter(

            prompt => prompt.favorite

        );

    },



    /* ======================================
       GET PINNED
    ====================================== */

    getPinned() {

        return this.getPrompts().filter(

            prompt => prompt.pinned

        );

    },



    /* ======================================
       GET STATISTICS
    ====================================== */

    getStatistics() {

        const prompts = this.getPrompts();

        const categories = new Set();

        const models = new Set();

        prompts.forEach(prompt => {

            if (prompt.category) {

                categories.add(

                    prompt.category

                );

            }

            if (prompt.model) {

                models.add(

                    prompt.model

                );

            }

        });

        return {

            total: prompts.length,

            favorites: prompts.filter(

                prompt => prompt.favorite

            ).length,

            pinned: prompts.filter(

                prompt => prompt.pinned

            ).length,

            categories: categories.size,

            models: models.size

        };

    },



    /* ======================================
       STORAGE USAGE
       Returns approximate size in KB
    ====================================== */

    getStorageUsage() {

        const data = localStorage.getItem(

            this.STORAGE_KEY

        ) || "";

        return {

            bytes: data.length,

            kb: (

                data.length / 1024

            ).toFixed(2)

        };

    },

        /* ======================================
       EXPORT DATA
    ====================================== */

    exportData() {

        return JSON.stringify(

            this.getPrompts(),

            null,

            2

        );

    },



    /* ======================================
       IMPORT DATA
    ====================================== */

    importData(json) {

        try {

            const data = JSON.parse(json);

            if (!Array.isArray(data)) {

                return false;

            }

            this.savePrompts(data);

            return true;

        }

        catch (error) {

            console.error(

                "Import failed:",

                error

            );

            return false;

        }

    },



    /* ======================================
       CLEAR STORAGE
    ====================================== */

    clear() {

        localStorage.removeItem(

            this.STORAGE_KEY

        );

    },



    /* ======================================
       GET RECENT PROMPTS
    ====================================== */

    getRecentPrompts(limit = 5) {

        return this.getPrompts()

            .sort(

                (a, b) =>

                    new Date(b.createdAt) -

                    new Date(a.createdAt)

            )

            .slice(0, limit);

    },



    /* ======================================
       DEMO DATA
    ====================================== */

    seedDemoData() {

        if (this.getPrompts().length > 0) {

            return;

        }

        const demoData = [

            {

                id: this.generateId(),

                title: "Instagram Caption Generator",

                prompt: "Write a premium Instagram caption for a luxury eyewear brand.",

                category: "Marketing",

                model: "ChatGPT",

                tags: [

                    "instagram",

                    "marketing",

                    "copywriting"

                ],

                favorite: true,

                pinned: true,

                createdAt: new Date().toISOString(),

                updatedAt: new Date().toISOString()

            },

            {

                id: this.generateId(),

                title: "SEO Blog Outline",

                prompt: "Generate a complete SEO-friendly blog outline about Artificial Intelligence.",

                category: "Writing",

                model: "Claude",

                tags: [

                    "seo",

                    "blog",

                    "writing"

                ],

                favorite: false,

                pinned: false,

                createdAt: new Date().toISOString(),

                updatedAt: new Date().toISOString()

            },

            {

                id: this.generateId(),

                title: "React Code Review",

                prompt: "Review my React component and suggest improvements for readability and performance.",

                category: "Programming",

                model: "Gemini",

                tags: [

                    "react",

                    "javascript",

                    "frontend"

                ],

                favorite: false,

                pinned: false,

                createdAt: new Date().toISOString(),

                updatedAt: new Date().toISOString()

            }

        ];

        this.savePrompts(demoData);

    }

};



/* ==========================================
   INITIALIZE STORAGE
========================================== */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        Storage.seedDemoData();

        console.log("📦 Storage Ready");

    }

);