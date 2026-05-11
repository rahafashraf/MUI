import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./reducer/CartSilce";


const store = configureStore({
    reducer: {
      cartSlice: cartReducer,
    },
});

export default store;