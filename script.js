
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const year = document.getElementById("year");

const modal = document.getElementById("infoModal");
const modalClose = document.getElementById("modalClose");

const modalEyebrow = document.getElementById("modalEyebrow");
const modalTitle = document.getElementById("modalTitle");
const modalLabel = document.getElementById("modalLabel");
const modalMain = document.getElementById("modalMain");
const modalSubLabel = document.getElementById("modalSubLabel");
const modalSub = document.getElementById("modalSub");
const modalNote = document.getElementById("modalNote");
const modalDescription = document.getElementById("modalDescription");

const modalSpecs = document.getElementById("modalSpecs");

const specEngine = document.getElementById("specEngine");
const specPower = document.getElementById("specPower");
const specDrive = document.getElementById("specDrive");
const specTransmission = document.getElementById("specTransmission");
const specYear = document.getElementById("specYear");

year.textContent = new Date().getFullYear();

// Mobile navigation

menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Modal

function openModal({
    eyebrow,
    title,
    label,
    main,
    subLabel,
    sub,
    note = "",
    description = "",
    specs = null
}) {
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalLabel.textContent = label;
    modalMain.textContent = main;
    modalSubLabel.textContent = subLabel;
    modalSub.textContent = sub;
    modalDescription.textContent = description;

    modalNote.textContent = note;
    modalNote.style.display = note ? "" : "none";

    // Technical specifications

    if (specs) {
        modalSpecs.style.display = "block";

        specEngine.textContent = specs.engine || "—";
        specPower.textContent = specs.power || "—";
        specDrive.textContent = specs.drive || "—";
        specTransmission.textContent = specs.transmission || "—";
        specYear.textContent = specs.year || "—";
    } else {
        modalSpecs.style.display = "none";
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
    modalClose.focus();
}

function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

// Crew profiles

document.querySelectorAll(".crew-card").forEach((card) => {
    card.addEventListener("click", () => {

        openModal({
            eyebrow: `VSS / CREW PROFILE / ${card.dataset.number}`,
            title: card.dataset.name,
            label: "STATUS",
            main: card.dataset.role,
            subLabel: "IN THE GARAGE",
            sub: card.dataset.cars,
            note: "A member of Viazivok Speed Stars."
        });

    });
});

// Car descriptions

const carDescriptions = {

    "Renault Duster":
        "Этот бобик самая новая машина, но уже капиталиная несколько раз. При поворотах может переворачиваться как жук-навозник.",

    "Suzuki Swift":
        "Пока раскрутишь этого JDM-монстра, надо будет уже притормаживать.",

    "ZAZ Slavuta":
        "Самая патриотичная и душевная машина не только для владельца, а и для всей команды. Именно она положила начало этой истории.",

    "Honda Civic":
        "Огромный потенциал, чудо инженерной мысли, на которое возлагают большие надежды.",

    "Lada Kalina":
        "Реплика на Subaru (не работает один цилиндр).",

    "Škoda Fabia":
        "Никто точно не знает, сколько в ней л.с., но подогрев сидений и полуковши дают 10 л.с."
};

// Car specifications
// Unknown values are intentionally left blank.

const carSpecifications = {

    "Renault Duster": {
        engine: "NOT SET",
        power: "NOT SET",
        drive: "NOT SET",
        transmission: "NOT SET",
        year: "NOT SET"
    },

    "Suzuki Swift": {
        engine: "NOT SET",
        power: "NOT SET",
        drive: "NOT SET",
        transmission: "NOT SET",
        year: "NOT SET"
    },

    "ZAZ Slavuta": {
        engine: "NOT SET",
        power: "NOT SET",
        drive: "NOT SET",
        transmission: "NOT SET",
        year: "NOT SET"
    },

    "Honda Civic": {
        engine: "NOT SET",
        power: "NOT SET",
        drive: "NOT SET",
        transmission: "NOT SET",
        year: "NOT SET"
    },

    "Lada Kalina": {
        engine: "NOT SET",
        power: "NOT SET",
        drive: "NOT SET",
        transmission: "NOT SET",
        year: "1997"
    },

    "Škoda Fabia": {
        engine: "1.6 TDI CR",
        power: "90 h.p 230N/m",
        drive: "FWD",
        transmission: "5-speed manual",
        year: "2014"
    }

};

// Car details

document.querySelectorAll(".car-card").forEach((car) => {

    car.addEventListener("click", () => {

        const model = car.dataset.model;

        openModal({
            eyebrow: `VSS / GARAGE FILE / ${car.dataset.number}`,
            title: model,

            label: "OWNER",
            main: car.dataset.owner,

            subLabel: "VEHICLE",
            sub: model,

            description: carDescriptions[model] || "",

            specs: carSpecifications[model] || null,

            note: ""
        });

    });

});

// Close modal

modalClose.addEventListener("click", closeModal);

modal.querySelector("[data-close]").addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        modal.classList.contains("is-open")
    ) {
        closeModal();
    }

});

// ===== EUROBEAT PLAYER =====

// ===== EUROBEAT PLAYLIST =====

// ADD YOUR SONGS HERE
const playlist = [
    {
        title: "I Need Your Love",
        src: "./music/Dave Simon - I Need Your Love.mp3"
    },
    {
        title: "Dance Around The World",
        src: "./music/Delta Queens - Dance Around The World.mp3"
    },
    {
        title: "Don't Stop The Music",
        src: "./music/Lou Grant - Don't Stop The Music.mp3"
    },
    {
        title: "Running In The 90's",
        src: "./music/Max Coveri - Running In The 90's.mp3"
    },
    {
        title: "Heartbeat",
        src: "./music/Nathalie - Heartbeat.mp3"
    },
    {
        title: "Lonely Love",
        src: "./music/Sophie - Lonely Love.mp3"
    },
    {
        title: "Love & Money",
        src: "./music/Za-Za - Love & Money.mp3"
    }
];

const audio = document.getElementById("siteAudio");
const playButton = document.getElementById("musicPlay");
const prevButton = document.getElementById("musicPrev");
const nextButton = document.getElementById("musicNext");

const title = document.getElementById("musicTitle");
const status = document.getElementById("musicStatus");
const progress = document.getElementById("musicProgress");

const volume = document.getElementById("musicVolume");
const currentTime = document.getElementById("musicCurrent");
const duration = document.getElementById("musicDuration");

const player = document.querySelector(".music-player");

let currentTrack = 0;

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return min + ":" + String(sec).padStart(2, "0");
}

function loadTrack(index) {
    currentTrack = (index + playlist.length) % playlist.length;

    audio.src = playlist[currentTrack].src;
    title.textContent = playlist[currentTrack].title;

    progress.style.width = "0%";
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
}

async function playTrack() {
    try {
        await audio.play();
    } catch (error) {
        status.textContent = "ERROR";
        console.error("Playback error:", error);
    }
}

playButton.addEventListener("click", async () => {
    if (audio.paused) {
        await playTrack();
    } else {
        audio.pause();
    }
});

nextButton.addEventListener("click", async () => {
    loadTrack(currentTrack + 1);
    await playTrack();
});

prevButton.addEventListener("click", async () => {
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
    } else {
        loadTrack(currentTrack - 1);
        await playTrack();
    }
});

// AUTOMATIC NEXT SONG
audio.addEventListener("ended", () => {
    loadTrack(currentTrack + 1);
    playTrack();
});

audio.addEventListener("play", () => {
    playButton.textContent = "Ⅱ";
    status.textContent = "PLAYING";
    player.classList.add("is-playing");
});

audio.addEventListener("pause", () => {
    playButton.textContent = "▶";
    status.textContent = "PAUSED";
    player.classList.remove("is-playing");
});

audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.style.width =
            (audio.currentTime / audio.duration * 100) + "%";
    }

    currentTime.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("error", () => {
    status.textContent = "FILE ERROR";
    console.error("Cannot load:", audio.src);
});

volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
});

audio.volume = 0.5;

// Load first song, but don't autoplay
loadTrack(0);
status.textContent = "READY";

// ===== JAPAN RACING MAP =====

const japanMap = L.map("japanMap", {
    zoomControl: true,
    scrollWheelZoom: true
}).setView([36.2, 138.5], 6);

// Map tiles

L.tileLayer(
    "https://tile.openstreetmap.de/{z}/{x}/{y}.png",
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(japanMap);



// Racing locations
const racingRoutes = {
    c1: {
        name: "C1 LOOP",
        coordinates: [35.6655, 139.7597],
        zoom: 13,
        description: "The legendary Tokyo Metropolitan Expressway.",
        distance: "14.8",
        points: [
            [35.6655, 139.7597],
            [35.6740, 139.7510],
            [35.6810, 139.7580],
            [35.6790, 139.7710],
            [35.6680, 139.7800],
            [35.6570, 139.7710],
            [35.6510, 139.7580],
            [35.6580, 139.7460],
            [35.6655, 139.7597]
        ]
    },

    wangan: {
        name: "WANGAN LINE",
        coordinates: [35.6205, 139.7800],
        zoom: 12,
        description: "Tokyo Bay expressway.",
        distance: "21.6",
        points: [
            [35.6205, 139.7800],
            [35.6150, 139.7950],
            [35.6050, 139.8100],
            [35.5950, 139.8300],
            [35.5850, 139.8500]
        ]
    },

    hakone: {
        name: "HAKONE",
        coordinates: [35.2325, 139.0230],
        zoom: 12,
        description: "Mountain roads and spectacular views.",
        distance: "APPROX.",
        points: [
            [35.2325, 139.0230],
            [35.2400, 139.0300],
            [35.2470, 139.0200],
            [35.2530, 139.0340],
            [35.2600, 139.0400]
        ]
    },

    akagi: {
        name: "AKAGI",
        coordinates: [36.5600, 139.1700],
        zoom: 12,
        description: "Mount Akagi mountain road.",
        distance: "APPROX.",
        points: [
            [36.5600, 139.1700],
            [36.5650, 139.1800],
            [36.5700, 139.1750],
            [36.5750, 139.1900],
            [36.5800, 139.1850]
        ]
    }
};

// Custom map marker
const racingIcon = L.divIcon({
    className: "racing-marker",
    html: '<div class="marker-pulse"><span></span></div>',
    iconSize: [24, 24],
    iconAnchor: [12, 12]
});

// Create markers
// Create Japanese route lines and markers

Object.entries(racingRoutes).forEach(([id, route]) => {

    route.line = L.polyline(route.points, {
        color: "#ff5149",
        weight: 5,
        opacity: 0.9
    }).addTo(japanMap);

    const marker = L.marker(route.coordinates, {
        icon: racingIcon
    }).addTo(japanMap);

    marker.bindPopup(`
        <div class="map-popup">
            <strong>${route.name}</strong>
            <p>VYAZIVOK SPEED STARS</p>
        </div>
    `);

    route.marker = marker;
});

// Select route
function selectRacingRoute(id) {

    const route = racingRoutes[id];

    if (!route) return;

    japanMap.flyTo(route.coordinates, route.zoom, {
        duration: 1.5
    });

    route.marker.openPopup();

    document.getElementById("routeTitle").textContent = route.name;

    document.getElementById("routeDescription").textContent =
    `${route.description} | DISTANCE: ${route.distance} KM`;

    document.querySelectorAll(".route-btn").forEach(button => {
        button.classList.remove("active");
    });

    const activeButton = document.querySelector(
        `.route-btn[data-route="${id}"]`
    );

    if (activeButton) {
        activeButton.classList.add("active");
    }
}

// Button events
document.querySelectorAll(".route-btn").forEach(button => {

    button.addEventListener("click", () => {
        selectRacingRoute(button.dataset.route);
    });

});

// Initial selection
selectRacingRoute("c1");


/* ===== CUSTOM ROUTE DRAWING SYSTEM ===== */

const addRouteBtn = document.getElementById("addRouteBtn");
const editorPanel = document.getElementById("routeEditorPanel");
const drawingStatus = document.getElementById("drawingStatus");

const routeNameInput = document.getElementById("customRouteName");
const routeDescriptionInput = document.getElementById("customRouteDescription");

const undoRoutePoint = document.getElementById("undoRoutePoint");
const cancelRouteBtn = document.getElementById("cancelRouteBtn");
const saveRouteBtn = document.getElementById("saveRouteBtn");

let isDrawingRoute = false;
let currentPoints = [];
let previewLine = null;
let savedCustomRoutes = [];

const CUSTOM_ROUTES_KEY = "vss_custom_routes";

// Read saved routes
try {
    savedCustomRoutes = JSON.parse(
        localStorage.getItem(CUSTOM_ROUTES_KEY) || "[]"
    );

    if (!Array.isArray(savedCustomRoutes)) {
        savedCustomRoutes = [];
    }
} catch {
    savedCustomRoutes = [];
}

// Update drawing preview
function updateRoutePreview() {

    if (previewLine) {
        japanMap.removeLayer(previewLine);
    }

    if (currentPoints.length > 0) {

        previewLine = L.polyline(currentPoints, {
            color: "#ff5149",
            weight: 5,
            opacity: 0.9,
            dashArray: "10, 8"
        }).addTo(japanMap);

    }

    drawingStatus.textContent =
        `Points added: ${currentPoints.length}. Click the map to continue.`;
}

// Start drawing
addRouteBtn.addEventListener("click", () => {

    isDrawingRoute = true;
    currentPoints = [];

    editorPanel.hidden = false;
    document.body.classList.add("map-drawing-active");

    if (previewLine) {
        japanMap.removeLayer(previewLine);
        previewLine = null;
    }

    drawingStatus.textContent =
        "Drawing mode active. Click the map to add points.";

    addRouteBtn.textContent = "DRAWING MODE ACTIVE";

});

// Add point on map
japanMap.on("click", (event) => {

    if (!isDrawingRoute) return;

    currentPoints.push([
        event.latlng.lat,
        event.latlng.lng
    ]);

    updateRoutePreview();

});

// Undo last point
undoRoutePoint.addEventListener("click", () => {

    if (!currentPoints.length) return;

    currentPoints.pop();
    updateRoutePreview();

});

// Cancel drawing
function cancelRouteDrawing() {

    isDrawingRoute = false;
    currentPoints = [];

    if (previewLine) {
        japanMap.removeLayer(previewLine);
        previewLine = null;
    }

    editorPanel.hidden = true;
    document.body.classList.remove("map-drawing-active");

    addRouteBtn.textContent = "+ ADD YOUR ROUTE";

}

cancelRouteBtn.addEventListener("click", cancelRouteDrawing);
// Calculate route distance in kilometers
function calculateRouteDistance(points) {
    let totalDistance = 0;

    for (let i = 0; i < points.length - 1; i++) {
        const pointA = L.latLng(points[i][0], points[i][1]);
        const pointB = L.latLng(points[i + 1][0], points[i + 1][1]);

        totalDistance += pointA.distanceTo(pointB);
    }

    return (totalDistance / 1000).toFixed(2);
}
// Display a saved route

function displayCustomRoute(route) {

    const line = L.polyline(route.points, {
        color: "#ff5149",
        weight: 5,
        opacity: 0.9
    }).addTo(japanMap);

    const marker = L.marker(route.points[0], {
        icon: racingIcon
    }).addTo(japanMap);

    const popupContent = document.createElement("div");
    const popupTitle = document.createElement("strong");
    const popupText = document.createElement("p");

    popupTitle.textContent = route.name;
    popupText.textContent = "VYAZIVOK SPEED STARS";

    popupContent.append(popupTitle, popupText);
    marker.bindPopup(popupContent);

    // Route container
    const wrapper = document.createElement("div");
    wrapper.className = "custom-route-entry";

    // Route button
    const button = document.createElement("button");
    button.className = "route-btn custom-route-btn";

    const number = document.createElement("span");
    number.textContent = "★";

    const details = document.createElement("div");
    const title = document.createElement("strong");
    const subtitle = document.createElement("small");

    title.textContent = route.name;
    subtitle.textContent = "CUSTOM ROUTE";

    details.append(title, subtitle);
    button.append(number, details);

    button.addEventListener("click", () => {

        japanMap.fitBounds(line.getBounds(), {
            padding: [40, 40]
        });

        marker.openPopup();

        document.getElementById("routeTitle").textContent =
            route.name;

        document.getElementById("routeDescription").textContent =
            route.description || "Custom club route.";
            const distance = calculateRouteDistance(route.points);

document.getElementById("routeDescription").textContent =
    `${route.description || "Custom club route."} | DISTANCE: ${distance} KM`;

        document.querySelectorAll(".route-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-route-btn";
    deleteBtn.textContent = "×";
    deleteBtn.title = "Delete route";

    deleteBtn.addEventListener("click", () => {

        const confirmed = confirm(
            `Delete route "${route.name}"?`
        );

        if (!confirmed) return;

        japanMap.removeLayer(line);
        japanMap.removeLayer(marker);

        wrapper.remove();

        savedCustomRoutes = savedCustomRoutes.filter(
            item => item.id !== route.id
        );

        localStorage.setItem(
            CUSTOM_ROUTES_KEY,
            JSON.stringify(savedCustomRoutes)
        );

        if (
            document.getElementById("routeTitle").textContent ===
            route.name
        ) {
            document.getElementById("routeTitle").textContent =
                "SELECT A LOCATION";

            document.getElementById("routeDescription").textContent =
                "Choose a destination to discover the route.";
        }

    });

    wrapper.append(button, deleteBtn);

    document.querySelector(".route-list").appendChild(wrapper);
}


    



// Load existing routes
savedCustomRoutes.forEach(route => {

    if (
        route &&
        typeof route.name === "string" &&
        Array.isArray(route.points) &&
        route.points.length >= 2 &&
        route.points.every(point =>
            Array.isArray(point) &&
            point.length === 2 &&
            point.every(Number.isFinite) &&
            Math.abs(point[0]) <= 90 &&
            Math.abs(point[1]) <= 180
        )
    ) {
        displayCustomRoute(route);
    }

});

// Save route
const musicPlayer = document.querySelector(".music-player");

if (musicPlayer) {
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    musicPlayer.addEventListener("mousedown", (e) => {
        if (e.target.closest("button, input, audio")) return;

        isDragging = true;

        const rect = musicPlayer.getBoundingClientRect();

        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        musicPlayer.style.bottom = "auto";
        musicPlayer.style.right = "auto";
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;

        musicPlayer.style.left = `${e.clientX - offsetX}px`;
        musicPlayer.style.top = `${e.clientY - offsetY}px`;
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
    });
}