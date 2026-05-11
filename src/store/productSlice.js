import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:3000/products";

export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async () => {
    const response = await axios.get(API_URL);
    return response.data;
  }
);


export const addProduct = createAsyncThunk(
  "products/add",
  async (newProduct) => {
    const response = await axios.post(API_URL, newProduct);
    return response.data;
  }
);


export const updateProduct = createAsyncThunk(
  "products/update",
  async (updatedProduct) => {
    const response = await axios.put(
      `${API_URL}/${updatedProduct.id}`,
      updatedProduct
    );
    return response.data;
  }
);

const productSlice = createSlice({
  name: "products",

  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

  
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

   
  },
});

export default productSlice.reducer;