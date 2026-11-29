# ShopSphere

ShopSphere is an online shopping website where customers can browse products, manage a cart and wishlist, place orders, and get help from an AI chat assistant.

ShopSphere includes products across electronics, fashion, beauty, home and kitchen, and travel.
Search and filters help customers find products, while account pages make it easy to manage orders.
The AI chat assistant can answer questions about products and store policies.

## Features

- Browse products by category and search, filter, and sort the catalog.
- View product details, choose available sizes, and read or write reviews.
- Add products to a cart or wishlist.
- Create an account, sign in, and view a profile and order history.
- Complete checkout and view order status updates.
- Request a return within three days of placing an order.
- Ask the AI chat assistant about products, store policies, and signed-in order details.
- Save app data, such as accounts, carts, and orders, in the browser.
- Subscribe to store updates when EmailJS is configured.

## Built with

- React
- Vite
- React Router
- Node.js
- Groq API for the chat assistant
- EmailJS for optional subscription emails

## Requirements

- Node.js 18 or newer
- npm

## Run locally

1. Clone or download this repository and open its folder in a terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a local environment file from the example:

   ```bash
   cp .env.example .env
   ```

4. Open `.env` and add your Groq API key:

   ```env
   GROQ_API_KEY=your_groq_api_key
   GROQ_MODEL=openai/gpt-oss-20b
   PORT=4000
   ```

   `GROQ_API_KEY` is needed for the AI chat assistant. `GROQ_MODEL` and `PORT` are optional; the values above are the defaults.

5. Start the website and chat server:

   ```bash
   npm run dev
   ```

   Open the local URL printed by Vite in your terminal.

## Optional email subscriptions

The newsletter form uses EmailJS. To enable it, add these values to `.env`:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

Email subscriptions will not work until valid EmailJS settings are provided.

## Other commands

```bash
npm run build       # Build the website for production
npm run preview     # Preview the production build
npm run chat:server # Start only the chat server
```

