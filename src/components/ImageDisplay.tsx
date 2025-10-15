import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface ImageDisplayProps {
  imagePath: string;
  alt: string;
  className?: string;
}

export const ImageDisplay = ({ imagePath, alt, className }: ImageDisplayProps) => {
  const [signedUrl, setSignedUrl] = useState<string>('');

  useEffect(() => {
    const getSignedUrl = async () => {
      if (!imagePath) return;
      
      const { data } = await supabase.storage
        .from('profile-images')
        .createSignedUrl(imagePath, 3600);
      
      if (data?.signedUrl) {
        setSignedUrl(data.signedUrl);
      }
    };

    getSignedUrl();
  }, [imagePath]);

  if (!signedUrl) return null;

  return <img src={signedUrl} alt={alt} className={className} />;
};
