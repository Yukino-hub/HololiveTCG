// utils.js - Shared utilities for Hololive TCG

// Constants
const baseUrl = "https://hololive-official-cardgame.com/wp-content/images/cardlist/";
// Data is now consolidated into a single file by build-data.js
const consolidatedDataFile = "sets/all_cards.json";

const SERIES_SETS = {
    boosters: ['hBP01','hBP02','hBP03','hBP04','hBP05','hBP06','hBP07','hBP08','hBP09','hBP10','hEB01'].map(p => ({ label: p, prefix: p })),
    starters: Array.from({ length: 19 }, (_, i) => { const s = `hSD${String(i + 1).padStart(2, '0')}`; return { label: s, prefix: s }; }),
    promos:   [{ label: 'hPR', prefix: 'hPR' }, { label: 'hBD', prefix: 'hBD' }, { label: 'hY', prefix: 'hY' }, { label: 'hYS', prefix: 'hYS' }],
};
const CATEGORY_PREFIXES = {
    all:      [],
    boosters: SERIES_SETS.boosters.map(s => s.prefix),
    starters: SERIES_SETS.starters.map(s => s.prefix),
    promos:   SERIES_SETS.promos.map(s => s.prefix),
};

/**
 * Debounce function to delay execution of a function until after a specified wait time
 * has elapsed since the last time it was invoked.
 * @param {Function} func The function to debounce.
 * @param {number} delay The number of milliseconds to delay.
 * @returns {Function} The new debounced function.
 */
function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Constructs the base image URL for a card.
 * Handles manual override and default pattern.
 * @param {object} card - The card data object from JSON.
 * @returns {string} The image URL.
 */
function getBaseImageUrl(card) {
    if (card.manualUrl) {
        // Enforce HTTPS for manual URLs to prevent mixed content issues.
        return card.manualUrl.startsWith('http://') ? card.manualUrl.replace('http://', 'https://') : card.manualUrl;
    }
    // Default URL for standard art.
    return `${baseUrl}${card.setName}/${card.cardNumber}_${card.rarity}.png`;
}

/**
 * Fetches all card data from the consolidated file produced by build-data.js.
 * Cards already have setName and searchString injected at build time.
 * @returns {Promise<Array>} A promise that resolves to the flat array of all card data.
 */
function fetchCardData() {
    return fetch(consolidatedDataFile)
        .then(response => {
            if (!response.ok) throw new Error(`Failed to load ${consolidatedDataFile}`);
            return response.json();
        })
        .catch(error => {
            console.error('Error loading card data:', error);
            return [];
        });
}

/**
 * Toggles visibility of an element based on a value.
 * @param {HTMLElement} element - The DOM element.
 * @param {string|null} value - The value to check.
 */
function toggleVisibility(element, value) {
    if (!element) return;
    if (!value || value === 'N/A') {
        element.classList.add('hidden');
    } else {
        element.classList.remove('hidden');
    }
}

/**
 * Populates the common fields of the card detail modal.
 * Assumes standard ID naming convention (modalCardName, etc.) used in both pages.
 * @param {object} card - The card object.
 */
function populateModalCommon(card) {
    // Elements (fetching by ID here ensures we get the current page's elements)
    const modalCardName = document.getElementById('modalCardName');
    const modalCardNumber = document.getElementById('modalCardNumber');
    const modalCardTags = document.getElementById('modalCardTags');
    const modalRarity = document.getElementById('modalRarity');
    const modalBloomLevel = document.getElementById('modalBloomLevel');
    const modalHP = document.getElementById('modalHP');
    const modalColor = document.getElementById('modalColor');
    const modalColorAdvantage = document.getElementById('modalColorAdvantage');
    const modalLives = document.getElementById('modalLives');
    const modalBuzz = document.getElementById('modalBuzz');
    const modalType = document.getElementById('modalType');
    const modalAbility = document.getElementById('modalAbility');
    const modalCollabEffect = document.getElementById('modalCollabEffect');
    const modalBloomEffect = document.getElementById('modalBloomEffect');
    const modalGiftEffect = document.getElementById('modalGiftEffect');
    const modalOshiStageSkill = document.getElementById('modalOshiStageSkill');
    const modalExtraEffect = document.getElementById('modalExtraEffect');
    const modalSources = document.getElementById('modalSources');

    const modalOshiSkill = document.getElementById('modalOshiSkill');
    const modalOshiSkillName = document.getElementById('modalOshiSkillName');
    const modalOshiSkillPower = document.getElementById('modalOshiSkillPower');
    const modalOshiSkillDescription = document.getElementById('modalOshiSkillDescription');

    const modalSpOshiSkill = document.getElementById('modalSpOshiSkill');
    const modalSpOshiSkillName = document.getElementById('modalSpOshiSkillName');
    const modalSpOshiSkillPower = document.getElementById('modalSpOshiSkillPower');
    const modalSpOshiSkillDescription = document.getElementById('modalSpOshiSkillDescription');

    const modalSkills = document.getElementById('modalSkills');

    // Containers (for visibility toggling)
    const modalCardNumberContainer = document.getElementById('modalCardNumberContainer');
    const modalCardTagsContainer = document.getElementById('modalCardTagsContainer');
    const modalRarityContainer = document.getElementById('modalRarityContainer');
    const modalBloomLevelContainer = document.getElementById('modalBloomLevelContainer');
    const modalHPContainer = document.getElementById('modalHPContainer');
    const modalColorContainer = document.getElementById('modalColorContainer');
    const modalColorAdvantageContainer = document.getElementById('modalColorAdvantageContainer');
    const modalLivesContainer = document.getElementById('modalLivesContainer');
    const modalBuzzContainer = document.getElementById('modalBuzzContainer');
    const modalTypeContainer = document.getElementById('modalTypeContainer');
    const modalAbilityContainer = document.getElementById('modalAbilityContainer');
    const modalCollabEffectContainer = document.getElementById('modalCollabEffectContainer');
    const modalBloomEffectContainer = document.getElementById('modalBloomEffectContainer');
    const modalGiftEffectContainer = document.getElementById('modalGiftEffectContainer');
    const modalOshiStageSkillContainer = document.getElementById('modalOshiStageSkillContainer');
    const modalExtraEffectContainer = document.getElementById('modalExtraEffectContainer');
    const modalSourcesContainer = document.getElementById('modalSourcesContainer');


    // Populate Text Content
    if (modalCardName) modalCardName.textContent = card.name || '';
    if (modalCardNumber) modalCardNumber.textContent = card.cardNumber || '';
    if (modalCardTags) modalCardTags.textContent = card.tag || '';
    if (modalRarity) modalRarity.textContent = card.rarity || '';
    if (modalBloomLevel) modalBloomLevel.textContent = card.bloomLevel || '';
    if (modalHP) modalHP.textContent = card.hp || '';
    if (modalColor) modalColor.textContent = card.color || '';
    if (modalColorAdvantage) modalColorAdvantage.textContent = card.colorAdvantage || '';
    if (modalLives) modalLives.textContent = card.lives || '';
    if (modalBuzz) modalBuzz.textContent = card.buzz || '';
    if (modalType) modalType.textContent = card.type || '';
    if (modalAbility) modalAbility.textContent = card.ability || '';
    if (modalCollabEffect) modalCollabEffect.textContent = card.collabEffect || '';
    if (modalBloomEffect) modalBloomEffect.textContent = card.bloomEffect || '';
    if (modalGiftEffect) modalGiftEffect.textContent = card.giftEffect || '';
    if (modalOshiStageSkill) modalOshiStageSkill.textContent = card.oshiStageSkill || '';
    if (modalExtraEffect) modalExtraEffect.textContent = card.extraEffect || '';
    if (modalSources) modalSources.textContent = card.source || '';

    // Toggle Visibility
    toggleVisibility(modalCardNumberContainer, card.cardNumber);
    toggleVisibility(modalCardTagsContainer, card.tag);
    toggleVisibility(modalRarityContainer, card.rarity);
    toggleVisibility(modalBloomLevelContainer, card.bloomLevel);
    toggleVisibility(modalHPContainer, card.hp);
    toggleVisibility(modalColorContainer, card.color);
    toggleVisibility(modalColorAdvantageContainer, card.colorAdvantage);
    toggleVisibility(modalLivesContainer, card.lives);
    toggleVisibility(modalBuzzContainer, card.buzz);
    toggleVisibility(modalTypeContainer, card.type);
    toggleVisibility(modalAbilityContainer, card.ability);
    toggleVisibility(modalCollabEffectContainer, card.collabEffect);
    toggleVisibility(modalBloomEffectContainer, card.bloomEffect);
    toggleVisibility(modalGiftEffectContainer, card.giftEffect);
    toggleVisibility(modalOshiStageSkillContainer, card.oshiStageSkill);
    toggleVisibility(modalExtraEffectContainer, card.extraEffect);
    toggleVisibility(modalSourcesContainer, card.source);

    // Oshi Skill
    if (card.oshiSkill && modalOshiSkill) {
        modalOshiSkill.classList.remove('hidden');
        if (modalOshiSkillName) modalOshiSkillName.textContent = card.oshiSkill.name || '';
        if (modalOshiSkillPower) modalOshiSkillPower.textContent = card.oshiSkill.power || '';
        if (modalOshiSkillDescription) modalOshiSkillDescription.textContent = card.oshiSkill.description || '';
    } else if (modalOshiSkill) {
        modalOshiSkill.classList.add('hidden');
    }

    // SP Oshi Skill
    if (card.spOshiSkill && modalSpOshiSkill) {
        modalSpOshiSkill.classList.remove('hidden');
        if (modalSpOshiSkillName) modalSpOshiSkillName.textContent = card.spOshiSkill.name || '';
        if (modalSpOshiSkillPower) modalSpOshiSkillPower.textContent = card.spOshiSkill.power || '';
        if (modalSpOshiSkillDescription) modalSpOshiSkillDescription.textContent = card.spOshiSkill.description || '';
    } else if (modalSpOshiSkill) {
        modalSpOshiSkill.classList.add('hidden');
    }

    // Skills
    if (modalSkills) {
        if (card.skills && card.skills.length > 0) {
            modalSkills.innerHTML = '<h3>Skills</h3>';
            card.skills.forEach(skill => {
                const skillContainer = document.createElement('div');

                const skillNameP = document.createElement('p');
                skillNameP.classList.add('modal-skill');
                skillNameP.innerHTML = `<strong>Skill Name:</strong> ${skill.name}`;
                skillContainer.appendChild(skillNameP);

                const skillDmgP = document.createElement('p');
                skillDmgP.innerHTML = `<strong>DMG:</strong> ${skill.dmg || ''}`;
                skillContainer.appendChild(skillDmgP);

                if (skill.description) {
                    const skillDescP = document.createElement('p');
                    const strongTag = document.createElement('strong');
                    strongTag.textContent = 'Arts Effect: ';

                    skillDescP.appendChild(strongTag);
                    skillDescP.append(skill.description);
                    skillContainer.appendChild(skillDescP);
                }

                modalSkills.appendChild(skillContainer);
            });
            modalSkills.classList.remove('hidden');
        } else {
            modalSkills.classList.add('hidden');
        }
    }
}

/**
 * Initializes lazy loading for images with class 'lazy-load'.
 */
function initializeLazyLoading() {
    const lazyImages = document.querySelectorAll('.lazy-load');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const image = entry.target;
                const src = image.getAttribute('data-src');
                if (src) {
                    image.src = src;
                    image.onload = () => image.classList.remove('lazy-load');
                }
                observer.unobserve(image);
            }
        });
    });
    lazyImages.forEach(image => observer.observe(image));
}

// --- Shared filter helpers ---

function matchesSearchText(card, searchText) {
    if (!searchText) return true;
    if (searchText.startsWith('bloom:')) {
        const term = searchText.substring(6).trim();
        return card.bloomEffect && card.bloomEffect.toLowerCase().includes(term);
    }
    if (searchText.startsWith('collab:')) {
        const term = searchText.substring(7).trim();
        return card.collabEffect && card.collabEffect.toLowerCase().includes(term);
    }
    return card.searchString.includes(searchText);
}

function matchesSeries(card, category, prefix) {
    if (category === 'all') return true;
    if (prefix) return card.cardNumber.startsWith(prefix);
    return CATEGORY_PREFIXES[category].some(p => card.cardNumber.startsWith(p));
}

function matchesRarity(card, selectedRarity) {
    if (!selectedRarity) return true;
    // HR (Holomen Rare) is stored as a variant flag, not a rarity value.
    if (selectedRarity === 'HR') return !!card.hasHolomenRare;
    return card.rarity === selectedRarity;
}

function matchesBloomType(card, selectedBloomType) {
    if (!selectedBloomType) return true;
    if (selectedBloomType === 'Oshi') return card.lives !== undefined;
    return card.bloomLevel === selectedBloomType || card.type === selectedBloomType;
}

function matchesColorAdvantage(card, selectedColorAdvantage) {
    if (!selectedColorAdvantage) return true;
    return card.colorAdvantage === selectedColorAdvantage;
}

function matchesCheckboxes(card, state) {
    return (!state.altArt || card.hasAlternativeArt) &&
        (!state.fullArt || card.hasFullArt) &&
        (!state.foil || card.hasFoils) &&
        (!state.signed || card.hasSigned) &&
        (!state.grandprix || card.hasGrandPrix) &&
        (!state.holomenRare || card.hasHolomenRare);
}

function injectModalHtml(includeAddBtn) {
    const addBtnHtml = includeAddBtn
        ? '<button id="modalAddBtn" class="add-btn" style="margin-bottom: 10px;">Add to Deck</button>'
        : '';
    const modal = document.createElement('div');
    modal.id = 'modal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" onclick="event.stopPropagation()">
            <span id="modalCloseIcon" class="modal-close">&times;</span>
            <div id="modalImageContainer" class="image-scroll">
                <img id="modalImage" data-src="" alt="" class="lazy-load" loading="lazy">
            </div>
            <div id="modalText">
                <h3 id="modalCardName"></h3>
                ${addBtnHtml}
                <p id="modalCardNumberContainer"><strong>Card Number:</strong> <span id="modalCardNumber"></span></p>
                <p id="modalCardTagsContainer"><strong>Tags:</strong> <span id="modalCardTags"></span></p>
                <p id="modalRarityContainer"><strong>Rarity:</strong> <span id="modalRarity"></span></p>
                <p id="modalBloomLevelContainer"><strong>Bloom Level:</strong> <span id="modalBloomLevel"></span></p>
                <p id="modalHPContainer"><strong>HP:</strong> <span id="modalHP"></span></p>
                <p id="modalColorContainer"><strong>Color:</strong> <span id="modalColor"></span></p>
                <p id="modalColorAdvantageContainer"><strong>Color Advantage:</strong> <span id="modalColorAdvantage"></span></p>
                <p id="modalLivesContainer"><strong>Lives:</strong> <span id="modalLives"></span></p>
                <p id="modalBuzzContainer"><strong>Buzz:</strong> <span id="modalBuzz"></span></p>
                <p id="modalTypeContainer"><strong>Type:</strong> <span id="modalType"></span></p>
                <p id="modalAbilityContainer"><strong>Ability:</strong> <span id="modalAbility"></span></p>
                <p id="modalCollabEffectContainer"><strong>Collab Effect:</strong> <span id="modalCollabEffect"></span></p>
                <p id="modalBloomEffectContainer"><strong>Bloom Effect:</strong> <span id="modalBloomEffect"></span></p>
                <p id="modalGiftEffectContainer"><strong>Gift:</strong> <span id="modalGiftEffect"></span></p>
                <p id="modalOshiStageSkillContainer" class="hidden"><strong>Oshi Stage Skill:</strong> <span id="modalOshiStageSkill"></span></p>
                <div id="modalOshiSkill" class="hidden">
                    <p><strong>Oshi Skill Name:</strong> <span id="modalOshiSkillName"></span></p>
                    <p><strong>Power Cost:</strong> <span id="modalOshiSkillPower"></span></p>
                    <p><strong>Description:</strong> <span id="modalOshiSkillDescription"></span></p>
                </div>
                <div id="modalSpOshiSkill" class="hidden">
                    <p><strong>SP Oshi Skill Name:</strong> <span id="modalSpOshiSkillName"></span></p>
                    <p><strong>Power Cost:</strong> <span id="modalSpOshiSkillPower"></span></p>
                    <p><strong>Description:</strong> <span id="modalSpOshiSkillDescription"></span></p>
                </div>
                <div id="modalSkills" class="skills hidden">
                    <h3>Skills</h3>
                </div>
                <p id="modalExtraEffectContainer"><strong>Extra Effect:</strong> <span id="modalExtraEffect"></span></p>
                <p id="modalSourcesContainer"><strong>Sources:</strong> <span id="modalSources"></span></p>
            </div>
        </div>`;
    document.body.appendChild(modal);
}

/**
 * Renders the per-set buttons inside seriesSetRow for the given category.
 * seriesFilter is a shared mutable object { category, prefix } owned by the caller.
 */
function renderSetButtons(category, seriesSetRow, seriesFilter, filterCards) {
    seriesSetRow.innerHTML = '';
    if (category === 'all') { seriesSetRow.classList.remove('visible'); return; }
    (SERIES_SETS[category] || []).forEach(set => {
        const btn = document.createElement('button');
        btn.className = 'series-btn';
        btn.textContent = set.label;
        btn.addEventListener('click', () => {
            if (seriesFilter.prefix === set.prefix) {
                seriesFilter.prefix = '';
                btn.classList.remove('active');
            } else {
                seriesSetRow.querySelectorAll('.series-btn').forEach(b => b.classList.remove('active'));
                seriesFilter.prefix = set.prefix;
                btn.classList.add('active');
            }
            filterCards();
        });
        seriesSetRow.appendChild(btn);
    });
    seriesSetRow.classList.add('visible');
}

function registerEscapeToClose(modal, closeFn) {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display !== 'none') closeFn();
    });
}
