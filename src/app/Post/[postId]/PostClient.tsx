'use client'
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/lib/store";
import { getSinglepost } from "@/lib/Slices/PostsSlice";
import Post from "@/app/_components/post/page";
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

interface Props {
  postId: string;
}

export default function PostClient({ postId }: Props) {
  const dispatch = useDispatch<AppDispatch>();

  const { singlePost } = useSelector((state: RootState) => state.posts);

  useEffect(() => {
    if (postId) {
      dispatch(getSinglepost(postId));
    }
  }, [postId, dispatch]);

 

  return (
    <>
      {!singlePost ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 220 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Post post={singlePost} showAllComments={true} />
      )}
    </>
  );
}
