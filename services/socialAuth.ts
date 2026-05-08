/**
 * Social Media OAuth Integration Service
 *
 * Production setup requires:
 * - Instagram: Meta Developer App + Instagram Basic Display API approval
 * - TikTok: TikTok Developer Portal + Login Kit approval
 * - Facebook: Meta Developer App + Facebook Login
 * - Snapchat: Snap Kit Developer Portal + Login Kit
 *
 * Each platform requires OAuth 2.0 flow via expo-auth-session.
 * Store tokens securely in expo-secure-store.
 */

import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';

WebBrowser.maybeCompleteAuthSession();

export type OAuthPlatform = 'instagram' | 'tiktok' | 'facebook' | 'snapchat';

interface PlatformConfig {
  name: string;
  clientId: string;
  authUrl: string;
  tokenUrl: string;
  scopes: string[];
  color: string;
}

// Replace with real app credentials from each platform's developer portal
const PLATFORM_CONFIGS: Record<OAuthPlatform, PlatformConfig> = {
  instagram: {
    name: 'Instagram',
    clientId: process.env.EXPO_PUBLIC_INSTAGRAM_CLIENT_ID ?? 'YOUR_INSTAGRAM_CLIENT_ID',
    authUrl: 'https://api.instagram.com/oauth/authorize',
    tokenUrl: 'https://api.instagram.com/oauth/access_token',
    scopes: ['user_profile', 'user_media'],
    color: '#E1306C',
  },
  tiktok: {
    name: 'TikTok',
    clientId: process.env.EXPO_PUBLIC_TIKTOK_CLIENT_KEY ?? 'YOUR_TIKTOK_CLIENT_KEY',
    authUrl: 'https://www.tiktok.com/auth/authorize/',
    tokenUrl: 'https://open-api.tiktok.com/oauth/access_token/',
    scopes: ['user.info.basic', 'video.list'],
    color: '#010101',
  },
  facebook: {
    name: 'Facebook',
    clientId: process.env.EXPO_PUBLIC_FACEBOOK_APP_ID ?? 'YOUR_FACEBOOK_APP_ID',
    authUrl: 'https://www.facebook.com/v18.0/dialog/oauth',
    tokenUrl: 'https://graph.facebook.com/v18.0/oauth/access_token',
    scopes: ['public_profile', 'email', 'pages_read_engagement'],
    color: '#1877F2',
  },
  snapchat: {
    name: 'Snapchat',
    clientId: process.env.EXPO_PUBLIC_SNAPCHAT_CLIENT_ID ?? 'YOUR_SNAPCHAT_CLIENT_ID',
    authUrl: 'https://accounts.snapchat.com/login/oauth2/authorize',
    tokenUrl: 'https://accounts.snapchat.com/login/oauth2/access_token',
    scopes: ['https://auth.snapchat.com/oauth2/api/user.display_name', 'https://auth.snapchat.com/oauth2/api/user.bitmoji.avatar'],
    color: '#FFFC00',
  },
};

export interface ConnectedAccount {
  platform: OAuthPlatform;
  userId: string;
  username: string;
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
}

export async function connectPlatform(platform: OAuthPlatform): Promise<ConnectedAccount | null> {
  const config = PLATFORM_CONFIGS[platform];
  const redirectUri = AuthSession.makeRedirectUri({ scheme: 'velo', path: 'oauth' });

  const authRequest = new AuthSession.AuthRequest({
    clientId: config.clientId,
    scopes: config.scopes,
    redirectUri,
    responseType: AuthSession.ResponseType.Code,
  });

  const result = await authRequest.promptAsync({
    authorizationEndpoint: config.authUrl,
  });

  if (result.type !== 'success') return null;

  // In production: exchange code for token via your backend
  // Never expose client secrets in the app
  return {
    platform,
    userId: 'mock_' + platform + '_user',
    username: 'connected_user',
    accessToken: result.params.code,
    expiresAt: Date.now() + 3600 * 1000,
  };
}

export function getPlatformConfig(platform: OAuthPlatform): PlatformConfig {
  return PLATFORM_CONFIGS[platform];
}

/**
 * Aggregation backend endpoint — replace with your deployed API URL.
 * The backend handles token refresh, rate limiting, and content scoring.
 */
export const AGGREGATION_API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.velotravel.app';

export async function fetchAggregatedFeed(
  platforms: OAuthPlatform[],
  tokens: Record<string, string>,
  cursor?: string
): Promise<{ posts: unknown[]; nextCursor?: string }> {
  // In production: POST to your aggregation microservice
  // The service fetches from all platform APIs, scores & deduplicates content
  // Returns a unified SocialPost[] format
  return { posts: [], nextCursor: undefined };
}
