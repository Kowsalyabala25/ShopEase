# PricePro – SaaS Pricing Plans Web Application

> **InternCircle Web Development Internship Project**  
> **Developer:** Kowsalya B  
> **Role:** Computer Science Engineering Student | Aspiring Software Developer  

---

## 📌 Project Overview

**PricePro** is a modern, responsive, and interactive SaaS Pricing Cards web application engineered from scratch using **HTML5, CSS3, and Vanilla JavaScript**. It delivers an enterprise-grade pricing experience designed around a professional **modern navy, crisp white, and electric purple** theme with smooth transitions, interactive billing switches, real-time savings calculations, and an interactive plan selection modal.

---

## 🌟 Key Features

### 1. Modern Header & Navigation
- **Branded Logo:** High-contrast `PricePro` logo mark with layered vector geometry.
- **Navigation Links:** Quick-scroll links to *Pricing Plans*, *Feature Comparison*, *FAQ*, and *Testimonials*.
- **Call-to-Action:** Direct *Get Started* and *Sign In* buttons.
- **Mobile Navigation:** Responsive drawer with accessible toggle button.

### 2. Engaging Hero & Dynamic Billing Toggle
- **Heading:** *"Simple Pricing, Powerful Features"* with modern gradient typography.
- **Monthly/Yearly Switch:** Smooth, animated toggle switch allowing users to toggle between monthly rates and annual billing.
- **Yearly Savings Indicator:** Highlights **"Save 20%"** badge with pulsating animation.

### 3. Three Comprehensive Pricing Plans
1. **Starter Plan (Free – ₹0):**
   - Ideal for solo developers, students, and freelancers exploring basic cloud automation.
   - Includes 3 active projects, 5 GB storage, community support, and standard API access.
2. **Professional Plan (₹499/mo Monthly | ₹399/mo Yearly):**
   - Highlighted with a floating **"⭐ Most Popular"** ribbon badge.
   - Includes unlimited projects, 50 GB NVMe storage, advanced analytics, custom domains, automated daily backups, and 4-hour SLA support.
   - Displays annual savings: **Save ₹1,200/year**.
3. **Enterprise Plan (₹999/mo Monthly | ₹799/mo Yearly):**
   - Highlighted with a premium **"💎 Best Value"** ribbon badge.
   - Includes 500 GB ultra-fast NVMe storage, custom telemetry, 24/7 dedicated support (<15 min SLA), SSO/SAML 2.0 auth, and 99.99% uptime guarantee.
   - Displays annual savings: **Save ₹2,400/year**.

### 4. Interactive Plan Selection Modal & Toast System
- Clicking any plan button opens a glassmorphic **Plan Confirmation Dialog**.
- Displays the selected plan, billing cycle, exact payable amount, and yearly discount.
- Interactive **Proceed to Checkout** triggers a floating toast confirmation.

### 5. In-Depth Feature Comparison Matrix
- Side-by-side comparison table categorized by:
  - *Core Usage & Storage*
  - *Developer Tools & Analytics*
  - *Security & Support*
- Clear checkmark (`✓`) and crossmark (`✕`) indicators across tiers.

### 6. Customer Testimonials & Interactive FAQ
- Highlighting user trust with reviews from CTOs, Engineering Leads, and Consultants.
- Native HTML5 `<details>` and `<summary>` FAQ accordion with animated chevrons.

---

## 🎨 Design System & Color Palette

| Token | Hex Value | Role / Usage |
| :--- | :--- | :--- |
| **Electric Purple** | `#9333ea` / `#7e22ce` | Primary buttons, Popular ribbon, hover glows, gradients |
| **Soft Lavender** | `#f3e8ff` / `#faf5ff` | Card highlights, badge backgrounds, table highlight |
| **Deep Navy** | `#0c1222` / `#060913` | Dark headings, Best Value ribbon, footer, modal backdrop |
| **Crisp White** | `#ffffff` | Main cards background, inputs, buttons |
| **Slate Neutrals** | `#f8fafc` / `#e2e8f0` | Page background, borders, dividers |
| **Emerald Green** | `#10b981` | "Save 20%" discount badge, feature checkmarks |

---

## 🛠️ Technology Stack

- **HTML5:** Semantic architecture (`<header>`, `<nav>`, `<main>`, `<section>`, `<table>`, `<aside>`, `<footer>`, `<dialog>` / modal).
- **CSS3:** Modern CSS Grid for responsive 3-column pricing layouts, Flexbox for flexible toolbars, custom keyframe animations, CSS variables, and media queries.
- **Vanilla JavaScript (ES6+):** Pure DOM manipulation, event listeners (`change`, `click`, `keydown`), dynamic pricing calculation, and toast notification dispatching without heavy frameworks.

---

## 📂 Project Structure

```text
├── index.html        # Semantic HTML5 markup, pricing cards, comparison table, and modal
├── style.css         # Custom CSS styling, variables, animations, and responsive rules
├── script.js         # Core pricing calculation logic, billing toggle & modal interactions
├── README.md         # Comprehensive project documentation & InternCircle submission guide
└── .gitignore        # Git exclusion rules ensuring only web app files are tracked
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

### Method 2: Direct Browser Launch
Double-click `index.html` or open it with any web browser (Chrome, Edge, Firefox, Safari):
```powershell
Start-Process "index.html"
```

---

## 🧪 Testing & Verification Checklist

- [x] **Monthly/Yearly Switching:** Clicking toggle dynamically switches prices between ₹499 $\leftrightarrow$ ₹399 and ₹999 $\leftrightarrow$ ₹799 with smooth scaling animations.
- [x] **Yearly Savings Calculation:** Verified calculation of ₹1,200/yr (Pro) and ₹2,400/yr (Enterprise) savings.
- [x] **Ribbon Badges:** "⭐ Most Popular" displayed on Professional plan; "💎 Best Value" displayed on Enterprise plan.
- [x] **Card Hover Effects:** Tested 3D lift (`transform: translateY(-8px)`) and glow shadow transitions.
- [x] **Plan Selection Modal:** Clicking any plan button opens the modal populated with real-time plan details and pricing.
- [x] **Checkout Confirmation:** Clicking "Proceed to Checkout" dispatches a floating toast notification and closes the dialog.
- [x] **Feature Comparison Table:** Displays comprehensive matrix with responsive horizontal scrolling on small screens.
- [x] **Mobile Responsiveness:** Tested on desktop ($1200\text{px}$), tablet ($768\text{px}$), and mobile ($375\text{px}-480\text{px}$).

---

## 📄 License & Attribution

Developed by **Kowsalya B** as part of the **InternCircle Web Development Internship**.
Released under the MIT License.
