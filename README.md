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

## Material UI Components

This project extensively uses Material UI components for building a complete and professional interface:

**Layout & Structure:**
- `AppBar` and `Toolbar` for the navigation bar with sticky positioning
- `Container` and `Box` for responsive page structure and spacing
- `Grid` and `Grid.Item` for responsive product layout grid
- `Paper` for elevated card-like containers

**Typography & Display:**
- `Typography` for consistent text hierarchy (headings, body text)
- `Chip` for status and tag display

**Forms & Input:**
- `TextField` for user input with error validation
- `Button` and `ButtonGroup` for actions and controls
- `FormControl`, `Select`, and `MenuItem` for dropdowns

**Cards & Content:**
- `Card`, `CardContent`, `CardMedia` for product display
- `List`, `ListItem`, `ListItemText` for cart item listing

**Feedback & Dialogs:**
- `Dialog`, `DialogTitle`, `DialogContent`, `DialogActions` for confirmation dialogs
- `Snackbar` for toast notifications
- `Alert` for success/error messages

**Data Display:**
- `Rating` for product rating visualization
- `CircularProgress` for loading states
- `Skeleton` for content loading placeholders

**Navigation:**
- `Badge` for cart item count on navbar
- `Link` integration with React Router

All components use MUI's theming system via `ThemeProvider` for consistent styling throughout the application.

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

<img width="642" height="742" alt="image" src="https://github.com/user-attachments/assets/093273d4-2e62-4305-aea8-be9d560189f0" />
<img width="1887" height="725" alt="image" src="https://github.com/user-attachments/assets/ca74b219-b989-4fd3-bf70-d8fb71f61edf" />
<img width="1917" height="871" alt="image" src="https://github.com/user-attachments/assets/fed7abf7-1c08-4322-b5cb-8512e0c312fa" />
<img width="1361" height="477" alt="image" src="https://github.com/user-attachments/assets/d0944c29-9921-441b-bce8-dd40c4d7bce6" />
<img width="1372" height="656" alt="image" src="https://github.com/user-attachments/assets/7dd4b982-59c2-423e-9c61-06af44d20e24" />




