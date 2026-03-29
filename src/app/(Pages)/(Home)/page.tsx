'use client'
import { Container } from "@mui/material";
import Post from "../../_components/post/page";
import { Post as PostInterface } from "@/interfaces/Post";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getposts } from "@/lib/Slices/PostsSlice";
import { AppDispatch, RootState } from "@/lib/store";
import { useRouter } from "next/navigation";

export default function Home() {

  const {push}= useRouter();

  useEffect(() => {
    if(!localStorage.getItem('token')){
      push('/login')
    }
  
    
  }, [])
  

  const dispatch = useDispatch<AppDispatch>();

  const { posts }: { posts: PostInterface[] } = useSelector(
    (state: RootState) => state.posts
  );

  console.log(posts);

  useEffect(() => {
    dispatch(getposts(50));
  }, [dispatch]);

  return (
    <>
      <Container maxWidth="sm">
        {posts.map((post) => (
          <Post key={post._id} post={post} />
        ))}
      </Container>
    </>
  );
}
