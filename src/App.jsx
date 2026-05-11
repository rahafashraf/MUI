import ProductList from './pages/ProductsList/ProductList'
import ProductDetails from './pages/ProductDetails/ProductDetails'
import Cart from './pages/Cart/Cart'
import Navbar from './Components/NavLink'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useContext } from 'react'
import LanguagesContext from './context/LanguagesContext'
import Register from './pages/Register/Register'
import ContactUs from './pages/ContactUs/ContactUs'
import { Box, Container, Typography } from '@mui/material'

function App() {
  const { lang } = useContext(LanguagesContext)
  const location = useLocation()

  return (
    <Box dir={lang === 'ar' ? 'rtl' : 'ltr'} sx={{ minHeight: '100vh' }}>
      {location.pathname !== '/' && <Navbar />}
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/register" element={<Register />} />
        <Route path="/ContactUs" element={<ContactUs />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="*"
          element={
            <Container sx={{ py: 8 }}>
              <Typography variant="h3" component="h1" align="center">
                Not Found
              </Typography>
            </Container>
          }
        />
      </Routes>
    </Box>
  )
}

export default App
