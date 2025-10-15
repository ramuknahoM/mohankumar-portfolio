import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { History, Download, CheckCircle2, RotateCcw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ResumeVersion {
  id: string;
  version_number: number;
  version_name: string;
  uploaded_at: string;
  pdf_url: string | null;
  is_active: boolean;
}

interface VersionHistoryProps {
  onVersionChange: () => void;
}

export const VersionHistory = ({ onVersionChange }: VersionHistoryProps) => {
  const [versions, setVersions] = useState<ResumeVersion[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchVersions = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('resume_versions')
        .select('*')
        .eq('user_id', user.id)
        .order('version_number', { ascending: false });

      if (error) throw error;
      setVersions(data || []);
    } catch (error) {
      console.error('Error fetching versions:', error);
      toast.error('Failed to load version history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVersions();
  }, []);

  const handleRestoreVersion = async (versionId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Deactivate all versions for this user
      await supabase
        .from('resume_versions')
        .update({ is_active: false })
        .eq('user_id', user.id)
        .eq('is_active', true);

      // Activate selected version
      const { error } = await supabase
        .from('resume_versions')
        .update({ is_active: true })
        .eq('id', versionId);

      if (error) throw error;

      toast.success('Version restored successfully!');
      fetchVersions();
      onVersionChange();
    } catch (error) {
      console.error('Restore error:', error);
      toast.error('Failed to restore version');
    }
  };

  if (loading) {
    return <div className="text-center text-muted-foreground">Loading versions...</div>;
  }

  return (
    <Card className="p-6 border-border/50 bg-card">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <History className="w-5 h-5 text-primary" />
        Version History
      </h3>

      <div className="space-y-3">
        {versions.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No resume versions uploaded yet
          </p>
        ) : (
          versions.map((version) => (
            <div
              key={version.id}
              className={`p-4 rounded-lg border ${
                version.is_active
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card'
              } transition-all`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {version.is_active && (
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  )}
                  <div>
                    <p className="font-medium">{version.version_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(version.uploaded_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  {version.pdf_url && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        const { data } = await supabase.storage
                          .from('resumes')
                          .createSignedUrl(version.pdf_url!, 3600);
                        if (data?.signedUrl) {
                          window.open(data.signedUrl, '_blank');
                        }
                      }}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  )}
                  {!version.is_active && (
                    <Button
                      size="sm"
                      variant="default"
                      onClick={() => handleRestoreVersion(version.id)}
                    >
                      <RotateCcw className="w-4 h-4 mr-1" />
                      Restore
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};
