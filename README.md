# BurgerForge 🍔

BurgerForge is a premium artisanal burger shop website built with React, Tailwind CSS, and Google Gemini AI.

## ✨ Features

*   **Artisanal Menu**: Showcase of high-quality burgers, sides, and drinks.
*   **AI Chef**: Integrated with Google Gemini AI to provide personalized meal recommendations based on user cravings.
*   **Interactive Cart**: Fully functional shopping cart with quantity management.
*   **Responsive Design**: Beautifully crafted UI that works on mobile and desktop.
*   **Modern Tech Stack**: Built using React 19, Tailwind CSS, and Lucide Icons.

## 🚀 Getting Started

### Prerequisites

*   Node.js installed on your machine.
*   A Google Gemini API Key (for the AI Chef feature).

### Installation

1.  Clone the repository.
2.  Install dependencies (if using a bundler, though this project uses ESM import maps for simplicity).

### Running the Project

Since this project uses ES Modules directly in the browser:

1.  Simply serve the root directory using a static file server.
    *   VS Code: Use "Live Server" extension.
    *   Python: `python3 -m http.server`
    *   Node: `npx serve`

2.  Open `http://localhost:3000` (or your server's port) in your browser.

## 🤖 AI Configuration

The AI Chef feature requires a Google Cloud API Key with access to the Gemini API.
Ensure your environment is configured to supply the `API_KEY` securely.

## 🛠️ Technologies

*   **React 19**: UI Library
*   **Tailwind CSS**: Styling
*   **Google Gemini SDK**: AI Integration (@google/genai)
*   **Lucide React**: Icons

---

© 2024 BurgerForge. All rights reserved.
