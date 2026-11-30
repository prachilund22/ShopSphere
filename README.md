# ShopSphere

ShopSphere is an e-commerce application for browsing products, managing a cart and wishlist, placing orders, and getting help from an AI support assistant. The frontend is built with React and Vite, the API runs on Node.js, and MongoDB Atlas stores account and shopping data.
ShopSphere includes products across electronics, fashion, beauty, home and kitchen, and travel. Search and filters help customers find products, while account pages make it easy to manage orders. The AI chat assistant can answer questions about products and store policies.

## Features

- Browse products by category; search, filter, and sort the catalogue.
- View product details, select available product options, and read or submit reviews.
- Add products to a cart or a user-specific wishlist.
- Register, sign in, manage a profile, and view order history.
- Complete checkout and view an in-app order status timeline.
- Request a return within three days of purchase. A request does not guarantee approval or specify refund timing.
- Ask the AI assistant about products, store policies, and signed-in order details.
- Subscribe to store updates when EmailJS is configured.

## Technology

- React, JavaScript, React Router, and Vite for the frontend.
- Node.js built-in HTTP server for the API.
- MongoDB Atlas with the MongoDB Node.js driver for persistence.
- Groq API for the AI assistant.
- EmailJS for optional newsletter subscriptions.

## Data and integrations

MongoDB stores data in separate collections for `users`, `sessions`, `reviews`, `wishlists`, and `inventory`. Cart, last order, and order history are stored with the user's account state. Wishlists belong to individual users; inventory is shared across the storefront. Reviews are stored separately, and the API only allows a signed-in user to delete their own review.

The product catalogue is defined in `src/data/products.jsx`. Theme preferences and recently viewed products are stored in the current browser. Account passwords are hashed by the API, and server-side sessions expire after 30 days.

The checkout offers UPI, card, and cash-on-delivery choices, but it does not connect to a payment gateway or process payments. Order tracking uses an in-app status timeline and is not connected to a carrier.

## Requirements

- Node.js 18 or newer
- npm
- A MongoDB Atlas connection string
- A Groq API key to use the AI assistant (optional for running the rest of the app)

## Run locally

1. Install the project dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file from the example. In PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   In Bash, use `cp .env.example .env`.

3. Configure the values in `.env`:

   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/
   MONGODB_DB=shopsphere
   GROQ_API_KEY=your_groq_api_key
   GROQ_MODEL=openai/gpt-oss-20b
   PORT=4000
   ```

   `MONGODB_URI` is required for the API to start. Create a database user in Atlas and allow your development IP address in Atlas Network Access. `MONGODB_DB`, `GROQ_MODEL`, and `PORT` are optional; the values shown are the defaults. The app can run without `GROQ_API_KEY`, but the AI assistant will be unavailable.

   Keep `.env` private. Do not commit the MongoDB connection string or Groq API key, and do not put server secrets in frontend variables.

4. Start the frontend and API together:

   ```bash
   npm run dev
   ```

   Open the local URL printed by Vite. The Vite development server proxies `/api` requests to the Node.js API on port 4000. Keep `PORT=4000` when using the default Vite proxy.

## Optional newsletter subscriptions

To enable EmailJS, add these values to `.env`:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

EmailJS must be configured for newsletter subscriptions to work. Vite-prefixed variables are included in the browser app, so only use EmailJS's public key here; never put private server credentials in a `VITE_` variable.

## Commands

```bash
npm run dev          # Start Vite and the Node.js API
npm run build        # Build the frontend for production
npm run preview      # Preview the production frontend build
npm run chat:server  # Start the API server on its own
```
