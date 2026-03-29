import { User } from "./User";

export interface Comment {
  _id: string;
  content: string;
  commentCreator: User;
  post: string; // postId
  createdAt?: string;
}
