# React + Vite Project

A React application built with Vite that uses Material UI as the main UI framework. The app includes registration, product listing, product details, cart functionality, and a contact page.

## Features

- Main UI built with Material UI components and theming.
- User registration page.
- Product list page.
- Product details page.
- Shopping cart using Redux Toolkit.
- Language switching (Arabic/English) using Context API.
- Form validation using Formik and Yup.
- Data fetching with Axios.
- Navigation with React Router Dom.

## Material UI Usage
- Global theme setup using `ThemeProvider` and `CssBaseline` in `src/main.jsx`.
- Layout components such as `Box`, `Container`, and `Paper` for page structure and spacing.
- Typography with `Typography` for consistent headings and text.
- Form inputs and buttons using `TextField` and `Button`.
- Product cards using `Card`, `CardContent`, and `CardMedia`.
- Small status elements with `Chip`.
- Responsive design handled through MUI sx props and component layout.

## Project Structure

- `src/App.jsx` - Main route setup and layout.
- `src/main.jsx` - Application entry point.
- `src/pages/` - Main application pages.
  - `ProductsList/ProductList.jsx`
  - `ProductDetails/ProductDetails.jsx`
  - `Cart/Cart.jsx`
  - `ContactUs/ContactUs.jsx`
  - `Register/Register.jsx`
- `src/Components/` - Shared components like Navbar and protected route.
- `src/context/` - Language and authentication contexts.
- `src/provider/` - Context providers.
- `src/redux/` - Redux store and cart slice.

## Requirements

- Node.js
- npm or yarn

## Getting Started

1. Open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open your browser and go to the suggested address, for example:

```text
http://localhost:5173
```

## Useful Scripts

- `npm run dev` - Start the development server.
- `npm run build` - Build the production bundle.
- `npm run preview` - Preview the production build locally.
- `npm run lint` - Run ESLint on the project.

## Technologies

- React 19
- Vite
- React Router Dom
- Redux Toolkit
- Material UI
- Tailwind CSS
- Axios
- Formik
- Yup
- ESLint

## Notes

You can extend the project by adding API authentication, improving the UI, or adding new pages and features.
