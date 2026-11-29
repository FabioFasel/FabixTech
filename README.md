<div align="center">
  <h1>FabixTech</h1>
  <p><b>A modern online shop for 3D-printed products, built with HTML5, CSS3, JavaScript, Cloudflare D1, and Cloudflare Pages.</b></p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
    <img src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare">
    <img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="Cloudflare D1">
    <img src="https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white" alt="Stripe">
  </p>
</div>

---

## About the Project
**FabixTech** is a full-featured e-commerce platform created to sell 3D-printed items made in Switzerland. Instead of relying on heavy shop software, it is built from scratch using clean HTML, CSS, and JavaScript on the frontend, paired with serverless Cloudflare Pages Functions and a fast SQLite database on the backend.

---

## Key Features

### Shop & Customer Experience
* **Smooth Dark & Light Mode:** Switch effortlessly between a clean bright look and a sleek dark theme across all pages.
* **Product Variants & Live Stock:** Customers can choose between different colors and styles. The shop tracks inventory in real time, shows dynamic delivery times, and automatically marks items as sold out.
* **Back-in-Stock Alerts:** If a variant is out of stock, customers can leave their email address and automatically receive a notification email as soon as it is available again.
* **Built-in Cart & Stripe Checkout:** A smooth shopping cart saved locally in the browser, connected to Stripe for safe and reliable payments.
* **Gift Cards & Promo Codes:** Full support for digital gift cards with automatic balance tracking and zero shipping fees as well as fixed or percentage-based discount codes.
* **Customer Accounts & Order Tracking:** Users can create an account, log in, view their past orders, and check their Swiss Post tracking numbers anytime.
* **Verified Customer Reviews:**
  * Displays average star ratings alongside a visual breakdown chart.
  * Awards a **"Bought this product"** badge only when the backend confirms the user actually ordered the product.
  * Structured reviews with a title, comment, and clear **pros & cons**.
* **Custom Homepage Sections:** Highlight special collections like seasonal specials or bestsellers directly on the storefront.
* **Fully Responsive:** Designed to look and work great on desktops, tablets, and smartphones.

### Admin Dashboard
* **Order & Status Management:** View active and archived orders, update order statuses (*Open, Processing, Shipped, Delivered, Cancelled*), and add postal tracking numbers.
* **One-Click A4 Delivery Notes:** Generate clean, print-ready PDF delivery notes including material care instructions and safety notices.
* **Product & Inventory Control:** Create or delete products and variants, drag-and-drop to reorder products or homepage sections, toggle product visibility, and adjust stock levels or delivery times on the fly.
* **Automated Stock Emails:** Restocking a sold-out variant from `0` to `> 0` automatically triggers emails to waiting customers via a Cloudflare Workers.
* **Promo Codes, Gift Cards & Backups:** Create or delete discount codes, clean up empty gift cards, manage the website version badge, and download full JSON backups of the D1 database.

---

## Languages & Tools Used

* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Backend & API:** Cloudflare Pages Functions & Cloudflare Workers
* **Database:** Cloudflare D1
* **Payments:** Stripe Checkout API
* **Icons & UI:** FontAwesome 6