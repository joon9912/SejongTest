/* ==========================================================================
   SEJONG TOUR - Interactive Application Logic
   Features: SPA Routing, Attraction DB, Drag-and-Drop Planner,
             AI Recommender Wizard, LocalStorage, Custom Responsive Actions
   ========================================================================== */

// --- 1. ATTRACTION DATABASE (High Fidelity Data) ---
const ATTRACTIONS_DB = [
    {
        id: "lake_park",
        name: "세종호수공원",
        englishName: "Sejong Lake Park",
        category: "nature",
        tags: ["힐링/자연", "야경명소", "산책코스"],
        rating: 4.9,
        duration: "2시간",
        image: "assets/hero.png",
        address: "세종특별자치시 다솜로 216",
        hours: "연중무휴 (매일 05:00 ~ 23:00)",
        fee: "무료",
        desc: "세종시 중심에 위치한 국내 최대 규모의 인공 호수공원입니다. 드넓은 잔디밭과 이색적인 5개의 인공섬, 모래사장 등 도심 속에서 완벽한 자연의 쉼터를 제공합니다.",
        details: "축구장 62개 크기의 거대한 인공 호수로, 세종시민들과 관광객들의 최애 쉼터입니다. 호수 중앙의 '무대섬'은 아름다운 조개껍데기 모양을 하고 있어 다채로운 문화 공연이 열리며, 밤이 되면 오색빛깔 화려한 경관 조명이 켜져 환상적인 야경을 선사합니다. 자전거 도로와 산책로가 완벽히 분리되어 안전하게 하이킹을 즐기기에 매우 좋습니다.",
        tips: "공원 내 대여소에서 어울링 자전거를 빌려 호수를 한 바퀴(약 4.4km, 20분 소요) 돌며 시원한 호숫바람을 맞아보세요. 해질녘 무대섬 근처 벤치에서 즐기는 노을은 놓치면 안 될 최고의 감성 포인트입니다!"
    },
    {
        id: "arboretum",
        name: "국립세종수목원",
        englishName: "National Sejong Arboretum",
        category: "nature",
        tags: ["힐링/자연", "가족여행", "인도어정원"],
        rating: 4.8,
        duration: "3시간",
        image: "assets/arboretum.png",
        address: "세종특별자치시 수목원로 136",
        hours: "09:00 ~ 18:00 (월요일 휴관)",
        fee: "성인 5,000원 / 청소년 4,000원 / 어린이 3,000원",
        desc: "국내 최초의 도심형 국립수목원입니다. 한글의 아름다움을 형상화한 전통 정원과 우리나라 최대 규모의 웅장한 사계절 전시 온실을 보유하고 있습니다.",
        details: "기후변화에 대비한 중부권 식물 보존의 중심지이자 최고의 랜드마크입니다. 붓꽃 꽃잎을 형상화한 디자인의 '사계절 전시 온실'은 최고 높이 32m에 달하며 지중해, 열대 식물, 특별기획전시실로 나뉘어 사계절 내내 울창하고 푸른 신비를 선사합니다. 전통 양식의 '궁궐정원'은 창덕궁 주합루를 재현하여 격조 높은 전통 정원 미학을 뽐냅니다.",
        tips: "사계절 전시온실의 핵심 코스인 '전망대'에 올라가 수목원 전경과 세종시 빌딩숲을 한눈에 조망해 보세요! 사전 예약제로 운영되는 야간 개장 시즌에는 은은한 조명이 어우러져 동화 속 같은 비주얼을 자랑합니다."
    },
    {
        id: "bridge",
        name: "이응다리 (금강보행교)",
        englishName: "Geumgang Pedestrian Bridge (Ieung)",
        category: "night",
        tags: ["야경명소", "커플코스", "인생샷"],
        rating: 4.9,
        duration: "1.5시간",
        image: "assets/bridge.png",
        address: "세종특별자치시 보람동 927",
        hours: "매일 06:00 ~ 23:00 (야간 점등 18:00~)",
        fee: "무료",
        desc: "금강 위를 동그랗게 가르는 국내 최초의 원형 복층 인도교입니다. 세종대왕의 한글 훈민정음 자음 'ㅇ(이응)'과 전통 기와를 아름답게 형상화했습니다.",
        details: "총길이 1,446m는 세종대왕이 훈민정음을 반포한 해인 1446년을 상징합니다. 상층은 탁 트인 시야의 보행자 전용로이며, 하층은 시원하게 달릴 수 있는 자전거 전용로로 나뉘어 있습니다. 다리 곳곳에는 레이저쇼, 낙수 분수대, 한글 놀이터, 회전목마, 사랑의 자물쇠 등 10여 가지가 넘는 다채로운 인터랙티브 체험 시설이 가득해 걷는 재미를 더해줍니다.",
        tips: "매일 저녁 18:00에 점등되는 시점을 노려보세요! 무지갯빛 LED 조명이 켜진 웅장한 서클 위에서 인생 야경 샷을 남길 수 있으며, 다리 중앙의 스카이하버 전망대에서 강바람을 맞으며 야경을 조망하면 로맨틱 지수가 상승합니다."
    },
    {
        id: "bear_tree",
        name: "베어트리파크",
        englishName: "Bear Tree Park",
        category: "family",
        tags: ["가족여행", "동식물원", "체험학습"],
        rating: 4.7,
        duration: "3시간",
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80",
        address: "세종특별자치시 전동면 신송로 217",
        hours: "09:00 ~ 18:00 (연중무휴)",
        fee: "성인 15,000원 / 청소년 12,000원 / 어린이 8,000원",
        desc: "동물과 식물이 환상적으로 어우러진 10만 평 규모의 사설 수목원입니다. 150여 마리의 귀여운 반달곰이 뛰노는 모습을 아주 가까이서 볼 수 있습니다.",
        details: "수만 그루의 명품 분재와 향나무가 자아내는 조경미가 압권인 숲속 낙원입니다. 아름답게 다듬어진 정원을 따라 오르다 보면 오색 비단잉어 수천 마리가 살고 있는 연못과 재롱둥이 반달곰들이 기다리는 '반달곰 동산'을 만날 수 있습니다. 웰컴 레스토랑, 유리 온실, 야생화원 등 테마 구역이 짜임새 있게 연결되어 있어 아이를 동반한 가족 여행에 최고의 선택입니다.",
        tips: "곰 전용 영양 간식(당근 조각)을 구입하여 직접 던져주는 이색 먹이주기 체험을 꼭 해보세요! 똑똑한 반달곰들이 먹이를 달라고 두 손을 모아 손짓하며 재롱을 부리는 잊지 못할 킬러 콘텐츠가 기다리고 있습니다."
    },
    {
        id: "reservoir",
        name: "고복저수지 생태공원",
        englishName: "Gobok Reservoir Eco Park",
        category: "nature",
        tags: ["힐링/자연", "드라이브", "벚꽃명소"],
        rating: 4.6,
        duration: "2시간",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
        address: "세종특별자치시 연서면 고복리 585",
        hours: "24시간 개방",
        fee: "무료",
        desc: "수려한 자연경관을 품은 숲속 저수지 공원입니다. 물 위를 걸을 수 있는 긴 수변 나무 데크길과 아름다운 벚꽃 가로수길이 유명한 드라이브 코스입니다.",
        details: "원래 농업용수를 공급하기 위한 거대 저수지였으나, 수변을 따라 유려하게 설계된 자연 친화형 목재 데크 로드가 완공되면서 명품 트레킹 코스로 재탄생했습니다. 잔잔한 은빛 호수 위로 울창한 버드나무군락과 들꽃이 비쳐 그림 같은 장관을 이룹니다. 봄에는 흐드러지는 왕벚꽃 터널이, 여름에는 연꽃이 만발하여 힐링 마니아들의 단골 코스입니다.",
        tips: "저수지 주변에는 세종시 최고의 맛집존이 형성되어 있습니다. 숯불 향이 가득한 조치원식 '돼지석갈비'를 먹고 저수지가 보이는 넓은 통창의 대형 뷰 카페에서 달콤한 복숭아 주스를 즐기는 맛집 드라이브 루트를 강력 추천합니다."
    },
    {
        id: "observatory",
        name: "밀마루전망대",
        englishName: "Milmaru Observatory",
        category: "experience",
        tags: ["전망대", "스마트시티", "도시조망"],
        rating: 4.5,
        duration: "1시간",
        image: "assets/observatory.jpg",
        address: "세종특별자치시 도움3로 58",
        hours: "09:00 ~ 18:00 (명절 당일 휴무)",
        fee: "무료",
        desc: "세종시 정부청사 및 도심지 전체를 360도로 한눈에 조망할 수 있는 높이 42m의 타워형 전망대입니다. 스마트 세종의 발전상을 직관적으로 감상하세요.",
        details: "'밀마루'는 '낮은 산등성이'라는 순우리말입니다. 세종시 중앙의 나지막한 언덕에 솟아오른 이곳은 나선형 기둥 위에 독특하게 설계된 유리 큐브 모양의 타워입니다. 전망대에 올라서면 거대한 물결처럼 펼쳐진 세계 최대 규모의 '정부세종청사 옥상정원'라인과 스마트 빌딩 숲, 그리고 이를 감싸 안은 푸른 산맥의 환상적인 뷰가 펼쳐져 감탄을 자아냅니다.",
        tips: "전망대 내부에 비치된 세종시 과거-현재 발전 비교 조감 스크린을 먼저 보신 후 바깥 풍경을 관람해 보세요! 허허벌판이 어떻게 최첨단 미래 도시로 바뀌었는지 극적인 감동을 고스란히 느낄 수 있습니다. 엘리베이터 입구 옆 무료 방문 기념 스탬프도 꼭 찍어보세요."
    }
];

// --- 2. APPLICATION STATE MANAGEMENT ---
const STATE = {
    currentTab: "home",
    selectedDuration: 1, // 1 for 1 Day, 2 for 2 Days
    currentPlannerDay: 1,
    theme: "dark",
    
    // Itinerary structured by Day and Time Slots
    itinerary: {
        1: { morning: [], afternoon: [], evening: [] },
        2: { morning: [], afternoon: [], evening: [] }
    }
};

// --- 3. DOM ELEMENTS ---
const DOM = {
    body: document.body,
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    navLinks: document.querySelectorAll(".nav-link"),
    tabSections: document.querySelectorAll(".tab-section"),
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    navMenu: document.getElementById("nav-menu"),
    headerCta: document.getElementById("header-cta-btn"),
    
    // Greeting & Weather
    dynamicGreeting: document.getElementById("dynamic-greeting"),
    weatherWidget: document.getElementById("weather-simulation"),
    
    // Home Action CTAs
    btnGoExplore: document.getElementById("btn-hero-go-explore"),
    btnGoPlanner: document.getElementById("btn-hero-go-planner"),
    
    // Explore tab
    filterButtons: document.querySelectorAll(".filter-btn"),
    exploreCardGrid: document.getElementById("explore-card-grid"),
    
    // Details Modal
    detailsModal: document.getElementById("details-modal"),
    btnCloseModal: document.getElementById("btn-close-modal"),
    modalImg: document.getElementById("modal-img"),
    modalTags: document.getElementById("modal-tags-container"),
    modalTitle: document.getElementById("modal-title"),
    modalSubtitle: document.getElementById("modal-subtitle"),
    modalRating: document.getElementById("modal-rating"),
    modalDuration: document.getElementById("modal-duration"),
    modalCatText: document.getElementById("modal-cat-text"),
    modalDesc: document.getElementById("modal-desc"),
    modalTips: document.getElementById("modal-tips"),
    modalAddress: document.getElementById("modal-address"),
    modalHours: document.getElementById("modal-hours"),
    modalAddBtn: document.getElementById("modal-add-to-itinerary-btn"),
    
    // Planner tab Controls
    btnDuration1: document.getElementById("btn-duration-1"),
    btnDuration2: document.getElementById("btn-duration-2"),
    btnOpenWizard: document.getElementById("btn-open-wizard"),
    presetButtons: document.querySelectorAll(".preset-btn"),
    btnClearPlanner: document.getElementById("btn-clear-planner"),
    btnCopyPlanner: document.getElementById("btn-copy-planner"),
    btnPrintPlanner: document.getElementById("btn-print-planner"),
    quickDrawer: document.getElementById("quick-attractions-drawer"),
    dayTabsHeader: document.getElementById("day-tabs-header"),
    dayTabs: document.querySelectorAll(".day-tab"),
    
    // Planner Timeline Drops
    slotMorning: document.getElementById("slot-morning"),
    slotAfternoon: document.getElementById("slot-afternoon"),
    slotEvening: document.getElementById("slot-evening"),
    routeSummaryText: document.getElementById("route-summary-text"),
    
    // Wizard Modal
    wizardModal: document.getElementById("wizard-modal"),
    btnCloseWizard: document.getElementById("btn-close-wizard"),
    wizardSteps: document.querySelectorAll(".wizard-step"),
    stepDots: document.querySelectorAll(".step-dot"),
    btnWizardPrev: document.getElementById("btn-wizard-prev"),
    btnWizardNext: document.getElementById("btn-wizard-next")
};

// --- 4. INITIALIZATION & ROUTING MODULE ---
function initApp() {
    registerEventListeners();
    loadFromLocalStorage();
    detectGreetingAndTime();
    setupWeatherSimulation();
    renderExploreGrid("all");
    renderQuickDrawer();
    renderTimeline();
    
    // Apply initial theme
    if (localStorage.getItem("sejong_theme") === "light") {
        toggleTheme("light");
    }
}

function registerEventListeners() {
    // Navigation routing
    DOM.navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetTab = link.getAttribute("data-tab");
            switchTab(targetTab);
        });
    });

    // Logo Click returns Home
    document.getElementById("nav-logo").addEventListener("click", (e) => {
        e.preventDefault();
        switchTab("home");
    });
    
    // Header CTA
    DOM.headerCta.addEventListener("click", () => switchTab("planner"));
    
    // Home Section Hero Action Buttons
    DOM.btnGoExplore.addEventListener("click", () => switchTab("explore"));
    DOM.btnGoPlanner.addEventListener("click", () => switchTab("planner"));

    // Theme Switcher
    DOM.themeToggleBtn.addEventListener("click", () => toggleTheme());

    // Mobile Hamburger Menu
    DOM.mobileMenuToggle.addEventListener("click", () => {
        DOM.navMenu.classList.toggle("open");
        DOM.mobileMenuToggle.classList.toggle("open");
    });

    // Close mobile menu on click link
    DOM.navLinks.forEach(link => {
        link.addEventListener("click", () => {
            DOM.navMenu.classList.remove("open");
            DOM.mobileMenuToggle.classList.remove("open");
        });
    });

    // Explore Filters
    DOM.filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            DOM.filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const filterValue = btn.getAttribute("data-filter");
            renderExploreGrid(filterValue);
        });
    });

    // Details Modal closing helpers
    DOM.btnCloseModal.addEventListener("click", closeModal);
    DOM.detailsModal.addEventListener("click", (e) => {
        if (e.target === DOM.detailsModal) closeModal();
    });
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
            closeWizard();
        }
    });

    // Planner Days selection
    DOM.btnDuration1.addEventListener("click", () => changeDuration(1));
    DOM.btnDuration2.addEventListener("click", () => changeDuration(2));

    // Day Tabs selector in Timeline Board
    DOM.dayTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            DOM.dayTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            STATE.currentPlannerDay = parseInt(tab.getAttribute("data-day"));
            renderTimeline();
        });
    });

    // Planner Control Buttons
    DOM.btnClearPlanner.addEventListener("click", clearPlanner);
    DOM.btnCopyPlanner.addEventListener("click", copyPlannerToClipboard);
    DOM.btnPrintPlanner.addEventListener("click", () => window.print());

    // Preset Fast Itinerary Injectors
    DOM.presetButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const courseType = btn.getAttribute("data-preset");
            injectPresetCourse(courseType);
        });
    });

    // Drag-Drop Slots Events Setup
    const slots = [DOM.slotMorning, DOM.slotAfternoon, DOM.slotEvening];
    slots.forEach(slotArea => {
        slotArea.addEventListener("dragover", (e) => {
            e.preventDefault();
            slotArea.classList.add("drag-over");
        });

        slotArea.addEventListener("dragleave", () => {
            slotArea.classList.remove("drag-over");
        });

        slotArea.addEventListener("drop", (e) => {
            e.preventDefault();
            slotArea.classList.remove("drag-over");
            const attractionId = e.dataTransfer.getData("text/plain");
            const sourceSlot = e.dataTransfer.getData("sourceSlot");
            const targetSlot = slotArea.getAttribute("data-slot-id");
            
            moveAttraction(attractionId, sourceSlot, targetSlot);
        });
    });

    // Wizard modal open and close
    DOM.btnOpenWizard.addEventListener("click", openWizard);
    DOM.btnCloseWizard.addEventListener("click", closeWizard);
    DOM.btnWizardNext.addEventListener("click", handleWizardNext);
    DOM.btnWizardPrev.addEventListener("click", handleWizardPrev);
}

// --- 5. THEME & VISUAL EFFECTS MODULE ---
function toggleTheme(forcedTheme) {
    if (forcedTheme === "light" || (forcedTheme === undefined && STATE.theme === "dark")) {
        DOM.body.classList.remove("dark-theme");
        DOM.body.classList.add("light-theme");
        STATE.theme = "light";
    } else {
        DOM.body.classList.remove("light-theme");
        DOM.body.classList.add("dark-theme");
        STATE.theme = "dark";
    }
    localStorage.setItem("sejong_theme", STATE.theme);
}

function detectGreetingAndTime() {
    const hours = new Date().getHours();
    let greeting = "";
    
    if (hours >= 5 && hours < 11) {
        greeting = "상쾌한 아침을 여는 도시,<br><span class='text-gradient'>세종특별자치시</span> 🌅";
    } else if (hours >= 11 && hours < 17) {
        greeting = "활기찬 오후의 스마트 수도,<br><span class='text-gradient'>세종특별자치시</span> ☀️";
    } else {
        greeting = "눈부신 밤이 아름다운 도시,<br><span class='text-gradient'>세종특별자치시</span> 🌙";
    }
    
    DOM.dynamicGreeting.innerHTML = greeting;
}

function setupWeatherSimulation() {
    const temps = [21.3, 22.8, 24.5, 23.1, 19.8, 25.4];
    const desc = [
        "세종 호수공원에 불어오는 따스한 봄바람 🌸",
        "맑고 청명한 하늘 아래 수목원 걷기 좋은 날 🌲",
        "구름 한 점 없는 은빛 금강의 시원한 풍경 🏞️",
        "이응다리 노을 산책을 추천하는 상쾌한 온도 🌉"
    ];
    
    // Set initially, then cycle every 10s slightly
    let cycle = 0;
    setInterval(() => {
        cycle = (cycle + 1) % temps.length;
        const tempEl = DOM.weatherWidget.querySelector(".weather-temp");
        const descEl = DOM.weatherWidget.querySelector(".weather-desc");
        
        if (tempEl && descEl) {
            tempEl.innerText = `${temps[cycle]}°C`;
            descEl.innerText = desc[cycle % desc.length];
        }
    }, 10000);
}

// Switch between navigation tabs smoothly
function switchTab(tabId) {
    if (tabId === STATE.currentTab) return;
    
    // Update Header Active Nav Link
    DOM.navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("data-tab") === tabId) {
            link.classList.add("active");
        }
    });
    
    // Toggle Section visibility
    DOM.tabSections.forEach(section => {
        if (section.id === `tab-${tabId}`) {
            section.style.display = "block";
            setTimeout(() => {
                section.classList.add("active-section");
            }, 50);
        } else {
            section.classList.remove("active-section");
            section.style.display = "none";
        }
    });
    
    STATE.currentTab = tabId;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// --- 6. EXPLORE & CARD GENERATION MODULE ---
function renderExploreGrid(filter) {
    DOM.exploreCardGrid.innerHTML = "";
    
    const filteredDB = ATTRACTIONS_DB.filter(attraction => {
        if (filter === "all") return true;
        return attraction.category === filter;
    });
    
    filteredDB.forEach(item => {
        const card = document.createElement("div");
        card.className = "attraction-card glass-panel hover-lift";
        card.id = `card-${item.id}`;
        
        // Formulate tag markup
        const tagsMarkup = item.tags.map(t => `<span class="tag">${t}</span>`).join("");
        
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${item.image}" alt="${item.name}">
                <div class="card-tags">
                    <span class="tag tag-cat">${getKoreanCategory(item.category)}</span>
                    ${tagsMarkup}
                </div>
            </div>
            <div class="card-content">
                <div class="card-header-row">
                    <h3 class="card-title">${item.name}</h3>
                    <div class="card-rating">★ ${item.rating}</div>
                </div>
                <p class="card-desc">${item.desc}</p>
                <div class="card-footer">
                    <div class="card-meta">
                        <span>⏱️ 약 ${item.duration} 소요</span>
                    </div>
                    <div class="card-actions">
                        <button class="btn-card-icon" title="상세보기" onclick="openDetailsModal('${item.id}')">👁️</button>
                        <button class="btn-card-icon" title="일정에 추가" onclick="addAttractionToItineraryDirect('${item.id}')">+</button>
                    </div>
                </div>
            </div>
        `;
        
        DOM.exploreCardGrid.appendChild(card);
    });
}

function getKoreanCategory(cat) {
    const categories = {
        nature: "자연/힐링 🌲",
        night: "야경/연인 🌙",
        family: "가족/체험 👨‍👩‍👧",
        experience: "체험/전망 🏛️"
    };
    return categories[cat] || "관광명소";
}

// --- 7. DETAILS MODAL MODULE ---
let currentSelectedModalId = null;

function openDetailsModal(id) {
    const attraction = ATTRACTIONS_DB.find(item => item.id === id);
    if (!attraction) return;
    
    currentSelectedModalId = id;
    
    // Fill text & values
    DOM.modalImg.src = attraction.image;
    DOM.modalImg.alt = attraction.name;
    DOM.modalTitle.innerText = attraction.name;
    DOM.modalSubtitle.innerText = attraction.englishName;
    DOM.modalRating.innerText = attraction.rating;
    DOM.modalDuration.innerText = attraction.duration;
    DOM.modalCatText.innerText = getKoreanCategory(attraction.category);
    DOM.modalDesc.innerText = attraction.details;
    DOM.modalTips.innerText = attraction.tips;
    DOM.modalAddress.innerText = attraction.address;
    DOM.modalHours.innerText = attraction.hours;
    
    // Generate tag elements
    DOM.modalTags.innerHTML = "";
    attraction.tags.forEach(t => {
        const span = document.createElement("span");
        span.className = "tag";
        span.innerText = t;
        DOM.modalTags.appendChild(span);
    });
    
    // Set Action button click handler
    DOM.modalAddBtn.onclick = () => {
        addAttractionToItineraryDirect(id);
        closeModal();
    };
    
    // Display Modal
    DOM.detailsModal.classList.add("active");
    DOM.body.style.overflow = "hidden"; // disable background scrolling
}

function closeModal() {
    DOM.detailsModal.classList.remove("active");
    DOM.body.style.overflow = "";
    currentSelectedModalId = null;
}

// --- 8. PLANNER & TIMELINE ENGINE ---
function changeDuration(days) {
    STATE.selectedDuration = days;
    
    if (days === 1) {
        DOM.btnDuration1.classList.add("active");
        DOM.btnDuration2.classList.remove("active");
        DOM.dayTabsHeader.style.display = "none";
        STATE.currentPlannerDay = 1;
    } else {
        DOM.btnDuration1.classList.remove("active");
        DOM.btnDuration2.classList.add("active");
        DOM.dayTabsHeader.style.display = "flex";
        // Sync Active Class on tabs
        DOM.dayTabs.forEach(t => {
            t.classList.remove("active");
            if (parseInt(t.getAttribute("data-day")) === STATE.currentPlannerDay) {
                t.classList.add("active");
            }
        });
    }
    
    saveToLocalStorage();
    renderTimeline();
}

function renderQuickDrawer() {
    DOM.quickDrawer.innerHTML = "";
    
    ATTRACTIONS_DB.forEach(item => {
        const div = document.createElement("div");
        div.className = "quick-attraction-item";
        div.innerHTML = `
            <div class="quick-attraction-info">
                <span class="quick-title">${item.name}</span>
                <span class="quick-meta">${getKoreanCategory(item.category)} • ⏱️ ${item.duration}</span>
            </div>
            <button class="quick-add-btn" onclick="addAttractionToItineraryDirect('${item.id}')" title="플래너에 추가">+</button>
        `;
        DOM.quickDrawer.appendChild(div);
    });
}

function addAttractionToItineraryDirect(id) {
    const attraction = ATTRACTIONS_DB.find(item => item.id === id);
    if (!attraction) return;
    
    // Check if attraction exists in ANY slot of the CURRENT selected Day or all days
    const currentDay = STATE.currentPlannerDay;
    const dayPlan = STATE.itinerary[currentDay];
    
    const exists = Object.values(dayPlan).some(slotArr => slotArr.includes(id));
    if (exists) {
        alert(`'${attraction.name}'은(는) 이미 Day ${currentDay} 계획에 추가되어 있습니다!`);
        return;
    }
    
    // Auto placement slot logic
    let targetSlot = "afternoon"; // default fallback
    
    if (attraction.category === "night") {
        targetSlot = "evening";
    } else if (attraction.category === "experience" || attraction.id === "observatory") {
        targetSlot = "morning";
    } else if (attraction.category === "nature" && attraction.id === "arboretum") {
        targetSlot = "morning";
    }
    
    // Add to state
    STATE.itinerary[currentDay][targetSlot].push(id);
    saveToLocalStorage();
    renderTimeline();
    
    // Micro transition feedback: alert or visual bounce
    showNotification(`📍 '${attraction.name}'이(가) Day ${currentDay}의 ${getKoreanSlotName(targetSlot)} 일정에 추가되었습니다.`);
}

function getKoreanSlotName(slot) {
    if (slot === "morning") return "오전";
    if (slot === "afternoon") return "오후";
    return "저녁";
}

function removeFromItinerary(id, slot) {
    const currentDay = STATE.currentPlannerDay;
    STATE.itinerary[currentDay][slot] = STATE.itinerary[currentDay][slot].filter(itemId => itemId !== id);
    
    saveToLocalStorage();
    renderTimeline();
}

function moveAttraction(itemId, sourceSlot, targetSlot) {
    const currentDay = STATE.currentPlannerDay;
    
    // If it comes from quick drawer or details modal, sourceSlot will be empty
    if (!sourceSlot) {
        // Prevent duplicate check
        const exists = Object.values(STATE.itinerary[currentDay]).some(arr => arr.includes(itemId));
        if (exists) return;
        STATE.itinerary[currentDay][targetSlot].push(itemId);
    } else {
        // Standard slot-to-slot drag movement
        if (sourceSlot === targetSlot) return; // dropped in same slot
        
        // Remove from old
        STATE.itinerary[currentDay][sourceSlot] = STATE.itinerary[currentDay][sourceSlot].filter(id => id !== itemId);
        // Add to new
        STATE.itinerary[currentDay][targetSlot].push(itemId);
    }
    
    saveToLocalStorage();
    renderTimeline();
}

function renderTimeline() {
    const currentDay = STATE.currentPlannerDay;
    const dayPlan = STATE.itinerary[currentDay];
    
    const slots = ["morning", "afternoon", "evening"];
    let totalItems = 0;
    
    slots.forEach(slot => {
        const slotContainer = document.getElementById(`slot-${slot}`);
        const slotItemIds = dayPlan[slot];
        
        // Save initial empty message template
        let emptyMsg = "";
        if (slot === "morning") emptyMsg = "오전 시간대에 어울리는 명소를 넣어보세요!";
        if (slot === "afternoon") emptyMsg = "오후 시간대에 어울리는 명소를 넣어보세요!";
        if (slot === "evening") emptyMsg = "아름다운 세종 야경 명소를 넣어보세요!";
        
        slotContainer.innerHTML = `<div class="empty-slot-msg" style="display: none;">${emptyMsg}</div>`;
        const emptyMsgEl = slotContainer.querySelector(".empty-slot-msg");
        
        if (slotItemIds.length === 0) {
            emptyMsgEl.style.display = "block";
        } else {
            emptyMsgEl.style.display = "none";
            
            slotItemIds.forEach(itemId => {
                const attraction = ATTRACTIONS_DB.find(item => item.id === itemId);
                if (!attraction) return;
                
                totalItems++;
                
                const itemDiv = document.createElement("div");
                itemDiv.className = "timeline-item";
                itemDiv.draggable = true;
                itemDiv.setAttribute("data-id", itemId);
                itemDiv.setAttribute("data-slot", slot);
                
                itemDiv.innerHTML = `
                    <span class="item-drag-handle">☰</span>
                    <img src="${attraction.image}" alt="${attraction.name}" class="item-thumb">
                    <div class="item-details">
                        <h4 class="item-title">${attraction.name}</h4>
                        <p class="item-meta">⏱️ 권장 소요: ${attraction.duration}</p>
                    </div>
                    <button class="item-remove-btn" onclick="removeFromItinerary('${itemId}', '${slot}')" title="삭제">&times;</button>
                `;
                
                // Add native HTML5 Drag Handlers
                itemDiv.addEventListener("dragstart", (e) => {
                    itemDiv.classList.add("dragging");
                    e.dataTransfer.setData("text/plain", itemId);
                    e.dataTransfer.setData("sourceSlot", slot);
                    e.dataTransfer.effectAllowed = "move";
                });
                
                itemDiv.addEventListener("dragend", () => {
                    itemDiv.classList.remove("dragging");
                });
                
                slotContainer.appendChild(itemDiv);
            });
        }
    });
    
    // Render Itinerary Path Flow Text Status
    updateRouteStatusText(totalItems);
}

function updateRouteStatusText(totalItems) {
    if (totalItems === 0) {
        DOM.routeSummaryText.innerHTML = `현재 플래너가 비어 있습니다. 명소를 추가해 나만의 코스를 완성해 보세요.`;
        return;
    }
    
    const dayPlan = STATE.itinerary[STATE.currentPlannerDay];
    const route = [];
    
    if (dayPlan.morning.length > 0) {
        dayPlan.morning.forEach(id => {
            const name = ATTRACTIONS_DB.find(i => i.id === id)?.name;
            if (name) route.push(name);
        });
    }
    if (dayPlan.afternoon.length > 0) {
        dayPlan.afternoon.forEach(id => {
            const name = ATTRACTIONS_DB.find(i => i.id === id)?.name;
            if (name) route.push(name);
        });
    }
    if (dayPlan.evening.length > 0) {
        dayPlan.evening.forEach(id => {
            const name = ATTRACTIONS_DB.find(i => i.id === id)?.name;
            if (name) route.push(name);
        });
    }
    
    const routeChain = route.map(name => `<strong class="text-gradient">${name}</strong>`).join(" ➔ ");
    DOM.routeSummaryText.innerHTML = `<strong>Day ${STATE.currentPlannerDay} 동선 체인:</strong> ${routeChain}`;
}

function clearPlanner() {
    if (!confirm("정말 작성 중인 여행 계획을 전부 초기화하시겠습니까?")) return;
    
    STATE.itinerary = {
        1: { morning: [], afternoon: [], evening: [] },
        2: { morning: [], afternoon: [], evening: [] }
    };
    saveToLocalStorage();
    renderTimeline();
    showNotification("🧹 모든 여행 계획이 깨끗하게 청소되었습니다.");
}

// --- 9. AI RECOMMENDATION WIZARD ENGINE ---
let wizardState = {
    companion: "solo",
    style: "nature",
    days: 1,
    trans: "public"
};
let currentWizardStep = 1;

function openWizard() {
    currentWizardStep = 1;
    updateWizardView();
    DOM.wizardModal.classList.add("active");
    DOM.body.style.overflow = "hidden";
}

function closeWizard() {
    DOM.wizardModal.classList.remove("active");
    DOM.body.style.overflow = "";
}

function updateWizardView() {
    // Toggle active step divs
    DOM.wizardSteps.forEach(stepDiv => {
        const stepNum = parseInt(stepDiv.id.split("-").pop());
        if (stepNum === currentWizardStep) {
            stepDiv.classList.add("active");
        } else {
            stepDiv.classList.remove("active");
        }
    });
    
    // Toggle dot classes
    DOM.stepDots.forEach(dot => {
        const dotStep = parseInt(dot.getAttribute("data-step"));
        if (dotStep === currentWizardStep) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }
    });
    
    // Toggle Navigation Buttons visibility/labels
    if (currentWizardStep === 1) {
        DOM.btnWizardPrev.style.visibility = "hidden";
    } else {
        DOM.btnWizardPrev.style.visibility = "visible";
    }
    
    if (currentWizardStep === 3) {
        DOM.btnWizardNext.innerText = "🌟 맞춤 일정표 생성";
    } else {
        DOM.btnWizardNext.innerText = "다음 단계";
    }
}

function handleWizardNext() {
    if (currentWizardStep < 3) {
        currentWizardStep++;
        updateWizardView();
    } else {
        // Step 3 completed: process selections and build itinerary
        processWizardItinerary();
    }
}

function handleWizardPrev() {
    if (currentWizardStep > 1) {
        currentWizardStep--;
        updateWizardView();
    }
}

function processWizardItinerary() {
    // Read selections
    const selectedCompanion = document.querySelector('input[name="companion"]:checked').value;
    const selectedStyle = document.querySelector('input[name="style"]:checked').value;
    const selectedDays = parseInt(document.querySelector('input[name="wizard-days"]:checked').value);
    const selectedTrans = document.querySelector('input[name="trans"]:checked').value;
    
    // Show premium simulated loading screen
    DOM.btnWizardNext.innerHTML = `
        <span class="dot-indicator pulsing"></span> AI 추천 일정 설계 중...
    `;
    DOM.btnWizardNext.disabled = true;
    
    setTimeout(() => {
        // Itinerary algorithm injection based on selectedStyle
        STATE.itinerary = {
            1: { morning: [], afternoon: [], evening: [] },
            2: { morning: [], afternoon: [], evening: [] }
        };
        
        if (selectedStyle === "nature") {
            // Nature healing priority
            STATE.itinerary[1].morning.push("arboretum");
            STATE.itinerary[1].afternoon.push("lake_park");
            STATE.itinerary[1].evening.push("bridge");
            
            if (selectedDays === 2) {
                STATE.itinerary[2].afternoon.push("reservoir");
                STATE.itinerary[2].morning.push("observatory");
            }
        } else if (selectedStyle === "night") {
            // Romance / trendy priority
            STATE.itinerary[1].morning.push("observatory");
            STATE.itinerary[1].afternoon.push("lake_park");
            STATE.itinerary[1].evening.push("bridge");
            
            if (selectedDays === 2) {
                STATE.itinerary[2].afternoon.push("reservoir");
                STATE.itinerary[2].morning.push("arboretum");
            }
        } else {
            // Experience & Family fun priority
            STATE.itinerary[1].morning.push("observatory");
            STATE.itinerary[1].afternoon.push("bear_tree");
            STATE.itinerary[1].evening.push("lake_park");
            
            if (selectedDays === 2) {
                STATE.itinerary[2].morning.push("arboretum");
                STATE.itinerary[2].evening.push("bridge");
            }
        }
        
        // Sync duration settings
        changeDuration(selectedDays);
        saveToLocalStorage();
        renderTimeline();
        
        // Complete wizard visual feedback
        DOM.btnWizardNext.disabled = false;
        closeWizard();
        switchTab("planner");
        
        // Trigger success notification
        alert(`🔮 AI 스마트 마법사가 귀하의 여행 일정표를 완성했습니다!\n\n• 스타일: ${getStyleLabel(selectedStyle)}\n• 동행: ${getCompanionLabel(selectedCompanion)}\n• 기간: ${selectedDays === 1 ? '당일치기' : '1박 2일'}\n\n하단의 타임라인에서 완성된 여행 계획을 확인해 보세요.`);
    }, 1800);
}

function getStyleLabel(style) {
    if (style === "nature") return "초록빛 자연 치유";
    if (style === "night") return "화려한 야경 & 핫플";
    return "체험 & 명소 탐방";
}

function getCompanionLabel(comp) {
    if (comp === "solo") return "나홀로 사색";
    if (comp === "couple") return "로맨틱 연인";
    return "화목한 가족";
}

function injectPresetCourse(courseType) {
    STATE.itinerary = {
        1: { morning: [], afternoon: [], evening: [] },
        2: { morning: [], afternoon: [], evening: [] }
    };
    
    if (courseType === "healing") {
        // Healing green
        STATE.itinerary[1].morning.push("arboretum");
        STATE.itinerary[1].afternoon.push("lake_park");
        STATE.itinerary[1].evening.push("bridge");
        changeDuration(1);
        showNotification("🌲 '힐링/자연 코스' 일정이 플래너 보드에 복사되었습니다.");
    } else if (courseType === "night") {
        // Romantic night
        STATE.itinerary[1].morning.push("observatory");
        STATE.itinerary[1].afternoon.push("reservoir");
        STATE.itinerary[1].evening.push("bridge");
        changeDuration(1);
        showNotification("🌙 '황홀한 야경 커플 코스' 일정이 플래너 보드에 복사되었습니다.");
    } else if (courseType === "family") {
        // Family fun (2 days)
        STATE.itinerary[1].morning.push("observatory");
        STATE.itinerary[1].afternoon.push("bear_tree");
        STATE.itinerary[1].evening.push("lake_park");
        
        STATE.itinerary[2].morning.push("arboretum");
        STATE.itinerary[2].afternoon.push("reservoir");
        STATE.itinerary[2].evening.push("bridge");
        
        changeDuration(2);
        showNotification("👨‍👩‍👧 '가족 맞춤 체험 코스(2일)'가 플래너 보드에 세팅되었습니다.");
    }
    
    saveToLocalStorage();
    renderTimeline();
}

// --- 10. TEXT EXPORTER & LOCALSTORAGE ---
function copyPlannerToClipboard() {
    const days = STATE.selectedDuration;
    let text = `=======================================\n`;
    text += `  [SEJONG TOUR] 나만의 스마트 세종시 여행 계획\n`;
    text += `=======================================\n\n`;
    
    for (let day = 1; day <= days; day++) {
        text += `■ Day ${day} 일정표\n`;
        const plan = STATE.itinerary[day];
        
        // Morning
        text += `  - 오전 (09:00 ~ 12:00):\n`;
        if (plan.morning.length === 0) text += `    * 비어있음 (휴식 및 자유 일정)\n`;
        else {
            plan.morning.forEach(id => {
                const item = ATTRACTIONS_DB.find(i => i.id === id);
                if (item) text += `    * ${item.name} (${item.address}) - 권장 ${item.duration}\n`;
            });
        }
        
        // Afternoon
        text += `  - 오후 (13:00 ~ 17:00):\n`;
        if (plan.afternoon.length === 0) text += `    * 비어있음 (휴식 및 자유 일정)\n`;
        else {
            plan.afternoon.forEach(id => {
                const item = ATTRACTIONS_DB.find(i => i.id === id);
                if (item) text += `    * ${item.name} (${item.address}) - 권장 ${item.duration}\n`;
            });
        }
        
        // Evening
        text += `  - 저녁 & 밤 (18:00 ~ 21:00):\n`;
        if (plan.evening.length === 0) text += `    * 비어있음 (휴식 및 자유 일정)\n`;
        else {
            plan.evening.forEach(id => {
                const item = ATTRACTIONS_DB.find(i => i.id === id);
                if (item) text += `    * ${item.name} (${item.address}) - 권장 ${item.duration}\n`;
            });
        }
        text += `\n`;
    }
    
    text += `🌱 친환경 스마트 도시 세종특별자치시와 함께 행복한 추억 만드세요!`;
    
    navigator.clipboard.writeText(text).then(() => {
        showNotification("📋 여행 일정 텍스트 요약본이 클립보드에 안전하게 복사되었습니다!");
    }).catch(err => {
        console.error("클립보드 복사 실패: ", err);
        alert(text); // fallback alert display
    });
}

function saveToLocalStorage() {
    localStorage.setItem("sejong_itinerary", JSON.stringify(STATE.itinerary));
    localStorage.setItem("sejong_duration", STATE.selectedDuration);
}

function loadFromLocalStorage() {
    const savedPlan = localStorage.getItem("sejong_itinerary");
    const savedDuration = localStorage.getItem("sejong_duration");
    
    if (savedPlan) {
        try {
            STATE.itinerary = JSON.parse(savedPlan);
        } catch(e) {
            console.error("Failed to parse saved plan: ", e);
        }
    }
    
    if (savedDuration) {
        const days = parseInt(savedDuration);
        STATE.selectedDuration = days;
        // Sync Buttons Visual State
        setTimeout(() => {
            changeDuration(days);
        }, 100);
    }
}

// Custom Toast notification
function showNotification(message) {
    const toast = document.createElement("div");
    toast.className = "glass-panel animate-fade-in-up";
    toast.style.position = "fixed";
    toast.style.bottom = "24px";
    toast.style.right = "24px";
    toast.style.padding = "14px 24px";
    toast.style.zIndex = "9999";
    toast.style.borderRadius = "50px";
    toast.style.border = "1px solid rgba(16, 185, 129, 0.4)";
    toast.style.background = "rgba(7, 11, 19, 0.9)";
    toast.style.boxShadow = "0 8px 30px rgba(16, 185, 129, 0.2)";
    toast.style.fontSize = "0.85rem";
    toast.style.fontWeight = "600";
    toast.style.color = "#ffffff";
    toast.innerHTML = `✨ ${message}`;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(15px)";
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// --- 11. START THE APP ---
document.addEventListener("DOMContentLoaded", initApp);
