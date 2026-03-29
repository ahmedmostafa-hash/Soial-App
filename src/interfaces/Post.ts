import { Comment } from "./Comment";
import { User } from "./User";

// ✅ Post Interface
export interface Post {
  _id: string;
  body: string;
  image: string;
  user: User; 
  likes?: string[]; // userIds
  comments: Comment[];
  createdAt: string;
}
