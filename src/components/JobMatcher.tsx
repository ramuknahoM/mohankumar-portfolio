import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Sparkles, Loader2, AlertCircle, CheckCircle, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface MatchAnalysis {
  score: number;
  matchingSkills: string[];
  missingSkills: string[];
  suggestions: Array<{
    section: string;
    recommendation: string;
    keywords: string[];
  }>;
  summary: string;
}

interface JobMatcherProps {
  resumeData: any;
}

export const JobMatcher = ({ resumeData }: JobMatcherProps) => {
  const [jobDescription, setJobDescription] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<MatchAnalysis | null>(null);

  const analyzeMatch = async () => {
    if (!jobDescription.trim()) {
      toast.error('Please enter a job description');
      return;
    }

    setAnalyzing(true);
    try {
      const { data, error } = await supabase.functions.invoke('analyze-job-match', {
        body: {
          resumeData,
          jobDescription
        }
      });

      if (error) {
        console.error('Analysis error:', error);
        throw error;
      }

      setAnalysis(data);
      toast.success('Analysis complete!');
    } catch (error: any) {
      console.error('Error analyzing job match:', error);
      if (error.message?.includes('429')) {
        toast.error('Rate limit exceeded. Please try again later.');
      } else if (error.message?.includes('402')) {
        toast.error('AI credits exhausted. Please add credits to continue.');
      } else {
        toast.error('Failed to analyze job match. Please try again.');
      }
    } finally {
      setAnalyzing(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'text/plain' && !file.name.endsWith('.txt')) {
      toast.error('Please upload a .txt file');
      return;
    }

    try {
      const text = await file.text();
      setJobDescription(text);
      toast.success('Job description loaded!');
    } catch (error) {
      toast.error('Failed to read file');
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Moderate Match';
    return 'Needs Improvement';
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 border-border/50 bg-card">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="text-xl font-semibold text-primary">AI Job Match Analyzer</h3>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium">Job Description</label>
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept=".txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <span className="text-xs text-primary hover:underline flex items-center gap-1">
                  <Upload className="w-3 h-3" />
                  Upload .txt file
                </span>
              </label>
            </div>
            <Textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here or upload a .txt file..."
              className="min-h-[200px]"
            />
          </div>

          <Button
            onClick={analyzeMatch}
            disabled={analyzing || !jobDescription.trim()}
            className="w-full bg-gradient-primary"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing Match...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Analyze Job Match
              </>
            )}
          </Button>
        </div>
      </Card>

      {analysis && (
        <>
          {/* Match Score */}
          <Card className="p-6 border-border/50 bg-card">
            <h3 className="text-lg font-semibold mb-4">Match Score</h3>
            <div className="text-center mb-4">
              <div className={`text-6xl font-bold ${getScoreColor(analysis.score)}`}>
                {analysis.score}%
              </div>
              <div className="text-sm text-muted-foreground mt-2">
                {getScoreLabel(analysis.score)}
              </div>
            </div>
            <Progress value={analysis.score} className="h-3" />
            <p className="text-sm text-muted-foreground mt-4">{analysis.summary}</p>
          </Card>

          {/* Skills Analysis */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 border-border/50 bg-card">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <h3 className="text-lg font-semibold">Matching Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {analysis.matchingSkills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-400">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-card">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-yellow-500" />
                <h3 className="text-lg font-semibold">Missing Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {analysis.missingSkills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Suggestions */}
          <Card className="p-6 border-border/50 bg-card">
            <h3 className="text-lg font-semibold mb-4">AI Recommendations</h3>
            <div className="space-y-4">
              {analysis.suggestions.map((suggestion, index) => (
                <div key={index} className="border-l-4 border-primary pl-4 py-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">
                      {suggestion.section}
                    </Badge>
                  </div>
                  <p className="text-sm mb-2">{suggestion.recommendation}</p>
                  {suggestion.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      <span className="text-xs text-muted-foreground">Keywords:</span>
                      {suggestion.keywords.map((keyword, kIndex) => (
                        <Badge key={kIndex} variant="secondary" className="text-xs">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
};
