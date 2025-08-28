import type { Resume, PersonalInfo, Experience, Education, Skills } from "@shared/schema";

export async function generatePDF(resume: Resume) {
  // For now, we'll use a simple approach by opening the resume in a new window
  // and letting the user print/save as PDF. In a full implementation, you'd use
  // libraries like jsPDF or Puppeteer for server-side generation.
  
  const personalInfo = resume.personalInfo as PersonalInfo | undefined;
  const experiences = (resume.experience as Experience[]) || [];
  const educations = (resume.education as Education[]) || [];
  const skills = resume.skills as Skills | undefined;

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString + "-01");
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
  };

  // Generate HTML content for PDF
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${resume.title} - ${personalInfo?.firstName || ""} ${personalInfo?.lastName || ""}</title>
      <style>
        @page {
          margin: 0.5in;
          size: letter;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
          line-height: 1.5;
          color: #333;
          background: white;
          font-size: 11pt;
        }
        
        .resume {
          max-width: 8.5in;
          margin: 0 auto;
          padding: 0.5in;
        }
        
        .header {
          text-align: center;
          margin-bottom: 24pt;
          border-bottom: 1pt solid #ddd;
          padding-bottom: 16pt;
        }
        
        .name {
          font-size: 24pt;
          font-weight: bold;
          margin-bottom: 8pt;
          color: #2563eb;
        }
        
        .job-title {
          font-size: 14pt;
          color: #666;
          margin-bottom: 8pt;
        }
        
        .contact {
          font-size: 10pt;
          color: #666;
        }
        
        .section {
          margin-bottom: 20pt;
        }
        
        .section-title {
          font-size: 14pt;
          font-weight: bold;
          margin-bottom: 8pt;
          padding-bottom: 4pt;
          border-bottom: 1pt solid #ddd;
          color: #2563eb;
        }
        
        .experience-item, .education-item {
          margin-bottom: 16pt;
          page-break-inside: avoid;
        }
        
        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 4pt;
        }
        
        .item-title {
          font-weight: bold;
          font-size: 11pt;
        }
        
        .item-company {
          color: #2563eb;
          font-weight: 500;
        }
        
        .item-date {
          font-size: 10pt;
          color: #666;
          white-space: nowrap;
        }
        
        .item-description {
          margin-top: 4pt;
          margin-left: 16pt;
          font-size: 10pt;
          line-height: 1.4;
        }
        
        .summary {
          font-size: 10pt;
          line-height: 1.6;
          text-align: justify;
        }
        
        .skills-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16pt;
        }
        
        .skills-category {
          font-size: 10pt;
        }
        
        .skills-title {
          font-weight: bold;
          margin-bottom: 4pt;
        }
        
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      </style>
    </head>
    <body>
      <div class="resume">
        <!-- Header -->
        <div class="header">
          <div class="name">
            ${personalInfo?.firstName || personalInfo?.lastName
              ? `${personalInfo.firstName || ""} ${personalInfo.lastName || ""}`.trim()
              : "Your Name"
            }
          </div>
          <div class="job-title">${personalInfo?.jobTitle || "Job Title"}</div>
          <div class="contact">
            ${[personalInfo?.email, personalInfo?.phone, personalInfo?.address].filter(Boolean).join(" • ")}
          </div>
        </div>

        <!-- Professional Summary -->
        ${personalInfo?.summary ? `
          <div class="section">
            <div class="section-title">Professional Summary</div>
            <div class="summary">${personalInfo.summary}</div>
          </div>
        ` : ""}

        <!-- Work Experience -->
        ${experiences.length > 0 ? `
          <div class="section">
            <div class="section-title">Work Experience</div>
            ${experiences.map(exp => `
              <div class="experience-item">
                <div class="item-header">
                  <div>
                    <div class="item-title">${exp.title || "Job Title"}</div>
                    <div class="item-company">${exp.company || "Company"}</div>
                  </div>
                  <div class="item-date">
                    ${formatDate(exp.startDate || "")} - ${exp.current ? "Present" : formatDate(exp.endDate || "")}
                  </div>
                </div>
                ${exp.description ? `
                  <div class="item-description">
                    ${exp.description.split('\n').map((line: string) => `<div>${line}</div>`).join('')}
                  </div>
                ` : ""}
              </div>
            `).join('')}
          </div>
        ` : ""}

        <!-- Education -->
        ${educations.length > 0 ? `
          <div class="section">
            <div class="section-title">Education</div>
            ${educations.map(edu => `
              <div class="education-item">
                <div class="item-header">
                  <div>
                    <div class="item-title">
                      ${edu.degree && edu.major
                        ? `${edu.degree} in ${edu.major}`
                        : edu.degree || edu.major || "Degree"
                      }
                    </div>
                    <div class="item-company">${edu.university || "University"}</div>
                  </div>
                  <div class="item-date">
                    ${formatDate(edu.startDate || "")} - ${formatDate(edu.endDate || "")}
                  </div>
                </div>
                ${edu.description ? `
                  <div class="item-description">${edu.description}</div>
                ` : ""}
              </div>
            `).join('')}
          </div>
        ` : ""}

        <!-- Skills -->
        ${skills && (skills.technical?.length > 0 || skills.languages?.length > 0) ? `
          <div class="section">
            <div class="section-title">Skills</div>
            <div class="skills-grid">
              ${skills.technical?.length > 0 ? `
                <div class="skills-category">
                  <div class="skills-title">Technical Skills</div>
                  <div>${skills.technical?.join(", ")}</div>
                </div>
              ` : ""}
              ${skills.languages?.length > 0 ? `
                <div class="skills-category">
                  <div class="skills-title">Languages</div>
                  <div>${skills.languages?.map((lang: any) => `${lang.language} (${lang.proficiency})`).join(", ")}</div>
                </div>
              ` : ""}
            </div>
          </div>
        ` : ""}
      </div>
      
      <script>
        window.onload = function() {
          window.print();
        }
      </script>
    </body>
    </html>
  `;

  // Open in new window for printing/saving
  const printWindow = window.open("", "_blank");
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
  } else {
    throw new Error("Unable to open print window. Please check your popup blocker settings.");
  }
}
