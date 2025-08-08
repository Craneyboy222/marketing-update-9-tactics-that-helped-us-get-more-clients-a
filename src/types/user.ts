/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Represents a user profile.
 */
export interface UserProfile {
  userId: string;
  firstName: string;
  lastName: string;
  bio?: string;
  avatarUrl?: string;
  linkedInProfile?: string;
}

/**
 * Represents a user's connection.
 */
export interface UserConnection {
  userId: string;
  connectionId: string;
  connectedAt: Date;
}

/**
 * Represents a user's message.
 */
export interface UserMessage {
  senderId: string;
  receiverId: string;
  content: string;
  sentAt: Date;
  readAt?: Date;
}