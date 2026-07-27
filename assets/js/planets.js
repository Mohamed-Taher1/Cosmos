const planetsUrl = "https://solar-system-opendata-proxy.vercel.app/api/planets";

const planetsGrid = document.getElementById("planets-grid");
const planetDetailImage = document.getElementById("planet-detail-image");
const planetDetailName = document.getElementById("planet-detail-name");
const planetDetailDescription = document.getElementById(
  "planet-detail-description",
);
const planetDistance = document.getElementById("planet-distance");
const planetRadius = document.getElementById("planet-radius");
const planetMass = document.getElementById("planet-mass");
const planetDensity = document.getElementById("planet-density");
const planetOrbitalPeriod = document.getElementById("planet-orbital-period");
const planetRotation = document.getElementById("planet-rotation");
const planetMoons = document.getElementById("planet-moons");
const planetGravity = document.getElementById("planet-gravity");
const planetDiscovery = document.getElementById("planet-discoverer");
const discoveryDate = document.getElementById("planet-discovery-date");
const bodyType = document.getElementById("planet-body-type");
const planetVolume = document.getElementById("planet-volume");
const planetFacts = document.getElementById("planet-facts");
const planetPerihelion = document.getElementById("planet-perihelion");
const planetAphelion = document.getElementById("planet-aphelion");
const planetEccentricity = document.getElementById("planet-eccentricity");
const planetInclination = document.getElementById("planet-inclination");
const planetAxialTilt = document.getElementById("planet-axial-tilt");
const planetTemp = document.getElementById("planet-temp");
const planetEscape = document.getElementById("planet-escape");
const tableBody = document.getElementById("planet-comparison-tbody");

const planetColors = {
  Mercury: "#9ca3af",
  Venus: "#f59e0b",
  Earth: "#3b82f6",
  Mars: "#ef4444",
  Jupiter: "#d97706",
  Saturn: "#eab308",
  Uranus: "#06b6d4",
  Neptune: "#2563eb",
};

const typeColors = {
  Terrestrial: {
    bg: "#f9731680",
    color: "#fed7aa",
  },

  "Gas Giant": {
    bg: "#a855f780",
    color: "#e9d5ff",
  },

  "Ice Giant": {
    bg: "#3b82f680",
    color: "#dbeafe",
  },
};
let earth;
let mass;
let planets = [];

export async function getPlanetsData() {
  const response = await fetch(planetsUrl);
  const data = await response.json();

  console.log("planets");
  console.log(data);
  return data.bodies;
}

function getDistanceAU(planet) {
  return (planet.semimajorAxis / 149597870.7).toFixed(2);
}

function displayPlanetsGrid(planet) {
  let cards = "";
  const color = planetColors[planet.englishName];
  cards = `
            <div
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="${planet.id}"
              style="--planet-color: ${color}"
              onmouseover="this.style.borderColor='${color}80'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${planet.image}"
                  alt="${planet.englishName}"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${planet.englishName}</h4>
              <p class="text-xs text-slate-400 text-center">${getDistanceAU(planet)} AU</p>
            </div>
        `;

  planetsGrid.innerHTML += cards;
}

function addPlanetsEvents() {
  const cards = document.querySelectorAll(".planet-card");

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];

    card.addEventListener("click", function () {
      const id = card.dataset.planetId;

      const planet = planets.find(function (planet) {
        return planet.id == id;
      });

      displayPlanetDetails(planet);
    });
  }
}

function formatOrbitPeriod(planet) {
  let orbitPeriod = planet.sideralOrbit;
  if (orbitPeriod >= 365) {
    const years = (orbitPeriod / 365).toFixed(1);
    return `${years} Years`;
  }
  return `${Math.trunc(orbitPeriod)} Days`;
}

function displayPlanetDetails(planet) {
  mass = `${planet.mass.massValue} x 10^${planet.mass.massExponent} kg`;
  const moons = planet.moons ? planet.moons.length : 0;

  planetDetailImage.src = planet.image;
  planetDetailName.innerText = planet.englishName;
  planetDetailDescription.innerText = planet.description;
  planetDistance.innerText =
    (planet.semimajorAxis / 1000000).toFixed(1) + "M km";
  planetRadius.innerText = planet.meanRadius + " km";
  planetMass.innerText = mass;
  planetDensity.innerText = planet.density + " g/cm³";
  planetOrbitalPeriod.innerText = formatOrbitPeriod(planet);
  planetRotation.innerText = planet.sideralRotation + " hours";
  planetMoons.innerText = moons;
  planetGravity.innerText = planet.gravity + " m/s²";

  displayDiscoveryInfo(planet);
  displayQuickFacts(planet);
  displayOrbitalCharacteristics(planet);
}

function displayDiscoveryInfo(planet) {
  const planetVol = `${planet.vol.volValue} x 10^${planet.vol.volExponent} kg`;
  planetDiscovery.innerText = planet.discoveredBy || "Known since antiquity";
  discoveryDate.innerText = planet.discoveryDate || "Ancient times";
  bodyType.innerText = planet.type;
  planetVolume.innerText = planetVol;
}

function displayQuickFacts(planet) {
  const facts = `
                    <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Mass: ${mass}</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Surface gravity: ${planet.gravity} m/s² </span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Density: ${planet.density} g/cm³ </span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Axial tilt: ${planet.axialTilt}°</span
                    >
                  </li>
  `;

  planetFacts.innerHTML = facts;
}

function displayOrbitalCharacteristics(planet) {
  const perihelion = (planet.perihelion / 1_000_000).toFixed(1) + "M km";
  const aphelion = (planet.aphelion / 1_000_000).toFixed(1) + "M km";
  const escape = (planet.escape / 1000).toFixed(2) + " km/s";
  planetPerihelion.innerText = perihelion;
  planetAphelion.innerText = aphelion;
  planetEccentricity.innerText = planet.eccentricity;
  planetInclination.innerText =
    planet.inclination !== 0 ? planet.inclination + "°" : "N/A";
  planetAxialTilt.innerText = planet.axialTilt + "°";
  planetTemp.innerText = planet.avgTemp !== 0 ? planet.avgTemp + "°C" : "N/A";
  planetEscape.innerText = escape;
}

function displayPlanetComparison(planet) {
  const moons = planet.moons ? planet.moons.length : 0;
  const color = planetColors[planet.englishName];
  const diameter = Math.trunc(planet.meanRadius * 2).toLocaleString();
  const earthMass = earth.mass.massValue * 10 ** earth.mass.massExponent;

  const planetMass = (
    (planet.mass.massValue * 10 ** planet.mass.massExponent) /
    earthMass
  ).toFixed(3);

  const planetRow = `
    <tr class="hover:bg-slate-800/30 transition-colors">
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
                      >
                        <div class="flex items-center space-x-2 md:space-x-3">
                          <div
                            class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                            style="background-color: ${color}"
                          ></div>
                          <span
                            class="font-semibold text-sm md:text-base whitespace-nowrap"
                            >${planet.englishName}</span
                          >
                        </div>
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${getDistanceAU(planet)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${diameter}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${planetMass}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${formatOrbitPeriod(planet)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${moons}
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span
                        style="background:${typeColors[planet.type].bg}; color:${typeColors[planet.type].color}"
                          class="px-2 py-1 rounded text-xs"
                          >${planet.type}</span
                        >
                      </td>
                    </tr>
  `;

  tableBody.innerHTML += planetRow;
}

export async function renderPlanetsList() {
  planets = await getPlanetsData();
  earth = planets.find(function (planet) {
    return planet.englishName === "Earth";
  });
  for (let i = 0; i < planets.length; i++) {
    const planet = planets[i];
    displayPlanetsGrid(planet);
    displayPlanetComparison(planet);
  }
  addPlanetsEvents();
  displayPlanetDetails(planets[0]);
}
