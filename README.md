# ShopEase – Modern Mini E-Commerce Web Application

> **InternCircle Web Development Internship Project**  
> **Developer:** Kowsalya B  
> **Role:** Computer Science Engineering Student | Aspiring Software Developer  

---

## 📌 Project Overview

**ShopEase** is a complete, modern, and responsive Mini E-Commerce web application built from scratch using **HTML5, CSS3, and Vanilla JavaScript**. Designed around an executive **modern deep navy, crisp white, and electric purple** aesthetic, it features a dynamic product catalog, multi-category filters, real-time keyword search, sorting mechanisms, a slide-over cart drawer with quantity math controls, LocalStorage persistence, and an interactive checkout modal with order confirmation receipts.

---

## 🌟 Key Features

### 1. Professional Storefront & Hero Section
- **Branded Navigation:** High-contrast logo, smooth section links, and real-time cart badge.
- **Engaging Hero Section:** Highlighted value proposition (*"Effortless Shopping, Premium Quality"*), CTA links, and a trust-signals banner (*Free Fast Delivery, Secure Transactions, 30-Day Easy Returns*).

### 2. Dynamic Product Catalog from JavaScript Data
- Products are rendered dynamically from a structured JavaScript object array with complete metadata:
  - Product Name & Category
  - Price & Strikethrough Original Price
  - Customer Star Ratings & Review Counts
  - Marketing Badges (*Best Seller*, *Trending*, *Sale 40%*, *New Arrival*)
  - Descriptive Summary
  - Lightweight embedded vector SVG product artwork ensuring zero broken external image links.

### 3. Category Filtering, Live Search & Sorting
- **Category Tabs:** Filter instantly by *All Products*, *Audio*, *Wearables*, *Accessories*, and *Computing* with live item count badges.
- **Real-Time Search:** Substring keyword filtering across product names, categories, and descriptions.
- **Dynamic Sorting:** Sort catalog by *Featured*, *Price: Low to High*, *Price: High to Low*, and *Customer Rating*.
- **Empty State:** Friendly guidance message and reset button when search queries return zero results.

### 4. Interactive Slide-Over Shopping Cart Drawer
- **Accessible Drawer:** Slides smoothly from the right side without navigating away from the page.
- **Quantity Controls:** Increase (`+`) or decrease (`-`) item counts on the fly. Decreasing to 0 removes the item automatically.
- **Individual Item Removal:** Remove items directly via the trash icon button.
- **Clear Cart:** One-click option to empty the entire bag.
- **Empty Bag State:** Friendly illustration and call-to-action button when the cart is empty.

### 5. Automated Cart Mathematics
- Automatically calculates line item totals ($\text{Price} \times \text{Quantity}$).
- Calculates overall **Subtotal** and **Total Payable** in real time.
- Synchronizes total item counts across header badges, hero badges, and the drawer header.

### 6. LocalStorage Data Persistence
- Saves cart state using `localStorage.setItem()` and `JSON.stringify()`.
- Automatically restores shopping bag items upon refreshing or closing the browser using `JSON.parse()`.

### 7. Checkout Preview Modal & Order Confirmation
- **Step 1 (Order Review & Shipping Form):**
  - Displays a summary of purchased items, quantities, and the exact payable total.
  - Collects customer Name, Email, Shipping Address, and Payment Method (*UPI, Card, Cash on Delivery*).
  - Validates required fields before placing order.
- **Step 2 (Order Placed Success Screen):**
  - Displays an animated success checkmark.
  - Generates a unique tracking reference (*e.g., `#ORD-98231`*), estimated delivery date, and paid amount.
  - Automatically clears the cart upon successful order placement.

### 8. Toast Feedback System
- Instant floating notifications (*"Added to bag"*, *"Removed from bag"*, *"Order confirmed"*).

---

## 🎨 Design System & Color Palette

| Token | Hex Value | Role / Usage |
| :--- | :--- | :--- |
| **Electric Purple** | `#9333ea` / `#7e22ce` | Primary action buttons, badges, active tab highlights |
| **Deep Navy** | `#0d1527` / `#070c18` | Dark text headings, drawer background, footer |
| **Crisp White** | `#ffffff` | Product cards, modal background, inputs |
| **Slate Neutrals** | `#f8fafc` / `#e2e8f0` | Page background, borders, thumbnail containers |
| **Emerald Green** | `#10b981` | Success checkmarks, Free Shipping indicators |
| **Amber Gold** | `#fbbf24` | Customer star rating display |

---

## 🛠️ Technology Stack

- **HTML5:** Semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<dialog>` / modal, `<footer>`).
- **CSS3:** Modern CSS Grid for responsive 4-column product layouts, Flexbox for flexible toolbars, custom keyframe animations, CSS variables, and media queries.
- **Vanilla JavaScript (ES6+):** Object-oriented state management, Event delegation, DOM API manipulation, mathematical calculations, and Web Storage API (`localStorage`).

---

## 📂 Project Structure

```text
├── index.html        # Semantic HTML5 markup, catalog grid, cart drawer, and checkout modal
├── style.css         # Custom CSS styling, variables, animations, and responsive rules
├── script.js         # Core catalog logic, cart state, math calculations & LocalStorage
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
Double-click `index.html` or open in PowerShell:
```powershell
Start-Process "index.html"
```

---

## 🧪 Testing & Verification Checklist

- [x] **Product Display:** 8 distinct products rendered dynamically from JavaScript data.
- [x] **Add to Cart:** Clicking "Add" adds the product, updates badge counters, and displays a toast alert.
- [x] **Quantity Adjustments:** Clicking `+` and `-` adjusts quantities and line item totals accurately.
- [x] **Item Removal:** Clicking the trash icon removes the item and updates totals.
- [x] **Subtotal Math:** Accurately calculates ($\sum \text{Price} \times \text{Qty}$) and displays total payable.
- [x] **LocalStorage Persistence:** Refresh the browser (`F5`). All cart items, counts, and totals remain intact.
- [x] **Category Filtering:** Filter tabs (*Audio, Wearables, Accessories, Computing*) display correct item subsets.
- [x] **Live Search:** Search bar filters items in real time. Empty results state displays when no items match.
- [x] **Sorting:** Verified sorting by Price (Low $\leftrightarrow$ High) and Customer Ratings.
- [x] **Checkout Modal:** Review modal displays itemized breakdown and validates shipping fields.
- [x] **Order Confirmation:** Submitting order displays confirmation screen with unique Order ID receipt.
- [x] **Responsive Layout:** Tested on desktop ($1200\text{px}$), tablet ($768\text{px}$), and mobile ($375\text{px}-480\text{px}$).

---

## 📄 License & Attribution

Developed by **Kowsalya B** as part of the **InternCircle Web Development Internship**.
Released under the MIT License.
