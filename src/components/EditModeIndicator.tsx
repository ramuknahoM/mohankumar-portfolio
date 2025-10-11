import { Button } from '@/components/ui/button';
import { useEditMode } from '@/contexts/EditModeContext';
import { Edit3, Eye, LogOut } from 'lucide-react';
import { Card } from '@/components/ui/card';

export const EditModeIndicator = () => {
  const { isEditMode, isAuthenticated, toggleEditMode, logout } = useEditMode();

  if (!isAuthenticated) return null;

  return (
    <Card className="fixed bottom-6 right-6 z-40 p-4 border-border/50 bg-card/95 backdrop-blur-sm shadow-glow">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          {isEditMode ? (
            <Edit3 className="w-5 h-5 text-primary animate-pulse" />
          ) : (
            <Eye className="w-5 h-5 text-muted-foreground" />
          )}
          <span className="text-sm font-medium">
            {isEditMode ? 'Edit Mode Active' : 'View Mode'}
          </span>
        </div>
        
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={isEditMode ? "default" : "outline"}
            onClick={toggleEditMode}
          >
            {isEditMode ? 'View' : 'Edit'}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={logout}
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
