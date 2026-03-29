import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';

export const getposts = createAsyncThunk(
  "Posts/getposts",
  async (limit: number = 50) => {
    const res = await axios.get(
      `https://linked-posts.routemisr.com/posts?limit=${limit}`,
      {
        headers: {
          token: localStorage.getItem('token'),
        },
      }
    );

    return res.data; // 👈 رجّع الداتا بس
  }
);

export const getSinglepost = createAsyncThunk(
  "Posts/getSinglepost",
  async (postId: string) => {

    const res = await axios.get(
      `https://linked-posts.routemisr.com/posts/${postId}`, // 👈 الكود الصحيييح
      {
        headers: {
          token: localStorage.getItem('token'),
        },
      }
    );

    return res.data; // 👈 رجّع الداتا بس
  }
);

export const postsSlice = createSlice({
  name: 'post',
  initialState: {
    posts: [],
    singlePost: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getposts.fulfilled, (state, action: any) => {
      state.posts = action.payload.posts; // 👈 data.posts مش payload.data.posts
    });

    builder.addCase(getSinglepost.fulfilled, (state, action: any) => {
      state.singlePost = action.payload.post; // 👈 data.post مش payload.data.post
    });
  },
});

export const postsReducer = postsSlice.reducer;
