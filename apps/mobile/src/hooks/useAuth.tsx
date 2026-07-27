import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';

interface AuthUser {
  id: string;
  nickname: string;
  avatarUrl: string | null;
  birthDate: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, refreshToken: string, user: AuthUser) => Promise<void>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const ACCESS_TOKEN_KEY = 'mixer_access_token';
const REFRESH_TOKEN_KEY = 'mixer_refresh_token';
const USER_KEY = 'mixer_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 启动时恢复登录态
  useEffect(() => {
    (async () => {
      try {
        const [token, savedUser] = await Promise.all([
          SecureStore.getItemAsync(ACCESS_TOKEN_KEY),
          SecureStore.getItemAsync(USER_KEY),
        ]);
        if (token && savedUser) {
          setAccessToken(token);
          setUser(JSON.parse(savedUser));
        }
      } catch {
        // 恢复失败则重新登录
      }
      setIsLoading(false);
    })();
  }, []);

  const login = useCallback(async (token: string, refreshToken: string, userData: AuthUser) => {
    console.log('[Auth] login called, saving to storage...');
    try {
      await Promise.all([
        SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token),
        SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken),
        SecureStore.setItemAsync(USER_KEY, JSON.stringify(userData)),
      ]);
      console.log('[Auth] storage saved, updating state...');
      setAccessToken(token);
      setUser(userData);
      console.log('[Auth] state updated, isAuthenticated will be true next render');
    } catch (e) {
      console.error('[Auth] login failed:', e);
      // Fallback: set state even if storage fails
      setAccessToken(token);
      setUser(userData);
    }
  }, []);

  const logout = useCallback(async () => {
    await Promise.all([
      SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY),
      SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY),
      SecureStore.deleteItemAsync(USER_KEY),
    ]);
    setAccessToken(null);
    setUser(null);
  }, []);

  const refreshAuth = useCallback(async (): Promise<string | null> => {
    try {
      const refreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
      if (!refreshToken) return null;

      const response = await fetch('http://localhost:3000/api/v1/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });
      const result = await response.json();
      if (result.status === 'ok') {
        const newToken = result.data.accessToken;
        await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, newToken);
        setAccessToken(newToken);
        return newToken;
      }
      return null;
    } catch {
      return null;
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: !!user && !!accessToken,
        isLoading,
        login,
        logout,
        refreshAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
