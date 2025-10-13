import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ResumeUploader } from './ResumeUploader';
import { VersionHistory } from './VersionHistory';
import { ImageManager } from './ImageManager';
import { ThemeSelector } from './ThemeSelector';
import { FileText, History, Image, Palette } from 'lucide-react';

interface AdminDashboardProps {
  onClose: () => void;
  onImageUpdate: (imageUrl: string) => void;
}

export const AdminDashboard = ({ onClose, onImageUpdate }: AdminDashboardProps) => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleVersionChange = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm overflow-y-auto">
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Admin Dashboard
            </h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              ✕ Close
            </button>
          </div>

          <Tabs defaultValue="upload" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="upload" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Upload
              </TabsTrigger>
              <TabsTrigger value="history" className="flex items-center gap-2">
                <History className="w-4 h-4" />
                Versions
              </TabsTrigger>
              <TabsTrigger value="images" className="flex items-center gap-2">
                <Image className="w-4 h-4" />
                Images
              </TabsTrigger>
              <TabsTrigger value="themes" className="flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Themes
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upload">
              <ResumeUploader onUploadComplete={handleVersionChange} />
            </TabsContent>

            <TabsContent value="history">
              <VersionHistory key={refreshKey} onVersionChange={handleVersionChange} />
            </TabsContent>

            <TabsContent value="images">
              <ImageManager onImageUpdate={onImageUpdate} />
            </TabsContent>

            <TabsContent value="themes">
              <ThemeSelector />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};
