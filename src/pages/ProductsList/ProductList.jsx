import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import LanguagesContext from '../../context/LanguagesContext'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../redux/reducer/CartSilce'
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Typography,
  CircularProgress,
  Rating,
} from '@mui/material'

function ProductList() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { lang } = useContext(LanguagesContext)

  useEffect(() => {
    setLoading(true)
    axios.get('https://dummyjson.com/products').then((res) => {
      setProducts(res.data.products)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 800, mb: 3 }}>
        {lang === 'en' ? 'Products' : 'المنتجات'}
      </Typography>

      <Grid
        container
        spacing={3}
      >
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <CardMedia
                component="img"
                image={product.thumbnail}
                alt={product.title}
                sx={{ height: 180, objectFit: 'cover', bgcolor: 'grey.100' }}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="h2" sx={{ fontWeight: 700 }} noWrap>
                  {product.title}
                </Typography>
                <Rating value={Math.min(5, Math.round(product.rating))} readOnly size="small" sx={{ mt: 1 }} />
                <Typography variant="h6" color="primary" sx={{ mt: 1, fontWeight: 800 }}>
                  {lang === 'en' ? `$${product.price}` : `${product.price} ج.م`}
                </Typography>
              </CardContent>
              <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
                <Button variant="outlined" fullWidth onClick={() => navigate(`/product/${product.id}`)}>
                  {lang === 'en' ? 'View Details' : 'عرض التفاصيل'}
                </Button>

                <Button variant="contained" fullWidth onClick={() => dispatch(addToCart(product))}>
                  {lang === 'en' ? 'Add to Cart' : 'أضف للسلة'}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default ProductList
