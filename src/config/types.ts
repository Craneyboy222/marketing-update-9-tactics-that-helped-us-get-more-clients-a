/* TypeScript types */
export type UserType = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profilePictureUrl?: string;
  lastActive: Date;
};

export type PostType = {
  id: string;
  userId: string;
  content: string;
  mediaUrl?: string;
  createdAt: Date;
  updatedAt?: Date;
};

export type FeedbackType = {
  id: string;
  userId: string;
  message: string;
  createdAt: Date;
};