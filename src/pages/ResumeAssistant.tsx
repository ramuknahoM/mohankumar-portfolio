import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ResumeEditor } from '@/components/ResumeEditor';
import { JobMatcher } from '@/components/JobMatcher';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Sparkles } from 'lucide-react';

const ResumeAssistant = () => {
  const [resumeData, setResumeData] = useState<any>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Smart Resume Assistant
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Edit your resume in real-time and get AI-powered job match analysis
              </p>
            </div>

            {/* Main Content */}
            <Tabs defaultValue="editor" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="editor" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Resume Editor
                </TabsTrigger>
                <TabsTrigger value="matcher" className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Job Match Analyzer
                </TabsTrigger>
              </TabsList>

              <TabsContent value="editor" className="space-y-6">
                <ResumeEditor
                  onSave={(data) => setResumeData(data)}
                />
              </TabsContent>

              <TabsContent value="matcher" className="space-y-6">
                {resumeData ? (
                  <JobMatcher resumeData={resumeData} />
                ) : (
                  <div className="text-center py-12 bg-card/50 rounded-lg border border-border/50">
                    <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-xl font-semibold mb-2">No Resume Data</h3>
                    <p className="text-muted-foreground">
                      Please edit and save your resume first in the Resume Editor tab
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ResumeAssistant;
