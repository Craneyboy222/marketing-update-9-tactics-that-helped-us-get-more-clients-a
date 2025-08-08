/* Authentication types */

/**
 * Authentication token structure.
 */
export interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

/**
 * Represents LinkedIn OAuth credentials.
 */
export interface LinkedInCredentials {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
}