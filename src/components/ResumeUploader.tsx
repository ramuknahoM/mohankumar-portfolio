import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface ResumeUploaderProps {
  onUploadComplete: () => void;
}

export const ResumeUploader = ({ onUploadComplete }: ResumeUploaderProps) => {
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.type === 'application/pdf') {
        setFile(selectedFile);
      } else {
        toast.error('Please select a PDF file');
      }
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error('Please select a file');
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

      // Get the next version number for this user
      const { data: versions } = await supabase
        .from('resume_versions')
        .select('version_number')
        .eq('user_id', user.id)
        .order('version_number', { ascending: false })
        .limit(1);

      const nextVersion = versions && versions.length > 0 ? versions[0].version_number + 1 : 1;

      // Upload PDF to storage with user folder
      const fileName = `${user.id}/resume-v${nextVersion}-${Date.now()}.pdf`;
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('resumes')
        .getPublicUrl(fileName);

      // Parse PDF and create resume version
      // For now, we'll store basic metadata - you can enhance this with actual PDF parsing
      const parsedData = {
        fileName: file.name,
        uploadDate: new Date().toISOString(),
        fileSize: file.size
      };

      // Deactivate all previous versions for this user
      await supabase
        .from('resume_versions')
        .update({ is_active: false })
        .eq('user_id', user.id)
        .eq('is_active', true);

      // Insert new version with user_id
      const { error: insertError } = await supabase
        .from('resume_versions')
        .insert({
          user_id: user.id,
          version_number: nextVersion,
          version_name: `Version ${nextVersion}`,
          pdf_url: fileName,
          is_active: true,
          parsed_data: parsedData
        });

      if (insertError) throw insertError;

      toast.success(`Resume Version ${nextVersion} uploaded successfully!`);
      setFile(null);
      onUploadComplete();
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload resume');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className="p-6 border-border/50 bg-card">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <FileText className="w-5 h-5 text-primary" />
        Upload New Resume Version
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            disabled={uploading}
            className="flex-1"
          />
          {file && (
            <span className="text-sm text-muted-foreground">{file.name}</span>
          )}
        </div>

        <Button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="w-full bg-gradient-primary"
        >
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Upload Resume
            </>
          )}
        </Button>
      </div>
    </Card>
  );
};
