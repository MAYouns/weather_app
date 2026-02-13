# Weather App 🌦️

A modern, responsive weather application built with React, Redux Toolkit, and Tailwind CSS. This app provides real-time weather updates and supports both English and Arabic languages with full RTL support.

## ✨ Features

- **Real-time Weather Data**: Fetches current weather information including temperature, weather condition, and daily high/lows.
- **Localization (i18n)**:
  - Full support for **English** and **Arabic**.
  - Automatic RTL (Right-to-Left) layout adjustment for Arabic.
- **Responsive Design**: Beautifully styled UI that adapts to different screen sizes using Tailwind CSS.
- **State Management**: robust state management using **Redux Toolkit** for predictable state updates.
- **Geolocation Scoped**: Currently configured to display weather for Cairo (can be extended).

## 🛠️ Technologies Used

- **[React 19](https://react.dev/)**: The library for web and native user interfaces.
- **[Vite](https://vitejs.dev/)**: Next Generation Frontend Tooling.
- **[Redux Toolkit](https://redux-toolkit.js.org/)**: The official, opinionated, batteries-included toolset for efficient Redux development.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapidly building modern websites.
- **[i18next](https://www.i18next.com/)** & **[react-i18next](https://react.i18next.com/)**: Internationalization-framework for React.
- **[Open-Meteo API](https://open-meteo.com/)**: Free Weather API for non-commercial use.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

Make sure you have **Node.js** and **npm** installed on your system.

### Installation

1.  **Clone the repository**

    ```bash
    git clone <repository-url>
    cd weather-app
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Run the development server**

    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## 📂 Project Structure

```
weather-app/
├── public/              # Static assets
├── src/
│   ├── assets/          # Project assets (images, icons)
│   ├── components/      # React components (e.g., Weather.jsx)
│   ├── redux/           # Redux setup
│   │   ├── slices/      # Redux slices (weatherSlice.js)
│   │   └── store.js     # Redux store configuration
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Entry point
│   ├── i18n.js          # i18n configuration
│   └── index.css        # Global styles (Tailwind imports)
├── index.html           # HTML template
├── package.json         # Project dependencies and scripts
└── vite.config.js       # Vite configuration
```

## 🌍 Language Support

The application supports switching between English and Arabic dynamically.

- Click the **"Arabic"** button to switch to Arabic (RTL layout).
- Click the **"English"** button to switch back to English (LTR layout).

---

Built with ❤️ using React & Tailwind CSS.
