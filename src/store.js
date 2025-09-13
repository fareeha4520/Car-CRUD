import { configureStore } from "@reduxjs/toolkit";
import carReducer from "./components/carSlice";
const store = configureStore({
    reducer:{
    
      cars: carReducer,

    }
});

export default store;