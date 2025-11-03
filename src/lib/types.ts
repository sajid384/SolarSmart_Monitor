export type UserRole = 'Admin' | 'User';

export interface UserProfile {
  uid: string;
  email: string | null;
  role: UserRole;
  name: string | null;
}
