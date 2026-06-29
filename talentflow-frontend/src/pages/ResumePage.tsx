import { Card, CardContent, Button, Badge } from '../components/ui';
import { mockCandidateProfile } from '../utils/mocks';
import { Download, Edit, Upload, FileText } from 'lucide-react';

export function ResumePage() {
  const profile = mockCandidateProfile;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Resume</h2>
          <p className="text-sm text-slate-400">Build and download your professional resume.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">
            <Upload className="w-4 h-4 mr-2" />
            Upload PDF
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      {/* Resume Preview */}
      <Card>
        <CardContent className="p-8">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="text-center mb-6 pb-6 border-b border-[#2d2d3f]">
              <h1 className="text-2xl font-bold">{profile.name}</h1>
              <p className="text-indigo-400 mt-1">{profile.headline}</p>
              <div className="flex items-center justify-center gap-4 mt-3 text-sm text-slate-400">
                <span>{profile.location}</span>
                <span>{profile.email}</span>
                <span>{profile.phone}</span>
              </div>
            </div>

            {/* Summary */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Professional Summary</h2>
              <p className="text-slate-400">{profile.bio}</p>
            </div>

            {/* Experience */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Experience</h2>
              {profile.experiences.map((exp) => (
                <div key={exp.id} className="mb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{exp.title}</h3>
                      <p className="text-sm text-indigo-400">{exp.company}</p>
                    </div>
                    <span className="text-sm text-slate-500">{exp.start} - {exp.end}</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-2">{exp.description}</p>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Education</h2>
              {profile.educations.map((edu) => (
                <div key={edu.id} className="mb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{edu.degree} in {edu.field}</h3>
                      <p className="text-sm text-indigo-400">{edu.institution}</p>
                    </div>
                    <span className="text-sm text-slate-500">{edu.start_year} - {edu.end_year}</span>
                  </div>
                  {edu.gpa && <p className="text-sm text-slate-400 mt-1">GPA: {edu.gpa}</p>}
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-lg font-semibold mb-3">Certifications</h2>
              {profile.certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{cert.name}</h3>
                    <p className="text-sm text-slate-400">{cert.issuer}</p>
                  </div>
                  <span className="text-sm text-slate-500">{cert.year}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resume Score */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <FileText className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-semibold">Resume Score</h3>
                <p className="text-sm text-slate-400">
                  Your resume scores {profile.resume_score}% against industry standards.
                </p>
              </div>
            </div>
            <div className="text-3xl font-bold text-indigo-400">{profile.resume_score}%</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
