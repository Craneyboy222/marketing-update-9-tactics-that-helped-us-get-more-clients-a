/* Database types */

/**
 * Represents a database table structure for users.
 */
export interface DbUser {
  id: string;
  email: string;
  password_hash: string;
  created_at: Date;
  updated_at: Date;
}

/**
 * Represents a database table structure for profiles.
 */
export interface DbProfile {
  user_id: string;
  first_name: string;
  last_name: string;
  bio?: string;
  avatar_url?: string;
  linked_in_profile?: string;
}

/**
 * Represents a database table structure for posts.
 */
export interface DbPost {
  id: string;
  profile_id: string;
  content: string;
  created_at: Date;
  updated_at: Date;
}

/**
 * Represents a database table structure for connections.
 */
export interface DbConnection {
  user_id: string;
  connection_id: string;
  connected_at: Date;
}

/**
 * Represents a database table structure for messages.
 */
export interface DbMessage {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  sent_at: Date;
  read_at?: Date;
}

/**
 * Represents a database table structure for hashtags.
 */
export interface DbHashtag {
  id: string;
  post_id: string;
  tag: string;
}

/**
 * Represents a database table structure for performance metrics.
 */
export interface DbPerformanceMetric {
  post_id: string;
  views: number;
  likes: number;
  shares: number;
}

/**
 * Represents a database table structure for feedback.
 */
export interface DbFeedback {
  user_id: string;
  feedback_text: string;
  submitted_at: Date;
}
