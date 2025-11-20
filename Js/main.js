// ~ Variables

const APIKey = "d581d5c31a9f4bbd8d711523252011";
const Base = "https://api.weatherapi.com/v1/forecast.json";
let CurrentLocation = "Cairo";

// ~ HTML ELements
let temp = document.querySelector(".temperature");
let text = document.querySelector(".text");
let date = document.querySelector(".date");
let WeatherDaysContainer = document.querySelector(".WeatherDays");
let loc = document.querySelector(".location");
let searchbtn = document.querySelector(".button");
let searchInput = document.querySelector(".input");
// ~ Functions
async function GetData(Location) {
  let response = await fetch(`${Base}?key=${APIKey}&q=${Location}&days=3`);
  let data = await response.json();
  console.log(data);

  temp.innerHTML = `${data.forecast.forecastday[0].day.maxtemp_c}<sup>°C</sup>`;
  loc.textContent = `${data.location.name}`;
  text.textContent = `${data.forecast.forecastday[0].day.condition.text}`;
  date.textContent = formatDate(data.location.localtime);
  WeatherDaysContainer.innerHTML = DisplayDays(data);
}
GetData(CurrentLocation);
// function GetCurrentLocationData(position) {
//   CurrentLocation = `${position.coords.latitude},${position.coords.longitude}`;
//   GetData(CurrentLocation);
// }
// navigator.geolocation.getCurrentPosition(GetCurrentLocationData);

function formatDate(dateString) {
  const date = new Date(dateString);

  const day = date.getDate();
  const year = date.getFullYear();

  const monthNames = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
  ];

  const month = monthNames[date.getMonth()];

  return `${day} ${month} ${year}`;
}

function DisplayDays(data) {
  let daysHTML = "";

  data.forecast.forecastday.forEach((dayObj) => {
    daysHTML += `
      <div class="col-12 col-md-4 mt-3">

        <div class="card text-body bg-dark" style=" border-radius: 35px;">
            <div class="card-body py-2  text-white text-center">

                <div class="d-flex flex-column text-center mt-5 mb-4">
                <p class="date ms-2 text-secondary">${formatDate(
                  dayObj.date
                )}</p>
                    <h6 class="display-4 mb-0 font-weight-bold"> 
                      ${dayObj.day.maxtemp_c}<sup>°C</sup> 
                    </h6>
                    <span class="small" style="color: #868B94">
                      ${dayObj.day.condition.text}
                    </span>
                </div>

                <div class="d-flex align-items-center text-start">
                    <div class="flex-grow-1" style="font-size: 1rem;">
                        <div><i class="fas fa-wind fa-fw" style="color: #868B94;"></i> 
                            <span class="ms-1">${
                              dayObj.day.maxwind_kph
                            } km/h</span>
                        </div>
                        <div><i class="fas fa-tint fa-fw" style="color: #868B94;"></i> 
                            <span class="ms-1">${
                              dayObj.day.daily_chance_of_rain
                            }%</span>
                        </div>
                        <div><i class="fas fa-sun fa-fw" style="color: #868B94;"></i> 
                            <span class="ms-1">${dayObj.day.uv}</span>
                        </div>
                    </div>
                    <div>
                        <img src="https://${dayObj.day.condition.icon}" width="100px" />
                    </div>
                </div>

            </div>
        </div>

      </div>
    `;
  });

  return daysHTML;
}

searchbtn.addEventListener("click", () => {
  let value = searchInput.value.trim();
  if (value !== "") {
    GetData(value);
  }
});
