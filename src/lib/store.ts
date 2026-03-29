import { postsReducer } from './Slices/PostsSlice';
import { configureStore } from '@reduxjs/toolkit'
import { AuthReducer } from './Slices/AuthSlice'

export const store = configureStore({
  reducer: {
    auth:AuthReducer,
    posts:postsReducer
  },
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch