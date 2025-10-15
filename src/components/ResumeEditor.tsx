import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, Save, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface Experience {
  company: string;
  role: string;
  period: string;
  achievements: string[];
}

interface ResumeData {
  name: string;
  title: string;
  email: string;
  phone: string;
  summary: string;
  skills: string[];
  experience: Experience[];
}

interface ResumeEditorProps {
  initialData?: ResumeData;
  onSave?: (data: ResumeData) => void;
}

export const ResumeEditor = ({ initialData, onSave }: ResumeEditorProps) => {
  const [resumeData, setResumeData] = useState<ResumeData>(initialData || {
    name: 'Mohankumar N',
    title: 'Full-Stack Developer',
    email: 'mohannatarajan1697@gmail.com',
    phone: '+91 XXXXXXXXXX',
    summary: 'Experienced Full-Stack Developer with strong expertise in designing, developing, and optimizing systems using JavaScript, Node.js, and React.js.',
    skills: ['React.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    experience: [
      {
        company: 'Impelox Private Limited',
        role: 'Full-Stack Developer',
        period: 'Jan 2025 - Present',
        achievements: ['Led frontend enhancement efforts', 'Conducted code reviews']
      }
    ]
  });

  const [newSkill, setNewSkill] = useState('');

  const updateField = (field: keyof ResumeData, value: any) => {
    setResumeData(prev => ({ ...prev, [field]: value }));
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      updateField('skills', [...resumeData.skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (index: number) => {
    updateField('skills', resumeData.skills.filter((_, i) => i !== index));
  };

  const addExperience = () => {
    updateField('experience', [
      ...resumeData.experience,
      { company: '', role: '', period: '', achievements: [''] }
    ]);
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const updated = [...resumeData.experience];
    updated[index] = { ...updated[index], [field]: value };
    updateField('experience', updated);
  };

  const removeExperience = (index: number) => {
    updateField('experience', resumeData.experience.filter((_, i) => i !== index));
  };

  const addAchievement = (expIndex: number) => {
    const updated = [...resumeData.experience];
    updated[expIndex].achievements.push('');
    updateField('experience', updated);
  };

  const updateAchievement = (expIndex: number, achIndex: number, value: string) => {
    const updated = [...resumeData.experience];
    updated[expIndex].achievements[achIndex] = value;
    updateField('experience', updated);
  };

  const removeAchievement = (expIndex: number, achIndex: number) => {
    const updated = [...resumeData.experience];
    updated[expIndex].achievements = updated[expIndex].achievements.filter((_, i) => i !== achIndex);
    updateField('experience', updated);
  };

  const handleSave = () => {
    onSave?.(resumeData);
    toast.success('Resume data saved!');
  };

  const downloadResume = () => {
    // Create ATS-friendly plain text resume
    let resumeText = `${resumeData.name}\n`;
    resumeText += `${resumeData.title}\n`;
    resumeText += `${resumeData.email} | ${resumeData.phone}\n\n`;
    
    resumeText += `PROFESSIONAL SUMMARY\n`;
    resumeText += `${resumeData.summary}\n\n`;
    
    resumeText += `SKILLS\n`;
    resumeText += resumeData.skills.join(', ') + '\n\n';
    
    resumeText += `EXPERIENCE\n`;
    resumeData.experience.forEach(exp => {
      resumeText += `\n${exp.role}\n`;
      resumeText += `${exp.company} | ${exp.period}\n`;
      exp.achievements.forEach(ach => {
        resumeText += `• ${ach}\n`;
      });
    });

    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resumeData.name.replace(/\s+/g, '_')}_Resume_ATS.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    toast.success('ATS-friendly resume downloaded!');
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex gap-3 justify-end">
        <Button onClick={handleSave} variant="outline">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
        <Button onClick={downloadResume} className="bg-gradient-primary">
          <Download className="w-4 h-4 mr-2" />
          Download ATS Resume
        </Button>
      </div>

      {/* Personal Info */}
      <Card className="p-6 border-border/50 bg-card">
        <h3 className="text-xl font-semibold mb-4 text-primary">Personal Information</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Full Name</label>
            <Input
              value={resumeData.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Job Title</label>
            <Input
              value={resumeData.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="Your Title"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Email</label>
            <Input
              type="email"
              value={resumeData.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="email@example.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Phone</label>
            <Input
              value={resumeData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              placeholder="+1 XXX XXX XXXX"
            />
          </div>
        </div>
      </Card>

      {/* Summary */}
      <Card className="p-6 border-border/50 bg-card">
        <h3 className="text-xl font-semibold mb-4 text-primary">Professional Summary</h3>
        <Textarea
          value={resumeData.summary}
          onChange={(e) => updateField('summary', e.target.value)}
          placeholder="Brief overview of your professional background..."
          className="min-h-[120px]"
        />
      </Card>

      {/* Skills */}
      <Card className="p-6 border-border/50 bg-card">
        <h3 className="text-xl font-semibold mb-4 text-primary">Skills</h3>
        <div className="flex gap-2 mb-4">
          <Input
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addSkill()}
            placeholder="Add a skill..."
          />
          <Button onClick={addSkill} size="sm">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {resumeData.skills.map((skill, index) => (
            <Badge key={index} variant="secondary" className="px-3 py-1 flex items-center gap-2">
              {skill}
              <button
                onClick={() => removeSkill(index)}
                className="hover:text-destructive transition-colors"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      </Card>

      {/* Experience */}
      <Card className="p-6 border-border/50 bg-card">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-primary">Experience</h3>
          <Button onClick={addExperience} size="sm" variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Add Experience
          </Button>
        </div>
        
        <div className="space-y-6">
          {resumeData.experience.map((exp, expIndex) => (
            <div key={expIndex} className="border border-border/50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div className="grid md:grid-cols-3 gap-3 flex-1">
                  <Input
                    value={exp.company}
                    onChange={(e) => updateExperience(expIndex, 'company', e.target.value)}
                    placeholder="Company Name"
                  />
                  <Input
                    value={exp.role}
                    onChange={(e) => updateExperience(expIndex, 'role', e.target.value)}
                    placeholder="Job Title"
                  />
                  <Input
                    value={exp.period}
                    onChange={(e) => updateExperience(expIndex, 'period', e.target.value)}
                    placeholder="Jan 2020 - Present"
                  />
                </div>
                <Button
                  onClick={() => removeExperience(expIndex)}
                  size="sm"
                  variant="ghost"
                  className="ml-2"
                >
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Achievements</label>
                  <Button
                    onClick={() => addAchievement(expIndex)}
                    size="sm"
                    variant="ghost"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Add
                  </Button>
                </div>
                {exp.achievements.map((achievement, achIndex) => (
                  <div key={achIndex} className="flex gap-2">
                    <Input
                      value={achievement}
                      onChange={(e) => updateAchievement(expIndex, achIndex, e.target.value)}
                      placeholder="Describe your achievement..."
                    />
                    <Button
                      onClick={() => removeAchievement(expIndex, achIndex)}
                      size="sm"
                      variant="ghost"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
