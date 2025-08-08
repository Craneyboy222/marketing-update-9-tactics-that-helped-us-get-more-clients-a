export interface User {
  id: number;
  username: string;
  email: string;
  created_at: Date;
}

export interface Profile {
  id: number;
  user_id: number;
  bio: string;
  avatar_url: string;
  created_at: Date;
}

// Add other model interfaces here
