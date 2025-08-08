import { User, Profile } from './models';

export interface UserRepository {
  findById(id: number): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(user: Partial<User>): Promise<User>;
}

export interface ProfileRepository {
  findByUserId(userId: number): Promise<Profile | null>;
  create(profile: Partial<Profile>): Promise<Profile>;
}

// Add other repository interfaces here
