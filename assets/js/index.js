import { getLaunchesData } from "./launches.js";
import { getPlanetsData, renderPlanetsList } from "./planets.js";
import { initApod } from "./apod.js";

const tabs = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");

for (let i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    for (let j = 0; j < sections.length; j++) {
      tabs[j].classList.remove("bg-blue-500/10", "text-blue-400");
      tabs[j].classList.add("text-slate-300", "hover:bg-slate-800");
      sections[j].classList.add("hidden");
    }

    tabs[i].classList.add("bg-blue-500/10", "text-blue-400");
    tabs[i].classList.remove("text-slate-300", "hover:bg-slate-800");
    sections[i].classList.remove("hidden");
  });
}

function init() {
  initApod();
  getLaunchesData();
  renderPlanetsList();
}

init();
