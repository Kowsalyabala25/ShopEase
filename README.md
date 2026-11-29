# WeatherNow – Live Meteorological Dashboard & 5-Day Forecast

> **InternCircle Web Development Internship Project**  
> **Developer:** Kowsalya B  
> **Role:** Computer Science Engineering Student | Aspiring Software Developer  

---

## 📌 Project Overview

**WeatherNow** is an interactive, responsive, and modern Live Weather Dashboard engineered using **HTML5, CSS3, Vanilla JavaScript, Fetch API, and Async/Await**. The application connects to the open-access **Open-Meteo Geocoding API** and **Open-Meteo Weather Forecast API** to deliver genuine real-time meteorological observations and 5-day weather forecasts without requiring an API key or credit card.

The dashboard features an oceanic **vibrant blue, navy, and white** color palette, custom SVG weather vector icons, a 5-card detailed metrics grid, temperature unit toggles (&deg;C / &deg;F), and LocalStorage-backed recent search history.

---

## 🌟 Key Features

### 1. Real-Time City Search & Geocoding
- Searches any global city or town using the **Open-Meteo Geocoding API**.
- Accurately resolves geographical coordinates (latitude & longitude), administrative region/state, and country.
- Supports both **Search button click** and keyboard **`[Enter]` key** execution.

### 2. Comprehensive Meteorological Metrics
- **Current Temperature:** Large high-contrast display with instant conversion between Celsius and Fahrenheit.
- **Weather Condition:** Interpreted dynamically from standard **WMO Weather Interpretation Codes** (*Clear, Partly Cloudy, Overcast, Fog, Drizzle, Rain, Snow, Thunderstorm*).
- **Feels-Like Temperature:** Apparent temperature calculated from wind chill and relative humidity.
- **Relative Humidity:** Percentage humidity levels.
- **Wind Speed:** Surface wind velocity measured in $\text{km/h}$.
- **Atmospheric Pressure:** Real-time barometric pressure in $\text{hPa}$.
- **Condition Comfort Index:** Dynamic evaluation (*Comfortable*, *Breezy*, *High Humidity*).

### 3. Dynamic Vector Weather Icons
- Crisp vector SVG illustrations embedded directly in the DOM, preventing broken external image links and ensuring zero CDN latency.
- Features smooth floating keyframe animations.

### 4. Dynamically Generated 5-Day Forecast
- Automatically extracts the next 5 upcoming days from the Open-Meteo Synoptic Forecast Model.
- Displays weekday name, formatted date, dynamic weather condition icon, and expected **Minimum / Maximum temperatures**.
- Hover lift animation with subtle elevation shadows.

### 5. Temperature Unit Conversion (&deg;C / &deg;F)
- Instant toggle between **Celsius** and **Fahrenheit**.
- Re-calculates and re-renders the hero temperature, feels-like temperature, and 5-day forecast min/max temperatures instantly from client memory without unnecessary API refetching.

### 6. Recent Searches History (LocalStorage)
- Remembers recently searched cities using browser `LocalStorage`.
- Renders clickable quick-search pill buttons for one-click weather checks.

### 7. Geolocation Support
- Integrated with the HTML5 **Navigator Geolocation API** (*"My Location"* button) to retrieve real-time weather based on GPS coordinates.

### 8. Input Validation & Error Handling
- Validates empty submissions and displays visual alerts.
- Catches network timeouts, non-existent cities, and geocoding failures with helpful user recovery messages.
- Animated loading spinner indicator while awaiting asynchronous API responses.

---

## 🌐 External APIs Used

| API Service | Endpoint | Key Required? | Purpose |
| :--- | :--- | :--- | :--- |
| **Open-Meteo Geocoding API** | `https://geocoding-api.open-meteo.com/v1/search` | **No** (Free & Open) | City name resolution to coordinates |
| **Open-Meteo Forecast API** | `https://api.open-meteo.com/v1/forecast` | **No** (Free & Open) | Real-time weather readings & 5-day daily forecast |

---

## 🎨 Design System & Color Palette

| Token | Hex Value | Role / Usage |
| :--- | :--- | :--- |
| **Oceanic Navy** | `#0a1b3d` / `#0f2b5c` | Hero card background, dark text, footer |
| **Vibrant Blue** | `#2563eb` / `#3b82f6` | Primary action buttons, icons, highlights |
| **Sky & Cyan** | `#38bdf8` / `#22d3ee` | Temperature unit accents, subtle glow backdrops |
| **Crisp White** | `#ffffff` | Forecast cards, input bar, text on dark cards |
| **Soft Blue Slate** | `#eff6ff` / `#f8fafc` | Page background, recent search pills |
| **Emerald Green** | `#10b981` | Live pulsating status dot |

---

## 🛠️ Technology Stack

- **HTML5:** Semantic landmarks (`<header>`, `<main>`, `<section>`, `<form>`, `<footer>`).
- **CSS3:** Modern CSS Grid for responsive 5-column forecast cards, Flexbox for flexible search toolbars, custom keyframe animations, CSS variables, and media queries.
- **Vanilla JavaScript (ES6+):** Fetch API, `async` / `await` asynchronous handling, DOM manipulation, WMO code interpretation, and Web Storage API (`localStorage`).

---

## 📂 Project Structure

```text
├── index.html        # Semantic HTML5 markup, dashboard layout, and weather templates
├── style.css         # Custom CSS styling, variables, animations, and responsive rules
├── script.js         # Core Fetch API logic, WMO weather interpreter & LocalStorage
├── README.md         # Comprehensive project documentation & InternCircle submission guide
└── .gitignore        # Git exclusion rules ensuring clean repository commits
```

---

## 🚀 How to Run the Application Locally

### Method 1: Local HTTP Server (Python)
1. Open PowerShell or Terminal in the project directory:
   ```powershell
   cd c:\Users\Asus\OneDrive\Desktop\Waynex
   ```
2. Start the local server:
   ```powershell
   python -m http.server 3000
   ```
3. Open your browser and navigate to:
   ```text
   http://localhost:3000/
   ```

### Method 2: Direct File Open
Double-click `index.html` or run in PowerShell:
```powershell
Start-Process "index.html"
```

---

## 🧪 Testing & Verification Checklist

- [x] **City Search:** Tested with major cities (*Chennai, London, Tokyo, New York, Paris*). Data loads in real-time.
- [x] **Enter Key Support:** Hitting `[Enter]` in the search bar triggers the query seamlessly.
- [x] **Empty Input Validation:** Attempting to search an empty field displays an error alert.
- [x] **Invalid City Error:** Searching non-existent names (*e.g., `xyzabc123`*) displays *"City could not be found. Please check spelling."*
- [x] **Weather Metrics:** Live metrics for Feels Like, Humidity, Wind Speed, and Surface Pressure display correctly.
- [x] **5-Day Forecast:** 5 distinct cards rendered with weekday, date, weather icon, condition, and min/max temperatures.
- [x] **Unit Conversion:** Toggling between &deg;C and &deg;F converts all current and forecast temperatures immediately without reloading.
- [x] **Recent Searches:** Searches persist in `localStorage` and clicking any pill re-runs the search instantly.
- [x] **Mobile Responsiveness:** Tested across desktop ($1060\text{px}$), tablet ($768\text{px}$), and mobile viewports ($375\text{px}-480\text{px}$).

---

## 📄 License & Attribution

Developed by **Kowsalya B** as part of the **InternCircle Web Development Internship**.
Released under the MIT License. Data provided by [Open-Meteo](https://open-meteo.com/).
