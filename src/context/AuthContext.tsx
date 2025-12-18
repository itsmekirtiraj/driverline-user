import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { fetchAuthSession, getCurrentUser } from 'aws-amplify/auth';
import { Hub } from 'aws-amplify/utils';

interface AuthContextType {
  userToken: string | null;
  isLoading: boolean;
  signOut: () => void; // Optional: helper if we want to expose it, but standard amplify signOut works too
}

const AuthContext = createContext<AuthContextType>({
  userToken: null,
  isLoading: true,
  signOut: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuthState = async () => {
    try {
      const { tokens } = await fetchAuthSession();
      // Using accessToken or idToken as proof of valid session
      const token = tokens?.accessToken?.toString(); 
      setUserToken(token || null);
    } catch (e) {
      setUserToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuthState();

    // Listen for auth events
    const listener = Hub.listen('auth', ({ payload }) => {
      const { event } = payload;
      switch (event) {
        case 'signedIn':
        case 'tokenRefresh':
            // Re-check session to get fresh tokens
            checkAuthState();
            break;
        case 'signedOut':
          setUserToken(null);
          setIsLoading(false);
          break;
        case 'signInWithRedirect':
            checkAuthState();
            break;
      }
    });

    return () => listener();
  }, []);

  return (
    <AuthContext.Provider value={{ userToken, isLoading, signOut: () => {} }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
