import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../../redux/reducer/CartSilce'
import {
  Box,
  Button,
  ButtonGroup,
  Container,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from '@mui/material'

function Cart() {
  const { items } = useSelector((state) => state.cartSlice)
  const dispatch = useDispatch()

  const totalPrice = items.reduce((action, item) => {
    return action + item.price * item.quantity
  }, 0)

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      {items.length === 0 ? (
        <Paper elevation={2} sx={{ p: 5, textAlign: 'center' }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 800 }}>
            Empty Cart
          </Typography>
        </Paper>
      ) : (
        <Paper elevation={2} sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 800, mb: 2 }}>
            Items in Cart: {items.length}
          </Typography>

          <List disablePadding>
            {items.map((item, index) => (
              <Box key={`${item.id}-${index}`}>
                <ListItem
                  disableGutters
                  secondaryAction={
                    <Button color="error" variant="outlined" onClick={() => dispatch(removeFromCart(index))}>
                      Remove
                    </Button>
                  }
                  sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, pr: { xs: 10, sm: 12 } }}
                >
                  <ListItemText
                    primary={item.title}
                    secondary={`${item.price}$ x ${item.quantity} = ${(item.price * item.quantity).toFixed(2)}$`}
                    primaryTypographyProps={{ fontWeight: 700 }}
                  />

                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mx: 2 }}>
                    <ButtonGroup size="small" variant="outlined">
                      <Button onClick={() => dispatch(decreaseQuantity(index))}>-</Button>
                      <Button disabled>{item.quantity}</Button>
                      <Button onClick={() => dispatch(increaseQuantity(index))}>+</Button>
                    </ButtonGroup>
                  </Stack>
                </ListItem>
                {index < items.length - 1 && <Divider />}
              </Box>
            ))}
          </List>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 800 }}>
              Total Price: {totalPrice.toFixed(2)}$
            </Typography>
          </Box>
        </Paper>
      )}
    </Container>
  )
}

export default Cart
