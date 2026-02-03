// Base de données des jeux et leurs voitures
const gamesData = {
    "Asphalt 9: Legends": {
        image: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/45/6c/33/456c3364-cbbb-87b4-21c6-fa4885a1f849/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
        cars: [
            "Ferrari LaFerrari", "Ferrari 488 GTB", "Ferrari F8 Tributo", "Ferrari SF90 Stradale",
            "Lamborghini Huracán", "Lamborghini Aventador", "Lamborghini Centenario", "Lamborghini Terzo Millennio",
            "Porsche 911 GT3 RS", "Porsche Taycan", "Porsche 918 Spyder",
            "McLaren P1", "McLaren 720S", "McLaren Senna",
            "Bugatti Chiron", "Bugatti Divo", "Bugatti Veyron",
            "Koenigsegg Jesko", "Koenigsegg Regera",
            "Nissan GT-R", "Nissan 370Z",
            "Chevrolet Corvette C7", "Chevrolet Camaro ZL1",
            "Ford GT", "Ford Mustang GT",
            "BMW M4", "BMW i8",
            "Mercedes-AMG GT", "Mercedes-AMG One",
            "Aston Martin Vantage", "Aston Martin Vulcan",
            "Dodge Viper", "Dodge Challenger SRT",
            "Acura NSX",
            "W Motors Lykan HyperSport",
            "Rimac Nevera"
        ]
    },
    "Real Racing 3": {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Real_Racing_3_logo.png/480px-Real_Racing_3_logo.png",
        cars: [
            "Ferrari 488 GTB", "Ferrari LaFerrari", "Ferrari F12berlinetta", "Ferrari 458 Italia",
            "Lamborghini Huracán", "Lamborghini Aventador", "Lamborghini Gallardo",
            "Porsche 911 GT3", "Porsche 918 Spyder", "Porsche Cayman GT4", "Porsche Taycan",
            "McLaren P1", "McLaren 650S", "McLaren F1",
            "Bugatti Veyron", "Bugatti Chiron",
            "Koenigsegg Agera", "Koenigsegg One:1",
            "Nissan GT-R", "Nissan 370Z",
            "Chevrolet Corvette C7", "Chevrolet Camaro SS",
            "Ford GT", "Ford Mustang GT", "Ford Focus RS",
            "BMW M4", "BMW M3", "BMW i8",
            "Mercedes-AMG GT", "Mercedes-Benz SLS AMG",
            "Aston Martin V12 Vantage", "Aston Martin DB11",
            "Dodge Challenger SRT", "Dodge Charger SRT",
            "Audi R8", "Audi TT RS",
            "Toyota Supra", "Toyota GT86",
            "Honda Civic Type R", "Honda NSX"
        ]
    },
    "Need for Speed No Limits": {
        image: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/16/e1/dc/16e1dc8b-0daf-ed9b-51bc-3f0205724f5d/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
        cars: [
            "Ferrari 458 Italia", "Ferrari LaFerrari", "Ferrari F40",
            "Lamborghini Huracán", "Lamborghini Aventador", "Lamborghini Diablo",
            "Porsche 911 GT3 RS", "Porsche 918 Spyder", "Porsche Carrera GT",
            "McLaren P1", "McLaren 650S", "McLaren F1",
            "Bugatti Veyron", "Bugatti Chiron",
            "Koenigsegg Agera", "Koenigsegg CCX",
            "Nissan GT-R", "Nissan Skyline GT-R", "Nissan 350Z",
            "Chevrolet Corvette C7", "Chevrolet Camaro Z28",
            "Ford GT", "Ford Mustang GT", "Ford Shelby GT500",
            "BMW M3", "BMW M4", "BMW M5",
            "Mercedes-AMG GT", "Mercedes-Benz SLR McLaren",
            "Dodge Viper", "Dodge Challenger SRT",
            "Subaru WRX STI", "Subaru BRZ",
            "Mitsubishi Lancer Evolution",
            "Toyota Supra", "Toyota AE86",
            "Honda Civic Type R", "Honda S2000",
            "Mazda RX-7", "Mazda MX-5"
        ]
    },
    "CSR Racing 2": {
        image: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/46/10/8b/46108bef-3dea-e06e-0afb-36d611d0a503/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/512x512bb.jpg",
        cars: [
            "Ferrari 488 GTB", "Ferrari LaFerrari", "Ferrari F12", "Ferrari 812 Superfast",
            "Lamborghini Huracán", "Lamborghini Aventador", "Lamborghini Sián",
            "Porsche 911 GT2 RS", "Porsche 918 Spyder", "Porsche Taycan",
            "McLaren P1", "McLaren 720S", "McLaren Speedtail",
            "Bugatti Chiron", "Bugatti Veyron", "Bugatti Divo",
            "Koenigsegg Agera RS", "Koenigsegg Jesko",
            "Nissan GT-R", "Nissan 370Z Nismo",
            "Chevrolet Corvette ZR1", "Chevrolet Camaro ZL1",
            "Ford GT", "Ford Mustang Shelby GT500",
            "BMW M4 GTS", "BMW M5",
            "Mercedes-AMG GT R", "Mercedes-AMG One",
            "Aston Martin Valkyrie", "Aston Martin Vantage",
            "Dodge Challenger SRT Demon", "Dodge Viper ACR",
            "Pagani Huayra", "Pagani Zonda",
            "Hennessey Venom GT",
            "SSC Tuatara"
        ]
    },
    "CarX Drift Racing 2": {
        image: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/04/e9/06/04e906ab-e18d-2a5b-0459-1eadec726059/AppIcon-1x_U007emarketing-0-8-0-85-220-0.png/512x512bb.jpg",
        cars: [
            "Nissan GT-R", "Nissan Skyline GT-R", "Nissan Silvia S15", "Nissan 350Z", "Nissan 370Z",
            "Toyota Supra", "Toyota AE86", "Toyota GT86", "Toyota Chaser",
            "BMW M3", "BMW M4", "BMW M5", "BMW E30",
            "Mazda RX-7", "Mazda RX-8", "Mazda MX-5",
            "Chevrolet Corvette C6", "Chevrolet Camaro",
            "Ford Mustang GT", "Ford Mustang RTR",
            "Dodge Challenger", "Dodge Charger",
            "Mercedes-Benz C63 AMG", "Mercedes-Benz E63 AMG",
            "Subaru WRX STI", "Subaru BRZ",
            "Mitsubishi Lancer Evolution",
            "Honda S2000", "Honda Civic",
            "Infiniti G35", "Infiniti Q60",
            "Lexus IS300", "Lexus RC F"
        ]
    },
    "Forza Street": {
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Forza_Horizon_5_cover.jpg/480px-Forza_Horizon_5_cover.jpg",
        cars: [
            "Ferrari 458 Italia", "Ferrari LaFerrari",
            "Lamborghini Huracán", "Lamborghini Aventador",
            "Porsche 911 GT3", "Porsche Cayman",
            "McLaren P1", "McLaren 570S",
            "Nissan GT-R", "Nissan 370Z",
            "Chevrolet Corvette", "Chevrolet Camaro",
            "Ford GT", "Ford Mustang GT", "Ford Focus RS",
            "BMW M4", "BMW i8",
            "Mercedes-AMG GT",
            "Aston Martin Vantage",
            "Dodge Viper", "Dodge Challenger",
            "Subaru WRX STI",
            "Mitsubishi Lancer Evolution",
            "Honda Civic Type R"
        ]
    }
};

// Extraire toutes les voitures uniques avec leur marque
function getAllCars() {
    const carsSet = new Map();

    for (const game in gamesData) {
        for (const car of gamesData[game].cars) {
            if (!carsSet.has(car)) {
                let brand, model;

                // Fusionner Mercedes-AMG et Mercedes-Benz en "Mercedes"
                if (car.startsWith('Mercedes-AMG') || car.startsWith('Mercedes-Benz')) {
                    brand = 'Mercedes';
                    model = car.replace('Mercedes-AMG ', '').replace('Mercedes-Benz ', '');
                } else {
                    const parts = car.split(' ');
                    brand = parts[0];
                    model = parts.slice(1).join(' ');
                }

                carsSet.set(car, { fullName: car, brand, model });
            }
        }
    }

    return Array.from(carsSet.values()).sort((a, b) => {
        if (a.brand !== b.brand) return a.brand.localeCompare(b.brand);
        return a.model.localeCompare(b.model);
    });
}

// Extraire toutes les marques uniques
function getAllBrands() {
    const brands = new Set();
    const cars = getAllCars();
    cars.forEach(car => brands.add(car.brand));
    return Array.from(brands).sort();
}

// URLs des logos des marques (Wikipedia Commons - logos vérifiés)
const brandLogos = {
    "Acura": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Acura_logo.svg/200px-Acura_logo.svg.png",
    "Aston": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Aston_Martin_wordmark.svg/200px-Aston_Martin_wordmark.svg.png",
    "Audi": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/200px-Audi-Logo_2016.svg.png",
    "BMW": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/BMW_logo_%28gray%29.svg/200px-BMW_logo_%28gray%29.svg.png",
    "Bugatti": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Bugatti_wordmark.svg/200px-Bugatti_wordmark.svg.png",
    "Chevrolet": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Chevrolet_simple_logo.svg/200px-Chevrolet_simple_logo.svg.png",
    "Dodge": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Dodge_2022_logo.svg/200px-Dodge_2022_logo.svg.png",
    "Ferrari": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Ferrari_wordmark.svg/200px-Ferrari_wordmark.svg.png",
    "Ford": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Ford_Motor_Company_Logo.svg/200px-Ford_Motor_Company_Logo.svg.png",
    "Hennessey": "https://upload.wikimedia.org/wikipedia/en/thumb/0/0a/Hennessey_Performance_Engineering_logo.png/200px-Hennessey_Performance_Engineering_logo.png",
    "Honda": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Honda.svg/200px-Honda.svg.png",
    "Infiniti": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Infiniti_logo.svg/200px-Infiniti_logo.svg.png",
    "Koenigsegg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Koenigsegg_logo.svg/200px-Koenigsegg_logo.svg.png",
    "Lamborghini": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Lamborghini_logo_2.svg/200px-Lamborghini_logo_2.svg.png",
    "Lexus": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Lexus.svg/200px-Lexus.svg.png",
    "Mazda": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Mazda_logo.svg/200px-Mazda_logo.svg.png",
    "McLaren": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/McLaren_Automotive_logo.svg/200px-McLaren_Automotive_logo.svg.png",
    "Mercedes": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/200px-Mercedes-Logo.svg.png",
    "Mitsubishi": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Mitsubishi_logo.svg/200px-Mitsubishi_logo.svg.png",
    "Nissan": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Nissan_2020_logo.svg/200px-Nissan_2020_logo.svg.png",
    "Pagani": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Pagani_logo.svg/200px-Pagani_logo.svg.png",
    "Porsche": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Porsche_wordmark.svg/200px-Porsche_wordmark.svg.png",
    "Rimac": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Rimac_Automobili_logo.svg/200px-Rimac_Automobili_logo.svg.png",
    "SSC": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/SSC_North_America_logo.svg/200px-SSC_North_America_logo.svg.png",
    "Subaru": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Subaru_logo.svg/200px-Subaru_logo.svg.png",
    "Toyota": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Toyota.svg/200px-Toyota.svg.png",
    "W": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Logo_WMotors_su_Lykan_HyperSport.png/200px-Logo_WMotors_su_Lykan_HyperSport.png"
};

// Cache pour les images des voitures
const carImageCache = new Map();

// Variables globales
let allCars = getAllCars();
let allBrands = getAllBrands();
let selectedCars = new Set();
let activeFilters = new Set();

// Éléments DOM
const searchInput = document.getElementById('search-input');
const brandFilters = document.getElementById('brand-filters');
const carsList = document.getElementById('cars-list');
const selectedCount = document.getElementById('selected-count');
const resultsSection = document.getElementById('results-section');
const resultsList = document.getElementById('results-list');

// Initialisation
function init() {
    renderBrandFilters();
    renderCarsList(allCars);

    searchInput.addEventListener('input', handleSearch);
}

// Afficher les filtres de marques avec logos
function renderBrandFilters() {
    brandFilters.innerHTML = '';

    const allBtn = document.createElement('button');
    allBtn.className = 'brand-filter active';
    allBtn.innerHTML = '<span class="brand-filter-text">Toutes</span>';
    allBtn.addEventListener('click', () => {
        activeFilters.clear();
        updateBrandFilterUI();
        filterCars();
    });
    brandFilters.appendChild(allBtn);

    allBrands.forEach(brand => {
        const btn = document.createElement('button');
        btn.className = 'brand-filter';
        btn.dataset.brand = brand;

        const logoUrl = brandLogos[brand];
        if (logoUrl) {
            btn.innerHTML = `<img src="${logoUrl}" alt="${brand}" class="brand-logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='block'"><span class="brand-filter-text" style="display:none">${brand}</span>`;
        } else {
            btn.innerHTML = `<span class="brand-filter-text">${brand}</span>`;
        }

        btn.title = brand;
        btn.addEventListener('click', () => toggleBrandFilter(brand));
        brandFilters.appendChild(btn);
    });
}

// Basculer un filtre de marque
function toggleBrandFilter(brand) {
    if (activeFilters.has(brand)) {
        activeFilters.delete(brand);
    } else {
        activeFilters.add(brand);
    }
    updateBrandFilterUI();
    filterCars();
}

// Mettre à jour l'UI des filtres
function updateBrandFilterUI() {
    const buttons = brandFilters.querySelectorAll('.brand-filter');
    buttons.forEach(btn => {
        const brand = btn.dataset.brand;
        if (!brand) {
            // Bouton "Toutes"
            btn.classList.toggle('active', activeFilters.size === 0);
        } else {
            btn.classList.toggle('active', activeFilters.has(brand));
        }
    });
}

// Filtrer les voitures
function filterCars() {
    const searchTerm = searchInput.value.toLowerCase();

    let filtered = allCars.filter(car => {
        const matchesSearch = car.fullName.toLowerCase().includes(searchTerm);
        const matchesBrand = activeFilters.size === 0 || activeFilters.has(car.brand);
        return matchesSearch && matchesBrand;
    });

    renderCarsList(filtered);
}

// Gérer la recherche
function handleSearch() {
    filterCars();
}

// Afficher la liste des voitures avec images
function renderCarsList(cars) {
    carsList.innerHTML = '';

    cars.forEach(car => {
        const div = document.createElement('div');
        div.className = 'car-card' + (selectedCars.has(car.fullName) ? ' selected' : '');

        div.innerHTML = `
            <div class="car-image-container">
                <img src="" alt="${car.fullName}" class="car-image" data-car="${car.fullName}">
                <div class="car-image-loading">Chargement...</div>
                <div class="car-select-indicator">✓</div>
                <button class="car-zoom-btn" title="Agrandir">🔍</button>
            </div>
            <div class="car-info">
                <div class="car-brand">${car.brand}</div>
                <div class="car-model">${car.model}</div>
            </div>
        `;

        // Charger l'image de la voiture
        loadCarImage(car.fullName, div.querySelector('.car-image'));

        // Clic sur le bouton zoom = afficher en grand
        const zoomBtn = div.querySelector('.car-zoom-btn');
        zoomBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showCarImageModal(car.fullName);
        });

        // Clic sur la carte = sélection
        div.addEventListener('click', () => toggleCarSelection(car.fullName, div));

        carsList.appendChild(div);
    });
}

// Charger l'image d'une voiture
async function loadCarImage(carName, imgElement) {
    const container = imgElement.parentElement;
    const loadingElement = container.querySelector('.car-image-loading');

    // Vérifier le cache
    if (carImageCache.has(carName)) {
        imgElement.src = carImageCache.get(carName);
        imgElement.classList.add('loaded');
        loadingElement.style.display = 'none';
        return;
    }

    try {
        const searchQuery = encodeURIComponent(carName + ' car');
        const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${searchQuery}&format=json&origin=*`;
        const searchResponse = await fetch(searchUrl);
        const searchData = await searchResponse.json();

        if (searchData.query.search.length > 0) {
            const pageTitle = searchData.query.search[0].title;
            const imageUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(pageTitle)}&prop=pageimages&format=json&pithumbsize=300&origin=*`;
            const imageResponse = await fetch(imageUrl);
            const imageData = await imageResponse.json();

            const pages = imageData.query.pages;
            const pageId = Object.keys(pages)[0];

            if (pages[pageId].thumbnail) {
                const src = pages[pageId].thumbnail.source;
                carImageCache.set(carName, src);
                imgElement.src = src;
                imgElement.onload = () => {
                    imgElement.classList.add('loaded');
                    loadingElement.style.display = 'none';
                };
                return;
            }
        }
        // Image par défaut si pas trouvée
        setPlaceholderCarImage(carName, imgElement, loadingElement);
    } catch (error) {
        setPlaceholderCarImage(carName, imgElement, loadingElement);
    }
}

// Image placeholder pour les voitures
function setPlaceholderCarImage(carName, imgElement, loadingElement) {
    const placeholderUrl = `https://placehold.co/300x200/1a1a2e/e94560?text=${encodeURIComponent(carName)}`;
    carImageCache.set(carName, placeholderUrl);
    imgElement.src = placeholderUrl;
    imgElement.onload = () => {
        imgElement.classList.add('loaded');
        loadingElement.style.display = 'none';
    };
}

// Basculer la sélection d'une voiture
function toggleCarSelection(carName, element) {
    if (selectedCars.has(carName)) {
        selectedCars.delete(carName);
        element.classList.remove('selected');
    } else {
        selectedCars.add(carName);
        element.classList.add('selected');
    }

    updateSelectedCount();
    // Mise à jour dynamique des résultats
    findGames();
}

// Mettre à jour le compteur
function updateSelectedCount() {
    selectedCount.textContent = `(${selectedCars.size} sélectionnée${selectedCars.size > 1 ? 's' : ''})`;
}

// Trouver les jeux
function findGames() {
    // Si aucune voiture sélectionnée, cacher les résultats
    if (selectedCars.size === 0) {
        resultsSection.style.display = 'none';
        return;
    }

    const results = [];

    for (const game in gamesData) {
        const matchingCars = gamesData[game].cars.filter(car => selectedCars.has(car));

        // Seulement si TOUTES les voitures sélectionnées sont dans le jeu
        if (matchingCars.length === selectedCars.size) {
            results.push({
                name: game,
                image: gamesData[game].image,
                matchCount: matchingCars.length,
                matchingCars: matchingCars
            });
        }
    }

    // Trier par nombre de correspondances
    results.sort((a, b) => b.matchCount - a.matchCount);

    renderResults(results);
}

// Afficher les résultats
function renderResults(results) {
    resultsSection.style.display = 'block';
    resultsList.innerHTML = '';

    if (results.length === 0) {
        resultsList.innerHTML = `
            <div class="no-results">
                <p>😕 Aucun jeu trouvé avec ces voitures</p>
                <p>Essaie de sélectionner d'autres modèles !</p>
            </div>
        `;
        return;
    }

    results.forEach(result => {
        const div = document.createElement('div');
        div.className = 'game-card';

        div.innerHTML = `
            <img src="${result.image}" alt="${result.name}" class="game-image" onerror="this.style.display='none'">
            <div class="game-content">
                <div class="game-header">
                    <span class="game-name">${result.name}</span>
                    <span class="game-match">${result.matchCount} voiture${result.matchCount > 1 ? 's' : ''}</span>
                </div>
                <div class="game-cars">
                    ${result.matchingCars.map(car => `<span class="game-car-tag">${car}</span>`).join('')}
                </div>
            </div>
        `;

        resultsList.appendChild(div);
    });

    // Scroll vers les résultats
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// === Modal pour afficher l'image de la voiture ===
const carModal = document.getElementById('car-modal');
const carModalImage = document.getElementById('car-modal-image');
const carModalTitle = document.getElementById('car-modal-title');
const carModalLoading = document.getElementById('car-modal-loading');
const carModalClose = document.querySelector('.car-modal-close');

// Fermer la modal
carModalClose.addEventListener('click', closeModal);
carModal.addEventListener('click', (e) => {
    if (e.target === carModal) closeModal();
});

function closeModal() {
    carModal.classList.remove('active');
    carModalImage.classList.remove('loaded');
    carModalImage.src = '';
}

// Afficher l'image en grand (utilise le cache si disponible)
function showCarImageModal(carName) {
    carModal.classList.add('active');
    carModalTitle.textContent = carName;

    // Utiliser le cache si disponible
    if (carImageCache.has(carName)) {
        carModalLoading.classList.add('hidden');
        carModalImage.src = carImageCache.get(carName);
        carModalImage.classList.add('loaded');
    } else {
        // Sinon charger depuis Wikipedia
        showCarImage(carName);
    }
}

// Afficher l'image d'une voiture (depuis Wikipedia)
async function showCarImage(carName) {
    carModal.classList.add('active');
    carModalTitle.textContent = carName;
    carModalLoading.classList.remove('hidden');
    carModalImage.classList.remove('loaded');

    // Utiliser l'API Wikipedia pour chercher une image
    const searchQuery = encodeURIComponent(carName + ' car');

    try {
        // Chercher sur Wikipedia
        const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${searchQuery}&format=json&origin=*`;
        const searchResponse = await fetch(searchUrl);
        const searchData = await searchResponse.json();

        if (searchData.query.search.length > 0) {
            const pageTitle = searchData.query.search[0].title;

            // Récupérer l'image de la page
            const imageUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(pageTitle)}&prop=pageimages&format=json&pithumbsize=500&origin=*`;
            const imageResponse = await fetch(imageUrl);
            const imageData = await imageResponse.json();

            const pages = imageData.query.pages;
            const pageId = Object.keys(pages)[0];

            if (pages[pageId].thumbnail) {
                carModalImage.src = pages[pageId].thumbnail.source;
                carModalImage.onload = () => {
                    carModalLoading.classList.add('hidden');
                    carModalImage.classList.add('loaded');
                };
            } else {
                // Pas d'image trouvée, utiliser une image par défaut
                showPlaceholderImage(carName);
            }
        } else {
            showPlaceholderImage(carName);
        }
    } catch (error) {
        console.error('Erreur lors de la recherche d\'image:', error);
        showPlaceholderImage(carName);
    }
}

// Afficher une image placeholder si pas d'image trouvée
function showPlaceholderImage(carName) {
    // Utiliser un placeholder avec le nom de la voiture
    carModalImage.src = `https://placehold.co/400x250/1a1a2e/e94560?text=${encodeURIComponent(carName)}`;
    carModalImage.onload = () => {
        carModalLoading.classList.add('hidden');
        carModalImage.classList.add('loaded');
    };
}

// Lancer l'application
init();
