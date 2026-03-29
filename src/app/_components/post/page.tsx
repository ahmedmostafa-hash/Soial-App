'use client'

import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import CircularProgress from '@mui/material/CircularProgress';
import { red } from '@mui/material/colors';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import { Post as PostInterface } from '@/interfaces/Post';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Post({ post, showAllComments = false }: { post: PostInterface; showAllComments?: boolean }) {
  const hasComments = Array.isArray(post?.comments) && post.comments.length > 0;
  const { push } = useRouter();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for better UX
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
        <CircularProgress size={60} thickness={5} />
      </Box>
    );
  }

  return (
    <Card
      sx={{
        maxWidth: 700,
        width: '100%',
        borderRadius: 4,
        bgcolor: '#ffffff',
        border: '1px solid',
        borderColor: '#f0f0f0',
        mx: "auto",
        mb: 5,
        overflow: "hidden",
        boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
        transition: 'all 300ms ease',
        '&:hover': {
          boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
          transform: 'translateY(-2px)',
        }
      }}
    >
      <CardHeader
        sx={{ px: 3, pt: 3, borderBottom: '1px solid #f5f5f5' }}
        avatar={
          <Avatar sx={{ bgcolor: '#ff6b6b', width: 50, height: 50, boxShadow: '0 6px 16px rgba(255,107,107,0.3)' }}>
            <Image
              src={post.user.photo}
              alt={post.user.name}
              width={50}
              height={50}
              style={{ borderRadius: "50%" }}
            />
          </Avatar>
        }
        action={
          <IconButton sx={{ color: '#999', '&:hover': { color: '#333', bgcolor: '#f5f5f5' } }}>
            <MoreVertIcon />
          </IconButton>
        }
        title={
          <Typography fontWeight="bold" fontSize={16} sx={{ color: '#1a1a1a' }}>
            {post.user.name}
          </Typography>
        }
        subheader={
          <Typography variant="caption" sx={{ color: '#999' }}>
            {post.createdAt}
          </Typography>
        }
      />

      <CardMedia
        component="img"
        height="340"
        image={post.image || "/static/images/cards/paella.jpg"}
        alt="post image"
        sx={{ objectFit: "cover" }}
      />

      <CardContent sx={{ px: 3, py: 2.5 }}>
        <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#333' }}>
          {post.body || "This impressive paella is a perfect party dish and a fun meal to cook together."}
        </Typography>
      </CardContent>

      <CardActions
        disableSpacing
        sx={{
          display: "flex",
          justifyContent: "space-between",
          px: 3,
          pb: 2,
          borderTop: '1px solid #f5f5f5'
        }}
      >
        <IconButton sx={{ color: '#ccc', transition: "0.2s", '&:hover': { color: '#ff6b6b', bgcolor: '#fff5f5', transform: 'scale(1.1)' } }}>
          <FavoriteIcon />
        </IconButton>

        <IconButton onClick={() => push("/Post/" + post._id)} sx={{ color: '#ccc', transition: "0.2s", '&:hover': { color: '#4ecdc4', bgcolor: '#f0fffe', transform: 'scale(1.1)' } }}>
          <ChatBubbleOutlineIcon />
        </IconButton>

        <IconButton sx={{ color: '#ccc', transition: "0.2s", '&:hover': { color: '#667eea', bgcolor: '#f0f3ff', transform: 'scale(1.1)' } }}>
          <ShareIcon />
        </IconButton>
      </CardActions>

      {hasComments && !showAllComments && (() => {
        const firstComment = post.comments[0];
        return firstComment ? (
          <CardContent sx={{ pt: 0, pb: 2 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2,
                backgroundColor: '#f9f9f9',
                p: 2,
                borderRadius: 2,
                border: '1px solid #f0f0f0'
              }}
            >
              <Avatar sx={{ width: 40, height: 40, bgcolor: '#ff6b6b', boxShadow: '0 4px 12px rgba(255,107,107,0.2)' }}>
                <Image
                  src={firstComment.commentCreator.photo}
                  alt={firstComment.commentCreator.name}
                  width={40}
                  height={40}
                  style={{ borderRadius: '50%' }}
                />
              </Avatar>

              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" fontWeight="bold" fontSize={14} sx={{ color: '#1a1a1a' }}>
                  {firstComment.commentCreator.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: '#666', lineHeight: 1.6 }}
                >
                  {firstComment.content}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        ) : null;
      })()}

      {hasComments && showAllComments && (
        <CardContent sx={{ pt: 0, pb: 2 }}>
          <Box sx={{ px: 3, pb: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#333' }}>
              {post.comments.length} Comments
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>
          {post.comments.map((comment) => (
            <Box
              key={comment._id}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 2,
                backgroundColor: '#f9f9f9',
                p: 2,
                borderRadius: 2,
                border: '1px solid #f0f0f0',
                mb: 1
              }}
            >
              <Avatar sx={{ width: 40, height: 40, bgcolor: '#ff6b6b', boxShadow: '0 4px 12px rgba(255,107,107,0.2)' }}>
                <Image
                  src={comment.commentCreator.photo}
                  alt={comment.commentCreator.name}
                  width={40}
                  height={40}
                  style={{ borderRadius: '50%' }}
                />
              </Avatar>

              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" fontWeight="bold" fontSize={14} sx={{ color: '#1a1a1a' }}>
                  {comment.commentCreator.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: '#666', lineHeight: 1.6 }}
                >
                  {comment.content}
                </Typography>
              </Box>
            </Box>
          ))}
        </CardContent>
      )}
    </Card>
  );
}
