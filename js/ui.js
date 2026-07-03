/* ==========================================
   PromptVault
   ui.js
   Production Version
========================================== */

const UI = {

    /* ======================================
       STATE
    ====================================== */

    prompts: [],
    filteredPrompts: [],
    editingId: null,

    currentFilter: "all",

    /* ======================================
       DOM
    ====================================== */

    promptGrid: null,

    searchInput: null,
    categoryFilter: null,
    modelFilter: null,
    sortFilter: null,

    modal: null,
    form: null,

    titleInput: null,
    promptInput: null,
    categoryInput: null,
    modelInput: null,
    tagsInput: null,

    modalTitle: null,
    characterCount: null,



    /* ======================================
       INITIALIZE
    ====================================== */

    init() {

        this.cacheDOM();

        this.load();

        this.render();

        this.bindEvents();

        this.initModal();

        this.initSearch();

        this.initFilters();

        this.initSorting();

    },



    /* ======================================
       CACHE DOM
    ====================================== */

    cacheDOM() {

        this.promptGrid =
            document.querySelector(".prompt-grid");

        this.searchInput =
            document.getElementById("searchInput");

        this.categoryFilter =
            document.getElementById("categoryFilter");

        this.modelFilter =
            document.getElementById("modelFilter");

        this.sortFilter =
            document.getElementById("sortFilter");

        this.modal =
            document.getElementById("promptModal");

        this.form =
            document.getElementById("promptForm");

        this.modalTitle =
            document.getElementById("modalTitle");

        this.titleInput =
            document.getElementById("promptTitle");

        this.promptInput =
            document.getElementById("promptText");

        this.categoryInput =
            document.getElementById("promptCategory");

        this.modelInput =
            document.getElementById("promptModel");

        this.tagsInput =
            document.getElementById("promptTags");

        this.characterCount =
            document.getElementById("characterCount");

    },



    /* ======================================
       LOAD
    ====================================== */

    load() {

        this.prompts = Storage.getPrompts();

        this.filteredPrompts = [...this.prompts];

    },



    /* ======================================
       REFRESH
    ====================================== */

    refresh() {

        this.load();

        this.applyFilters();

        this.renderStatistics();

    },



    /* ======================================
       RENDER
    ====================================== */

    render() {

        this.renderStatistics();

        this.renderPromptCards();

        this.renderActiveFilters();

        if (typeof lucide !== "undefined") {

            lucide.createIcons();

        }

    },



    /* ======================================
       STATISTICS
    ====================================== */

    renderStatistics() {

        const stats = Storage.getStatistics();

        const cards =
            document.querySelectorAll(".stat-card");

        if (cards.length < 4) return;

        cards[0].querySelector("h2").textContent =
            stats.total;

        cards[1].querySelector("h2").textContent =
            stats.favorites;

        cards[2].querySelector("h2").textContent =
            stats.categories;

        cards[3].querySelector("h2").textContent =
            stats.models;

    },
        /* ======================================
       RENDER PROMPT CARDS
    ====================================== */

    renderPromptCards() {

        if (!this.promptGrid) return;

        this.promptGrid.innerHTML = "";

        if (this.filteredPrompts.length === 0) {

            this.renderEmptyState();

            return;

        }

        this.filteredPrompts.forEach(prompt => {

            this.promptGrid.appendChild(

                this.createPromptCard(prompt)

            );

        });

        if (typeof lucide !== "undefined") {

            lucide.createIcons();

        }

    },



    /* ======================================
       CREATE PROMPT CARD
    ====================================== */

    createPromptCard(prompt) {

        const card = document.createElement("article");

        card.className = "prompt-card";

        card.dataset.id = prompt.id;

        const tags = Array.isArray(prompt.tags)
            ? prompt.tags
            : [];

        card.innerHTML = `

            <span class="badge">

                ${this.escapeHTML(prompt.category || "General")}

            </span>

            ${prompt.pinned ? `

                <span class="pin-badge">

                    📌 Pinned

                </span>

            ` : ""}

            <h3>

                ${this.escapeHTML(prompt.title)}

            </h3>

            <p>

                ${this.truncate(

                    this.escapeHTML(prompt.prompt),

                    160

                )}

            </p>

            <div class="tags">

                ${tags.map(tag => `

                    <span>

                        #${this.escapeHTML(tag)}

                    </span>

                `).join("")}

            </div>

            <div class="card-footer">

                <small>

                    ${this.escapeHTML(prompt.model)}

                </small>

                <div class="actions">

                    <button
                        class="copy-btn"
                        title="Copy">

                        <i data-lucide="copy"></i>

                    </button>

                    <button
                        class="favorite-btn"
                        title="Favorite">

                        <i data-lucide="${prompt.favorite ? "star" : "star-off"}"></i>

                    </button>

                    <button
                        class="pin-btn"
                        title="Pin">

                        <i data-lucide="${prompt.pinned ? "pin" : "map-pin"}"></i>

                    </button>

                    <button
                        class="edit-btn"
                        title="Edit">

                        <i data-lucide="pencil"></i>

                    </button>

                    <button
                        class="delete-btn"
                        title="Delete">

                        <i data-lucide="trash-2"></i>

                    </button>

                </div>

            </div>

        `;

        return card;

    },



    /* ======================================
       EMPTY STATE
    ====================================== */

    renderEmptyState() {

        if (!this.promptGrid) return;

        this.promptGrid.innerHTML = `

            <div class="empty-state">

                <i data-lucide="search-x"></i>

                <h2>

                    No prompts found

                </h2>

                <p>

                    Create your first prompt or adjust your filters.

                </p>

                <button
                    id="clearFiltersBtn"
                    class="primary-btn">

                    Clear Filters

                </button>

            </div>

        `;

        if (typeof lucide !== "undefined") {

            lucide.createIcons();

        }

        document

            .getElementById("clearFiltersBtn")

            ?.addEventListener("click", () => {

                this.resetFilters();

            });

    },



    /* ======================================
       ACTIVE FILTER CHIPS
    ====================================== */

    renderActiveFilters() {

        const container = document.getElementById(

            "activeFilters"

        );

        if (!container) return;

        container.innerHTML = "";

        const chips = [];

        if (this.currentFilter === "favorites") {

            chips.push("⭐ Favorites");

        }

        if (

            this.categoryFilter &&

            this.categoryFilter.value

        ) {

            chips.push(this.categoryFilter.value);

        }

        if (

            this.modelFilter &&

            this.modelFilter.value

        ) {

            chips.push(this.modelFilter.value);

        }

        chips.forEach(text => {

            const chip = document.createElement("span");

            chip.className = "filter-chip";

            chip.textContent = text;

            container.appendChild(chip);

        });

    },



    /* ======================================
       RESET FILTERS
    ====================================== */

    resetFilters() {

        this.currentFilter = "all";

        if (this.searchInput) {

            this.searchInput.value = "";

        }

        if (this.categoryFilter) {

            this.categoryFilter.value = "";

        }

        if (this.modelFilter) {

            this.modelFilter.value = "";

        }

        if (this.sortFilter) {

            this.sortFilter.value = "newest";

        }

        this.applyFilters();

    },



    /* ======================================
       HELPERS
    ====================================== */

    truncate(text = "", length = 160) {

        if (text.length <= length) {

            return text;

        }

        return text.slice(0, length) + "...";

    },



    escapeHTML(text = "") {

        return String(text)

            .replace(/&/g, "&amp;")

            .replace(/</g, "&lt;")

            .replace(/>/g, "&gt;")

            .replace(/"/g, "&quot;")

            .replace(/'/g, "&#039;");

    },

        /* ======================================
       MODAL MANAGER
    ====================================== */

    initModal() {

        if (!this.modal || !this.form) return;

        document
            .getElementById("newPromptBtn")
            ?.addEventListener("click", () => {

                this.openModal();

            });

        document
            .getElementById("closeModal")
            ?.addEventListener("click", () => {

                this.closeModal();

            });

        document
            .getElementById("cancelModal")
            ?.addEventListener("click", () => {

                this.closeModal();

            });

        this.modal.addEventListener("click", (event) => {

            if (event.target === this.modal) {

                this.closeModal();

            }

        });

        document.addEventListener("keydown", (event) => {

            if (
                event.key === "Escape" &&
                !this.modal.classList.contains("hidden")
            ) {

                this.closeModal();

            }

        });

        this.promptInput?.addEventListener("input", () => {

            this.updateCharacterCounter();

        });

        this.form.addEventListener("submit", (event) => {

            event.preventDefault();

            this.savePrompt();

        });

    },



    /* ======================================
       OPEN MODAL
    ====================================== */

    openModal(prompt = null) {

        this.resetForm();

        if (prompt) {

            this.editingId = prompt.id;

            this.modalTitle.textContent = "Edit Prompt";

            this.titleInput.value = prompt.title;

            this.promptInput.value = prompt.prompt;

            this.categoryInput.value = prompt.category;

            this.modelInput.value = prompt.model;

            this.tagsInput.value =

                Array.isArray(prompt.tags)

                    ? prompt.tags.join(", ")

                    : "";

        }

        else {

            this.editingId = null;

            this.modalTitle.textContent =

                "New Prompt";

        }

        this.updateCharacterCounter();

        this.modal.classList.remove("hidden");

        this.titleInput.focus();

    },



    /* ======================================
       CLOSE MODAL
    ====================================== */

    closeModal() {

        this.modal.classList.add("hidden");

        this.resetForm();

    },



    /* ======================================
       RESET FORM
    ====================================== */

    resetForm() {

        if (!this.form) return;

        this.form.reset();

        this.editingId = null;

        this.modalTitle.textContent =

            "New Prompt";

        this.updateCharacterCounter();

        this.clearValidation();

    },



    /* ======================================
       CHARACTER COUNTER
    ====================================== */

    updateCharacterCounter() {

        if (!this.characterCount) return;

        const count =

            this.promptInput.value.length;

        this.characterCount.textContent =

            `${count} / 5000`;

        if (count > 4500) {

            this.characterCount.style.color =

                "#ef4444";

        }

        else {

            this.characterCount.style.color = "";

        }

    },



    /* ======================================
       VALIDATION
    ====================================== */

    validateForm() {

        this.clearValidation();

        let valid = true;

        if (

            this.titleInput.value.trim().length < 3

        ) {

            this.showError(

                this.titleInput,

                "Title must be at least 3 characters."

            );

            valid = false;

        }

        if (

            this.promptInput.value.trim().length < 10

        ) {

            this.showError(

                this.promptInput,

                "Prompt must be at least 10 characters."

            );

            valid = false;

        }

        if (

            this.categoryInput.value.trim() === ""

        ) {

            this.showError(

                this.categoryInput,

                "Category is required."

            );

            valid = false;

        }

        return valid;

    },



    clearValidation() {

        this.form

            ?.querySelectorAll(".input-error")

            .forEach(input =>

                input.classList.remove("input-error")

            );

        this.form

            ?.querySelectorAll(".error-text")

            .forEach(error => error.remove());

    },



    showError(input, message) {

        input.classList.add("input-error");

        const error =

            document.createElement("small");

        error.className = "error-text";

        error.textContent = message;

        input.insertAdjacentElement(

            "afterend",

            error

        );

    },



    /* ======================================
       SAVE PROMPT
    ====================================== */

    savePrompt() {

        if (!this.validateForm()) {

            return;

        }

        const prompt = {

            title:

                this.titleInput.value.trim(),

            prompt:

                this.promptInput.value.trim(),

            category:

                this.categoryInput.value.trim(),

            model:

                this.modelInput.value,

            tags:

                this.tagsInput.value

                    .split(",")

                    .map(tag => tag.trim())

                    .filter(Boolean)

        };

        if (this.editingId) {

            Storage.updatePrompt(

                this.editingId,

                prompt

            );

            this.showToast(

                "Prompt updated successfully."

            );

        }

        else {

            Storage.addPrompt(prompt);

            this.showToast(

                "Prompt created successfully."

            );

        }

        this.refresh();

        this.closeModal();

    },
        /* ======================================
       EVENT BINDING
    ====================================== */

    bindEvents() {

        if (!this.promptGrid) return;

        this.promptGrid.addEventListener("click", (event) => {

            const button = event.target.closest("button");

            if (!button) return;

            const card = button.closest(".prompt-card");

            if (!card) return;

            const id = card.dataset.id;

            if (button.classList.contains("copy-btn")) {

                this.copyPrompt(id);

                return;

            }

            if (button.classList.contains("favorite-btn")) {

                this.toggleFavorite(id);

                return;

            }

            if (button.classList.contains("pin-btn")) {

                this.togglePinned(id);

                return;

            }

            if (button.classList.contains("edit-btn")) {

                this.editPrompt(id);

                return;

            }

            if (button.classList.contains("delete-btn")) {

                this.deletePrompt(id);

            }

        });

    },



    /* ======================================
       COPY PROMPT
    ====================================== */

    async copyPrompt(id) {

        const prompt = Storage.getPrompt(id);

        if (!prompt) return;

        try {

            await navigator.clipboard.writeText(prompt.prompt);

            this.showToast("Prompt copied.");

        }

        catch {

            this.showToast(

                "Failed to copy prompt.",

                "error"

            );

        }

    },



    /* ======================================
       FAVORITE
    ====================================== */

    toggleFavorite(id) {

        Storage.toggleFavorite(id);

        this.refresh();

        this.showToast("Favorite updated.");

    },



    /* ======================================
       PIN
    ====================================== */

    togglePinned(id) {

        Storage.togglePinned(id);

        this.refresh();

        this.showToast("Pinned updated.");

    },



    /* ======================================
       EDIT
    ====================================== */

    editPrompt(id) {

        const prompt = Storage.getPrompt(id);

        if (!prompt) return;

        this.openModal(prompt);

    },



    /* ======================================
       DELETE
    ====================================== */

    deletePrompt(id) {

        const prompt = Storage.getPrompt(id);

        if (!prompt) return;

        const confirmed = confirm(

            `Delete "${prompt.title}"?`

        );

        if (!confirmed) return;

        Storage.deletePrompt(id);

        this.refresh();

        this.showToast(

            "Prompt deleted."

        );

    },



    /* ======================================
       TOAST
    ====================================== */

    showToast(

        message,

        type = "success"

    ) {

        const container =

            document.getElementById(

                "toast-container"

            );

        if (!container) return;

        const toast =

            document.createElement("div");

        toast.className =

            `toast ${type}`;

        toast.textContent = message;

        container.appendChild(toast);

        requestAnimationFrame(() => {

            toast.classList.add("show");

        });

        setTimeout(() => {

            toast.classList.remove("show");

            setTimeout(() => {

                toast.remove();

            }, 300);

        }, 3000);

    },

        /* ======================================
       SEARCH
    ====================================== */

    initSearch() {

        if (!this.searchInput) return;

        this.searchInput.addEventListener("input", () => {

            this.applyFilters();

        });

    },



    /* ======================================
       FILTERS
    ====================================== */

    initFilters() {

        if (this.categoryFilter) {

            this.categoryFilter.addEventListener(

                "change",

                () => this.applyFilters()

            );

        }

        if (this.modelFilter) {

            this.modelFilter.addEventListener(

                "change",

                () => this.applyFilters()

            );

        }

        document
            .getElementById("filterAll")
            ?.addEventListener("click", () => {

                this.currentFilter = "all";

                this.applyFilters();

            });

        document
            .getElementById("filterFavorites")
            ?.addEventListener("click", () => {

                this.currentFilter = "favorites";

                this.applyFilters();

            });

        this.populateFilters();

    },



    /* ======================================
       SORTING
    ====================================== */

    initSorting() {

        if (!this.sortFilter) return;

        this.sortFilter.addEventListener(

            "change",

            () => this.applyFilters()

        );

    },



    /* ======================================
       POPULATE FILTER DROPDOWNS
    ====================================== */

    populateFilters() {

        const prompts = Storage.getPrompts();

        if (this.categoryFilter) {

            const categories = [

                ...new Set(

                    prompts.map(

                        p => p.category

                    )

                )

            ];

            this.categoryFilter.innerHTML =

                `<option value="">All Categories</option>`;

            categories.forEach(category => {

                this.categoryFilter.innerHTML +=

                    `<option value="${category}">

                        ${category}

                    </option>`;

            });

        }

        if (this.modelFilter) {

            const models = [

                ...new Set(

                    prompts.map(

                        p => p.model

                    )

                )

            ];

            this.modelFilter.innerHTML =

                `<option value="">All Models</option>`;

            models.forEach(model => {

                this.modelFilter.innerHTML +=

                    `<option value="${model}">

                        ${model}

                    </option>`;

            });

        }

    },



    /* ======================================
       APPLY FILTERS
    ====================================== */

    applyFilters() {

        let prompts = [

            ...Storage.getPrompts()

        ];



        /* ---------- Favorites ---------- */

        if (

            this.currentFilter ===

            "favorites"

        ) {

            prompts = prompts.filter(

                prompt => prompt.favorite

            );

        }



        /* ---------- Search ---------- */

        const keyword =

            this.searchInput

                ?.value

                .trim()

                .toLowerCase();

        if (keyword) {

            prompts = prompts.filter(prompt => {

                return (

                    prompt.title

                        .toLowerCase()

                        .includes(keyword)

                    ||

                    prompt.prompt

                        .toLowerCase()

                        .includes(keyword)

                    ||

                    prompt.category

                        .toLowerCase()

                        .includes(keyword)

                    ||

                    prompt.model

                        .toLowerCase()

                        .includes(keyword)

                );

            });

        }



        /* ---------- Category ---------- */

        const category =

            this.categoryFilter?.value;

        if (category) {

            prompts = prompts.filter(

                prompt =>

                    prompt.category === category

            );

        }



        /* ---------- Model ---------- */

        const model =

            this.modelFilter?.value;

        if (model) {

            prompts = prompts.filter(

                prompt =>

                    prompt.model === model

            );

        }



        /* ---------- Sort ---------- */

        prompts = this.sortPrompts(prompts);



        this.filteredPrompts = prompts;

        this.renderPromptCards();

        this.renderActiveFilters();

        this.updateFilterButtons();

    },



    /* ======================================
       SORT PROMPTS
    ====================================== */

    sortPrompts(prompts) {

        const sort =

            this.sortFilter?.value ||

            "newest";

        prompts.sort((a, b) => {

            if (

                a.pinned !== b.pinned

            ) {

                return (

                    b.pinned -

                    a.pinned

                );

            }

            switch (sort) {

                case "oldest":

                    return (

                        new Date(a.createdAt)

                        -

                        new Date(b.createdAt)

                    );

                case "az":

                    return a.title.localeCompare(

                        b.title

                    );

                case "za":

                    return b.title.localeCompare(

                        a.title

                    );

                default:

                    return (

                        new Date(b.createdAt)

                        -

                        new Date(a.createdAt)

                    );

            }

        });

        return prompts;

    },



    /* ======================================
       FILTER BUTTON UI
    ====================================== */

    updateFilterButtons() {

        document

            .querySelectorAll(".filter-btn")

            .forEach(button => {

                button.classList.remove(

                    "active"

                );

            });

        if (

            this.currentFilter ===

            "favorites"

        ) {

            document

                .getElementById(

                    "filterFavorites"

                )

                ?.classList.add(

                    "active"

                );

        }

        else {

            document

                .getElementById(

                    "filterAll"

                )

                ?.classList.add(

                    "active"

                );

        }

    },
        /* ======================================
       FINAL SETUP
    ====================================== */

    rebuild() {

        this.load();

        this.populateFilters();

        this.applyFilters();

        this.renderStatistics();

    }

};



/* ==========================================
   APPLICATION BOOTSTRAP
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* -------------------------------
       Seed Demo Data (First Run Only)
    ------------------------------- */

    Storage.seedDemoData();

    /* -------------------------------
       Initialize UI
    ------------------------------- */

    UI.init();

    /* -------------------------------
       Initial Render
    ------------------------------- */

    UI.rebuild();

    /* -------------------------------
       Initialize Lucide Icons
    ------------------------------- */

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

    console.log(
        "🚀 PromptVault initialized successfully."
    );

});



/* ==========================================
   GLOBAL ACCESS (Optional)
========================================== */

window.UI = UI;
window.Storage = Storage;