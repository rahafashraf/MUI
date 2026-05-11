import { Link as RouterLink } from 'react-router-dom'
import { useContext } from 'react'
import LanguagesContext from '../context/LanguagesContext'
import { useSelector } from 'react-redux'
import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  FormControl,
  MenuItem,
  Select,
  Toolbar,
  Typography,
} from '@mui/material'

function Navbar() {
  const { items } = useSelector((state) => state.cartSlice)
  const { lang, setLang } = useContext(LanguagesContext)

  return (
    <AppBar position="sticky" color="default" elevation={1} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1.5, py: 1 }}>
          <Typography
            variant="h6"
            component={RouterLink}
            to="/products"
            sx={{
              color: 'primary.main',
              fontWeight: 800,
              textDecoration: 'none',
              mr: lang === 'ar' ? 0 : 2,
              ml: lang === 'ar' ? 2 : 0,
            }}
          >
            Shop
          </Typography>

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Button component={RouterLink} to="/products" color="inherit">
              {lang === 'en' ? 'Products' : 'المنتجات'}
            </Button>
            <Button component={RouterLink} to="/ContactUs" color="inherit">
              {lang === 'en' ? 'Contact Us' : 'اتصل بنا'}
            </Button>
            <Button component={RouterLink} to="/register" color="inherit">
              {lang === 'en' ? 'Register' : 'تسجيل'}
            </Button>
            <Button component={RouterLink} to="/cart" color="inherit">
              <Badge badgeContent={items.length} color="error">
                <Box component="span" aria-label="Cart">
                  🛒
                </Box>
              </Badge>
            </Button>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <Select value={lang} onChange={(e) => setLang(e.target.value)} displayEmpty>
              <MenuItem value="en">English (EN)</MenuItem>
              <MenuItem value="ar">العربية (AR)</MenuItem>
            </Select>
          </FormControl>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

export default Navbar
