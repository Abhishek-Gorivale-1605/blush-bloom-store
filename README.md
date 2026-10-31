# Blush & Bloom — React E-commerce SPA (Lab 6)

A beginner-friendly React Router shopping application using a blush-pink and burgundy palette. Pages and reusable components are separated into individual files to match the organization in the lab reference.

## Run the project
1. Extract the ZIP and open this folder in VS Code.
2. Open Terminal and run `npm install`.
3. Run `npm run dev` and open the local URL shown in the terminal.
4. To check the production build, run `npm run build`.

## File structure
```text
src/
  components/
    Header.jsx          Shared navigation and cart count
    Footer.jsx          Shared footer
    ProductCard.jsx     Reusable product card
  pages/
    Home.jsx            Home page and featured products
    Product.jsx         Product listing and filters
    ProductDetails.jsx  Dynamic product details page
    Cart.jsx            Cart quantity and removal controls
    Checkout.jsx        Shipping form, validation and COD
    OrderConfirmation.jsx Order summary after checkout
    NotFound.jsx        Custom 404 page
  App.jsx               React Router route definitions
  CartContext.jsx       Shared cart state and localStorage persistence
  products.js           Sample product data
  utils.js              Shared price formatting function
  styles.css            Styling and responsive layout
  main.jsx              React entry point
```

## Lab 6 features
- React Router client-side navigation and a custom 404 page
- Home page, product listing with category/price/search filters, and dynamic product details
- Shared cart state using `useState` and `useContext`
- Cart quantities, removal, item count, subtotal and delivery calculation
- Cart persistence using `localStorage`
- Checkout form validation and Cash on Delivery option
- Order confirmation with product and shipping details
- Responsive CSS layouts

## Viva notes
- **Components:** reusable interface pieces such as `Header`, `Footer`, and `ProductCard`.
- **React Router:** maps URLs to page components without a full page reload.
- **Dynamic route:** `/products/:productId` reads the product ID with `useParams()`.
- **useState:** stores values that change, such as filters and checkout fields.
- **useContext:** shares cart data across different pages.
- **useEffect:** saves cart changes in localStorage.
- **Form validation:** checks required fields, email format, 10-digit phone and 6-digit PIN.

## Note
This is a front-end demonstration. It simulates order placement and COD; it does not connect to a server or process real payments. Product images load from the internet, so an internet connection is needed for those photos.
