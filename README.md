# String Games - Frontend

This project is a React-based frontend for the Telegram String Games application.

## 📅 GitHub Push Planner (5-Day Schedule with Branching)

This plan uses a **Feature Branch Workflow**. For each day, you will create a new branch, push your changes, merge them into the main branch, and then delete the temporary branch.

### 🛠 Day 1: Foundation & Configuration

**Goal:** Initialize the project, set up ignore rules, dependencies, and core configurations.

1.  **Create Branch:**
    ```bash
    git checkout -b feature/day1-foundation
    ```
2.  **Stage & Commit:**
    ```bash
    # Authentication & Configs
    git add .gitignore package.json package-lock.json README.md
    git add src/Configs/ src/reportWebVitals.js src/setupTests.js
    git commit -m "chore: setup project foundation and configurations"
    ```
3.  **Push Branch:**
    ```bash
    git push -u origin feature/day1-foundation
    ```
4.  **Merge & Cleanup:**
    ```bash
    git checkout main
    git merge feature/day1-foundation
    git push origin main
    git branch -d feature/day1-foundation
    git push origin --delete feature/day1-foundation
    ```

---

### 🎨 Day 2: Basic Architecture & Assets

**Goal:** Establish the application entry points, global state, and static assets.

1.  **Create Branch:**
    ```bash
    git checkout -b feature/day2-architecture
    ```
2.  **Stage & Commit:**

    ```bash
    # Public Assets & Entry Points
    git add public/
    git add src/index.js src/App.js src/App.test.js

    # Context & Global Assets
    git add src/Components/Context/ src/assets/ src/logo.svg
    git commit -m "feat: setup basic architecture, context and assets"
    ```

3.  **Push Branch:**
    ```bash
    git push -u origin feature/day2-architecture
    ```
4.  **Merge & Cleanup:**
    ```bash
    git checkout main
    git merge feature/day2-architecture
    git push origin main
    git branch -d feature/day2-architecture
    git push origin --delete feature/day2-architecture
    ```

---

### 🔐 Day 3: Authentication Module

**Goal:** Implement the user authentication flow.

1.  **Create Branch:**
    ```bash
    git checkout -b feature/day3-auth
    ```
2.  **Stage & Commit:**
    ```bash
    # Auth Components
    git add src/Components/Auth/
    git commit -m "feat: implement authentication module"
    ```
3.  **Push Branch:**
    ```bash
    git push -u origin feature/day3-auth
    ```
4.  **Merge & Cleanup:**
    ```bash
    git checkout main
    git merge feature/day3-auth
    git push origin main
    git branch -d feature/day3-auth
    git push origin --delete feature/day3-auth
    ```

---

### 📊 Day 4: Dashboard & Common UI

**Goal:** Build the main dashboard layout and shared UI components.

1.  **Create Branch:**
    ```bash
    git checkout -b feature/day4-dashboard
    ```
2.  **Stage & Commit:**
    ```bash
    # Dashboard & UI
    git add src/Components/Dashboard/
    git add src/Components/PageNotFound.js src/Components/logoFavicon.js
    git commit -m "feat: add dashboard layout and shared UI"
    ```
3.  **Push Branch:**
    ```bash
    git push -u origin feature/day4-dashboard
    ```
4.  **Merge & Cleanup:**
    ```bash
    git checkout main
    git merge feature/day4-dashboard
    git push origin main
    git branch -d feature/day4-dashboard
    git push origin --delete feature/day4-dashboard
    ```

---

### 🎮 Day 5: User Features & Game Logic (Complete)

**Goal:** Upload the core user interaction modules and finalize the codebase.

1.  **Create Branch:**
    ```bash
    git checkout -b feature/day5-game-logic
    ```
2.  **Stage & Commit:**
    ```bash
    # User Module & Final Files
    git add src/Components/User/
    git add .
    git commit -m "feat: add user features and game logic"
    ```
3.  **Push Branch:**
    ```bash
    git push -u origin feature/day5-game-logic
    ```
4.  **Merge & Cleanup:**
    ```bash
    git checkout main
    git merge feature/day5-game-logic
    git push origin main
    git branch -d feature/day5-game-logic
    git push origin --delete feature/day5-game-logic
    ```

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
