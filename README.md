# String Games - Frontend

This project is a React-based frontend for the Telegram String Games application.

## 📅 GitHub Push Planner (5-Day Schedule)

To ensure a structured and manageable upload to GitHub, follow this 5-day plan. Each day focuses on a specific aspect of the application, from foundation to core features.

### � Day 1: Foundation & Configuration

**Goal:** Initialize the repository, set up ignore rules, dependencies, and core configurations.

- **Initialize Git:**
  - `git init`
  - `git add .gitignore package.json package-lock.json README.md`
  - `git commit -m "chore: initial project setup with dependencies and ignore rules"`

- **App Configuration & Utils:**
  - `git add src/Configs/`
  - `git add src/reportWebVitals.js src/setupTests.js`
  - `git commit -m "config: add app configurations, untility functions, and testing setup"`

- **Push Day 1:**
  - `git branch -M main`
  - `git remote add origin <YOUR_REPO_URL>`
  - `git push -u origin main`

---

### 🎨Dg Day 2: Basic Architecture & Assets

**Goal:** Establish the application entry points, global state, and static assets.

- **Public & Entry Points:**
  - `git add public/`
  - `git add src/index.js src/App.js src/App.test.js`
  - `git commit -m "feat: add application entry points and public assets"`

- **Global Context & Assets:**
  - `git add src/Components/Context/`
  - `git add src/assets/`
  - `git add src/logo.svg`
  - `git commit -m "feat: implement global context provider and static assets"`

- **Push Day 2:**
  - `git push origin main`

---

### 🔐 Day 3: Authentication Module

**Goal:** Implement the user authentication flow (Login, Signup, etc.).

- **Auth Components:**
  - `git add src/Components/Auth/`
  - `git commit -m "feat: implement authentication module (login, register)"`

- **Push Day 3:**
  - `git push origin main`

---

### 📊 Day 4: Dashboard & Common UI

**Goal:** Build the main dashboard layout and shared UI components.

- **Dashboard & Page Structure:**
  - `git add src/Components/Dashboard/`
  - `git add src/Components/PageNotFound.js`
  - `git add src/Components/logoFavicon.js`
  - `git commit -m "feat: add dashboard layout and common UI components"`

- **Push Day 4:**
  - `git push origin main`

---

### 🎮 Day 5: User Features & Game Logic (Complete)

**Goal:** Upload the core user interaction modules and finalize the codebase.

- **User Module (Core Logic):**
  - `git add src/Components/User/`
  - `git commit -m "feat: add user features, game logic and interactions"`

- **Final Polish:**
  - `git add .` (Catches any remaining files)
  - `git commit -m "chore: final polish and remaining files"`

- **Push Day 5:**
  - `git push origin main`

---

## 🛠 Project Setup

1.  **Install dependencies:**
    ```bash
    npm install --force
    ```
2.  **Start the application:**
    ```bash
    npm start
    ```
3.  **Build for production:**
    ```bash
    npm run build
    ```
