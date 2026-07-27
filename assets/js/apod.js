const apodImage = document.getElementById("apod-image");
const apodDate = document.getElementById("apod-date");
const apodDateInput = document.getElementById("apod-date-input");
const apodDateDetail = document.getElementById("apod-date-detail");
const apodDateInfo = document.getElementById("apod-date-info");
const apodTitle = document.getElementById("apod-title");
const apodExplanation = document.getElementById("apod-explanation");
const apodCopyright = document.getElementById("apod-copyright");
const nasaUrl = `https://api.nasa.gov/planetary/apod`;
const apiKey = `XQ8oopHznTwXgfcdrc9jhS9suYVX7xLXppzkwtjJ`;
const apodLoading = document.getElementById("apod-loading");
const apodError = document.getElementById("apod-error");
const loadDataBtn = document.getElementById("load-date-btn");
const inputSelectedDate = document.getElementById("input-selected-date");
const fullResolution = document.getElementById("full-resolution");
const todayDateBtn = document.getElementById("today-apod-btn");
let fullResolutionUrl = "";
const options = {
  year: "numeric",
  month: "short",
  day: "numeric",
};

async function getNasaData() {
  try {
    showLoading();
    let selectedDate = apodDateInput.value;
    let response = await fetch(
      `${nasaUrl}?api_key=${apiKey}&date=${selectedDate}`,
    );
    if (!response.ok) {
      selectedDate = getPreviousDay(selectedDate);
      apodDateInput.value = selectedDate;

      updateInputDate();
      response = await fetch(
        `${nasaUrl}?api_key=${apiKey}&date=${selectedDate}`,
      );
    }

    const data = await response.json();
    displayApod(data);
  } catch (error) {
    console.error(error);
    showError();
  } finally {
    hideLoading();
  }
}

function displayApod(data) {
  const date = new Date(data.date);
  const formattedDate = date.toLocaleDateString("en-US", options);

  apodImage.src = data.url;
  fullResolutionUrl = data.url;
  apodTitle.innerText = data.title;
  apodDate.innerText = `Astronomy Picture of the Day - ${formattedDate}`;
  apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${formattedDate}`;
  apodExplanation.innerText = data.explanation;
  apodDateInfo.innerText = formattedDate;
  apodImage.classList.remove("hidden");

  data.copyright
    ? (apodCopyright.innerText = `© Copyright: ${data.copyright.replaceAll("\n", " ")}`)
    : (apodCopyright.innerText = "© Nasa");
}

function showLoading() {
  apodError.classList.add("hidden");
  apodLoading.classList.remove("hidden");
  apodImage.classList.add("hidden");
}

function hideLoading() {
  apodLoading.classList.add("hidden");
}

function showError() {
  apodTitle.innerText = "failed to get data";
  apodError.classList.remove("hidden");
}

function todayFormattedDate() {
  const today = new Date();
  return today.toISOString().split("T")[0];
}

function updateInputDate() {
  const date = new Date(apodDateInput.value);

  inputSelectedDate.innerText = date.toLocaleDateString("en-US", options);
}

fullResolution.addEventListener("click", function () {
  window.open(fullResolutionUrl, "_blank");
});

const today = todayFormattedDate();

function initDateInput() {
  apodDateInput.value = today;
  apodDateInput.max = today;

  updateInputDate();
}

todayDateBtn.addEventListener("click", function () {
  apodDateInput.value = today;
  updateInputDate();
});

function getPreviousDay(dateString) {
  const date = new Date(dateString);

  date.setDate(date.getDate() - 1);

  return date.toISOString().split("T")[0];
}

loadDataBtn.addEventListener("click", getNasaData);
apodDateInput.addEventListener("change", updateInputDate);

export function initApod() {
  initDateInput();
  getNasaData();
}
