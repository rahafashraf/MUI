import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Box, Card, CardContent, CardMedia, Chip, Container, Skeleton, Typography } from '@mui/material'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState({})

  useEffect(() => {
    axios.get(`https://dummyjson.com/products/${id}`).then((res) => {
      setProduct(res.data)
    })
  }, [id])

  const isLoading = !product.id

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Card sx={{ display: { xs: 'block', md: 'grid' }, gridTemplateColumns: '1fr 1.1fr' }}>
        {isLoading ? (
          <Skeleton variant="rectangular" height={360} />
        ) : (
          <CardMedia
            component="img"
            image={product.thumbnail}
            alt={product.title}
            sx={{ height: { xs: 260, md: '100%' }, objectFit: 'cover', bgcolor: 'grey.100' }}
          />
        )}

        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          {isLoading ? (
            <Box>
              <Skeleton variant="text" height={48} />
              <Skeleton variant="text" />
              <Skeleton variant="text" />
              <Skeleton variant="rounded" height={40} sx={{ mt: 3, width: 110 }} />
            </Box>
          ) : (
            <>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 800, mb: 2 }}>
                {product.title}
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 3 }}>
                {product.description}
              </Typography>
              <Chip label={`${product.price}$`} color="primary" sx={{ fontWeight: 800, fontSize: 18, px: 1 }} />
            </>
          )}
        </CardContent>
      </Card>
    </Container>
  )
}

export default ProductDetails
