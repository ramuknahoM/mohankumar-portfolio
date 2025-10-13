import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Image as ImageIcon, Upload, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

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
      const { data, error } = await supabase
        .from('profile_images')
        .select('*')
        .order('uploaded_at', { ascending: false });

      if (error) throw error;
      
      setImages(data || []);
      const active = data?.find(img => img.is_active);
      if (active) {
        setActiveImageUrl(active.image_url);
        onImageUpdate(active.image_url);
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
      const fileName = `profile-${Date.now()}.${file.name.split('.').pop()}`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('profile-images')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('profile-images')
        .getPublicUrl(fileName);

      // Deactivate all previous images
      await supabase
        .from('profile_images')
        .update({ is_active: false })
        .eq('is_active', true);

      // Insert new image
      const { error: insertError } = await supabase
        .from('profile_images')
        .insert({
          image_url: publicUrl,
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

  const handleSetActive = async (imageId: string, imageUrl: string) => {
    try {
      // Deactivate all images
      await supabase
        .from('profile_images')
        .update({ is_active: false })
        .eq('is_active', true);

      // Activate selected image
      const { error } = await supabase
        .from('profile_images')
        .update({ is_active: true })
        .eq('id', imageId);

      if (error) throw error;

      toast.success('Profile image updated!');
      setActiveImageUrl(imageUrl);
      onImageUpdate(imageUrl);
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
            <div
              key={image.id}
              className={`relative aspect-square rounded-lg overflow-hidden border-2 ${
                image.is_active ? 'border-primary' : 'border-border'
              } cursor-pointer transition-all hover:scale-105`}
              onClick={() => handleSetActive(image.id, image.image_url)}
            >
              <img
                src={image.image_url}
                alt="Profile"
                className="w-full h-full object-cover"
              />
              {image.is_active && (
                <div className="absolute top-2 right-2 bg-primary rounded-full p-1">
                  <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
