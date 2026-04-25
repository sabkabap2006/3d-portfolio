import { useCallback } from 'react';

interface ToastProps {
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

export const useToast = () => {
  const toast = useCallback(({ title, description, variant }: ToastProps) => {
    console.log(`Toast: ${title} - ${description} (${variant})`);
    alert(`${title}${description ? '\n' + description : ''}`);
  }, []);

  return { toast };
};
