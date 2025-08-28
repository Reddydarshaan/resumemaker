import type { Resume, PersonalInfo, Experience, Education, Skills } from "@shared/schema";

interface ResumePreviewProps {
  resume: Resume;
}

export default function ResumePreview({ resume }: ResumePreviewProps) {
  const personalInfo = resume.personalInfo as PersonalInfo | undefined;
  const experiences = (resume.experience as Experience[]) || [];
  const educations = (resume.education as Education[]) || [];
  const skills = resume.skills as Skills | undefined;

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString + "-01");
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
  };

  return (
    <div className="resume-preview" data-testid="resume-preview">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2" data-testid="preview-name">
          {personalInfo?.firstName || personalInfo?.lastName
            ? `${personalInfo.firstName || ""} ${personalInfo.lastName || ""}`.trim()
            : "Your Name"
          }
        </h1>
        <h2 className="text-xl text-muted-foreground mb-4" data-testid="preview-job-title">
          {personalInfo?.jobTitle || "Job Title"}
        </h2>
        <div className="flex justify-center space-x-6 text-sm text-muted-foreground flex-wrap">
          {personalInfo?.email && (
            <span data-testid="preview-email">{personalInfo.email}</span>
          )}
          {personalInfo?.phone && (
            <span data-testid="preview-phone">{personalInfo.phone}</span>
          )}
          {personalInfo?.address && (
            <span data-testid="preview-address">{personalInfo.address}</span>
          )}
        </div>
      </div>

      {/* Professional Summary */}
      {personalInfo?.summary && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3 pb-2 border-b">Professional Summary</h3>
          <p className="text-sm leading-relaxed text-gray-700" data-testid="preview-summary">
            {personalInfo.summary}
          </p>
        </div>
      )}

      {/* Work Experience */}
      {experiences.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 pb-2 border-b">Work Experience</h3>
          <div className="space-y-6">
            {experiences.map((experience) => (
              <div key={experience.id} data-testid={`preview-experience-${experience.id}`}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold">{experience.title || "Job Title"}</h4>
                    <p className="text-primary font-medium">{experience.company || "Company"}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(experience.startDate || "")} - {experience.current ? "Present" : formatDate(experience.endDate || "")}
                  </span>
                </div>
                {experience.description && (
                  <div className="text-sm text-gray-700 ml-4">
                    {experience.description.split('\n').map((line: string, index: number) => (
                      <div key={index}>{line}</div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {educations.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 pb-2 border-b">Education</h3>
          <div className="space-y-4">
            {educations.map((education) => (
              <div key={education.id} data-testid={`preview-education-${education.id}`}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold">
                      {education.degree && education.major
                        ? `${education.degree} in ${education.major}`
                        : education.degree || education.major || "Degree"
                      }
                    </h4>
                    <p className="text-primary font-medium">{education.university || "University"}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {formatDate(education.startDate || "")} - {formatDate(education.endDate || "")}
                  </span>
                </div>
                {education.description && (
                  <p className="text-sm text-gray-700 ml-4">{education.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills && (skills.technical?.length > 0 || skills.languages?.length > 0) && (
        <div>
          <h3 className="text-lg font-semibold mb-4 pb-2 border-b">Skills</h3>
          <div className="grid grid-cols-2 gap-4">
            {skills.technical?.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Technical Skills</h4>
                <div className="text-sm text-gray-700" data-testid="preview-technical-skills">
                  {skills.technical?.join(", ")}
                </div>
              </div>
            )}
            {skills.languages?.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Languages</h4>
                <div className="text-sm text-gray-700" data-testid="preview-languages">
                  {skills.languages?.map((lang: any) => `${lang.language} (${lang.proficiency})`).join(", ")}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
