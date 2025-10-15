import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Image as ImageIcon, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ImageGridItemProps {
  image: ProfileImage;
  onSetActive: (id: string, path: string) => void;
}

const ImageGridItem = ({ image, onSetActive }: ImageGridItemProps) => {
  const [signedUrl, setSignedUrl] = useState<string>('');

  useEffect(() => {
    const getSignedUrl = async () => {
      const { data } = await supabase.storage
        .from('profile-images')
        .createSignedUrl(image.image_url, 3600);
      
      if (data?.signedUrl) {
        setSignedUrl(data.signedUrl);
      }
    };

    getSignedUrl();
  }, [image.image_url]);

  if (!signedUrl) return null;

  return (
    <div
      className={`relative aspect-square rounded-lg overflow-hidden border-2 ${
        image.is_active ? 'border-primary' : 'border-border'
      } cursor-pointer transition-all hover:scale-105`}
      onClick={() => onSetActive(image.id, image.image_url)}
    >
      <img
        src={signedUrl}
        alt="Profile"
        className="w-full h-full object-cover"
      />
      {image.is_active && (
        <div className="absolute top-2 right-2 bg-primary rounded-full p-1">
          <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
        </div>
      )}
    </div>
  );
};

interface ProfileImage {
  id: string;
  image_url: string;
  is_active: boolean;
  uploaded_at: string;
}

interface ImageManagerProps {
  onImageUpdate: (imageUrl: string) => void;
}

export const ImageManager = ({ onImageUpdate }: ImageManagerProps) => {
  const [images, setImages] = useState<ProfileImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [activeImageUrl, setActiveImageUrl] = useState<string | null>(null);

  const fetchImages = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('profile_images')
        .select('*')
        .eq('user_id', user.id)
        .order('uploaded_at', { ascending: false });

      if (error) throw error;
      
      setImages(data || []);
      const active = data?.find(img => img.is_active);
      if (active) {
        // Get signed URL for active image
        const { data: signedData } = await supabase.storage
          .from('profile-images')
          .createSignedUrl(active.image_url, 3600);
        
        if (signedData?.signedUrl) {
          setActiveImageUrl(signedData.signedUrl);
          onImageUpdate(signedData.signedUrl);
        }
      }
    } catch (error) {
      console.error('Error fetching images:', error);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;

    const file = e.target.files[0];
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    setUploading(true);

    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('You must be signed in to upload');
        setUploading(false);
        return;
      }

      const fileName = `${user.id}/profile-${Date.now()}.${file.name.split('.').pop()}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('profile-images')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Deactivate all previous images for this user
      await supabase
        .from('profile_images')
        .update({ is_active: false })
        .eq('user_id', user.id)
        .eq('is_active', true);

      // Insert new image with user_id
      const { error: insertError } = await supabase
        .from('profile_images')
        .insert({
          user_id: user.id,
          image_url: fileName,
          is_active: true
        });

      if (insertError) throw insertError;

      toast.success('Profile image uploaded successfully!');
      fetchImages();
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const handleSetActive = async (imageId: string, imagePath: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Deactivate all images for this user
      await supabase
        .from('profile_images')
        .update({ is_active: false })
        .eq('user_id', user.id)
        .eq('is_active', true);

      // Activate selected image
      const { error } = await supabase
        .from('profile_images')
        .update({ is_active: true })
        .eq('id', imageId);

      if (error) throw error;

      // Get signed URL for the newly active image
      const { data: signedData } = await supabase.storage
        .from('profile-images')
        .createSignedUrl(imagePath, 3600);
      
      if (signedData?.signedUrl) {
        toast.success('Profile image updated!');
        setActiveImageUrl(signedData.signedUrl);
        onImageUpdate(signedData.signedUrl);
      }
      fetchImages();
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Failed to update image');
    }
  };

  return (
    <Card className="p-6 border-border/50 bg-card">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <ImageIcon className="w-5 h-5 text-primary" />
        Profile Image Management
      </h3>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={uploading}
            className="flex-1"
          />
          {uploading && <Loader2 className="w-5 h-5 animate-spin text-primary" />}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {images.map((image) => (
            <ImageGridItem
              key={image.id}
              image={image}
              onSetActive={handleSetActive}
            />
          ))}
        </div>
      </div>
    </Card>
  );
};
