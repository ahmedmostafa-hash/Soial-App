import React from "react";
import PostClient from "./PostClient";


export default function Page({ params }: { params: Promise<{ postId: string }> }) {
  const { postId } = React.use(params);

  return <PostClient postId={postId} />;
}
