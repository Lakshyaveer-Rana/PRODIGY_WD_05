document.addEventListener("DOMContentLoaded", () => {
    
    // --------------------------------------------------
    // 🔴 API KEY CONFIGURATION
    // --------------------------------------------------
    const apiKey = "f3668871a8cdc6ac7418e5f7945d9fe8"; 
    // --------------------------------------------------

    // --- DOM Elements ---
    const searchButton = document.getElementById('search-btn');
    const cityInput = document.getElementById('city-input');
    const weatherBox = document.getElementById('weather-box');
    const notFound = document.getElementById('error-message');
    
    // Main Info Elements
    const cityDate = document.getElementById('date');
    const image = document.getElementById('weather-img');
    const temperature = document.getElementById('temperature');
    const description = document.getElementById('description');
    
    // Detail Grid Elements
    const humidity = document.getElementById('humidity');
    const wind = document.getElementById('wind-speed');
    const feelsLike = document.getElementById('feels-like');
    const visibility = document.getElementById('visibility');
    const pressure = document.getElementById('pressure');
    const sunset = document.getElementById('sunset');

    // Clock Element
    const clockElement = document.getElementById('live-clock');

    // --- 1. Live Clock Function ---
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
        if (clockElement) {
            clockElement.innerText = timeString;
        }
    }
    // Start clock immediately
    setInterval(updateClock, 1000);
    updateClock();


    // --- 2. Event Listeners ---
    cityInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') checkWeather(cityInput.value);
    });

    searchButton.addEventListener('click', () => {
        checkWeather(cityInput.value);
    });


    // --- 3. Main Weather Function ---
    async function checkWeather(city) {
        if (city === "") return;

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

        try {
            const response = await fetch(url);
            const json = await response.json();

            // Handle City Not Found
            if (json.cod === '404') {
                weatherBox.style.display = 'none';
                notFound.style.display = 'block';
                // Add shake animation class if desired
                return;
            }

            // Show Weather, Hide Error
            notFound.style.display = 'none';
            weatherBox.style.display = 'block';

            // --- A. Update Weather Icon ---
            switch (json.weather[0].main) {
                case 'Clear': image.src = 'https://openweathermap.org/img/wn/01d@4x.png'; break;
                case 'Clouds': image.src = 'https://openweathermap.org/img/wn/03d@4x.png'; break;
                case 'Rain': image.src = 'https://openweathermap.org/img/wn/10d@4x.png'; break;
                case 'Snow': image.src = 'https://openweathermap.org/img/wn/13d@4x.png'; break;
                case 'Thunderstorm': image.src = 'https://openweathermap.org/img/wn/11d@4x.png'; break;
                case 'Drizzle': image.src = 'https://openweathermap.org/img/wn/09d@4x.png'; break;
                case 'Mist': 
                case 'Haze':
                case 'Fog': image.src = 'https://openweathermap.org/img/wn/50d@4x.png'; break;
                default: image.src = 'https://openweathermap.org/img/wn/01d@4x.png';
            }

            // --- B. Update Main Info ---
            temperature.innerHTML = `${Math.round(json.main.temp)}<span>°C</span>`;
            description.innerHTML = json.weather[0].description;

            // --- C. Update Detailed Metrics ---
            humidity.innerHTML = `${json.main.humidity}%`;
            wind.innerHTML = `${Math.round(json.wind.speed)} Km/h`;
            feelsLike.innerHTML = `${Math.round(json.main.feels_like)}°C`;
            pressure.innerHTML = `${json.main.pressure} hPa`;

            // Calculation: Convert Visibility from meters to km (e.g., 10000m -> 10.0 Km)
            const visKm = (json.visibility / 1000).toFixed(1);
            visibility.innerHTML = `${visKm} Km`;

            // Calculation: Convert Sunset Unix timestamp to readable time
            const sunsetTime = new Date(json.sys.sunset * 1000);
            sunset.innerHTML = sunsetTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            // --- D. Update Date Display ---
            const today = new Date();
            const options = { weekday: 'long', day: 'numeric', month: 'long' };
            cityDate.innerText = today.toLocaleDateString('en-US', options);

        } catch (error) {
            console.error("Error fetching data:", error);
            alert("Something went wrong. Please check your connection.");
        }
    }
});