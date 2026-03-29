import { LoginDate } from './../../interfaces/LoginDate';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';

export const login = createAsyncThunk("Auth/login" , async(values:LoginDate)=>{
   return await axios.post(`https://linked-posts.routemisr.com/users/signin`,values);
})

export const AuthSlice = createSlice({
  name: 'Auth',
  initialState:{
    token: localStorage.getItem("token") ?? "",  
    isLoading:false,
    isError:false,
    error:'',
    isSuccess:false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action:any) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.isError = false;
      state.token = action.payload.data.token;
      localStorage.setItem("token",action.payload.data.token)
    })
    
    builder.addCase(login.pending, (state) => {
      state.isLoading = true;
      state.isError = false;
      state.isSuccess = false;
      state.error = '';
    })
    
    builder.addCase(login.rejected, (state, action:any) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = true;
      state.error = action.error.message ?? 'incorrect email or password';
    })
  },
})

export const {  } = AuthSlice.actions
export const AuthReducer = AuthSlice.reducer
