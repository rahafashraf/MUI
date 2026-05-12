import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../../redux/reducer/CartSilce'
import { useState } from 'react'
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
} from '@mui/material'

function Cart() {
  const { items } = useSelector((state) => state.cartSlice)
  const dispatch = useDispatch()
  const [deleteIndex, setDeleteIndex] = useState(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [openSnackbar, setOpenSnackbar] = useState(false)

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
                    <Button color="error" variant="outlined" onClick={() => {
                      setDeleteIndex(index)
                      setOpenDialog(true)
                    }}>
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

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Remove Item</DialogTitle>
        <DialogContent>
          Are you sure you want to remove this item from the cart?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              dispatch(removeFromCart(deleteIndex))
              setOpenDialog(false)
              setOpenSnackbar(true)
            }}
          >
            Remove
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={openSnackbar} autoHideDuration={3000} onClose={() => setOpenSnackbar(false)}>
        <Alert severity="success">Item removed from cart</Alert>
      </Snackbar>
    </Container>
  )
}

export default Cart
