import { useContext } from 'react';
import { AuthContext } from './context.ts';
import type { AuthContextType } from './context.ts';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context as AuthContextType;
};
