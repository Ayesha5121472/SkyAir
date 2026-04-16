# ✈️ skyair: Enterprise-Grade Airport Management System

**skyair** is a high-fidelity, role-based web ecosystem built with **React.js** and **Tailwind CSS v4**. Designed for modern aviation needs, it provides a centralized platform for passengers, staff, and administrators to interact seamlessly within a "Neon-Tech" glassmorphic interface.

---

## 🏗 System Architecture

The application follows a **Modular Component Architecture**, ensuring high reusability and clean separation of concerns.

### 🔐 Multi-Tier Access Control (RBAC)
The system identifies user roles upon login and dynamically adapts the entire UI:
* **Passenger**: Personalized flight search, booking history, and support center access.
* **Employee (Staff)**: Dedicated terminal for passenger verification and ground operation logs.
* **Administrator**: Full-stack control over the flight database, user management, and system auditing.

### 🔄 State & Sync Logic
* **Cross-Tab Synchronization**: Uses a custom `storage` event listener to ensure that if a user changes the theme (Dark/Light) or updates a booking in one tab, all other tabs update instantly.
* **Persistent Auth**: Implements a secure `localStorage` rotation strategy that preserves the core user database while handling session-specific `currentUser` tokens.

---

## 🚀 Core Features & Modules

### 1. The Operational Dashboard (Employee Terminal)
Designed for high-speed ground operations:
* **Verification Engine**: Staff can process check-ins with one click. 
* **Audit Trail**: Automatically logs the `Staff Name` and `Timestamp` for every flight verification, ensuring accountability.

### 2. High-Fidelity Contact System
A modern feedback module optimized for user retention:
* **Asynchronous UX**: A custom modal system triggers a "Success" dialogue upon form submission without page reloads.
* **Interactive Design**: Uses animated Lucide icons and glassmorphic cards to maintain the futuristic aesthetic.

### 3. Dynamic Theme Engine
* **Neon-Tech UI**: A custom-built theme utilizing Navy Blue (`slate-900`) and Teal (`sky-500`) with high-contrast elements.
* **Persistence**: Theme state is tied to `document.documentElement`, ensuring zero flicker on page loads.

---

## 🛠 Technical Stack

| Category | Technology |
| :--- | :--- |
| **Frontend** | React 18 (Functional Components, Hooks) |
| **Styling** | Tailwind CSS v4 (Alpha/JIT) |
| **Icons** | Lucide-React (`react-icons/lu`) |
| **Routing** | React Router DOM v6 |
| **State** | Browser Storage API + Storage Listeners |

---

## 📂 Advanced Project Structure

```text
src/
├── components/
│   ├── Layout.js       # Global wrapper, Role-based Sidebar, & Header
│   └── SuccessModal.js # Reusable feedback dialogue
├── pages/
│   ├── Admin/          # Flight CRUD and User Management
│   ├── Employee/       # Verification Terminal & Log tracking
│   ├── Passenger/      # Discovery and Booking systems
│   └── Contact.js      # Feedback system with Success state
├── styles/
│   └── index.css       # Tailwind v4 configuration
└── App.js              # Routing and Protected Layout logic
```

---

## 🛠 Installation & Development

### 1. Setup
```bash
git clone https://github.com/your-username/skyair.git
cd skyair
npm install
```

### 2. Configuration
Ensure your environment supports PostCSS 8+ for **Tailwind CSS v4** compatibility:
```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: { extend: { borderRadius: { '3xl': '3rem' } } },
};
```

### 3. Run
```bash
npm start
```

---

## 🔧 Maintenance Notes (Legacy Migration)
* **Refactor Alert**: The logout logic was recently migrated from `localStorage.clear()` to specific item removal (`removeItem("currentUser")`) to protect the persistent `users` database.
* **Iconography**: Migrated to `react-icons/lu` for a more consistent, thin-line aesthetic aligned with modern UI trends.

---

### 👩‍💻 Lead Developer
Ayesha Jamil
Frontend Software Engineer | Specialist in High-Fidelity React Portals

---