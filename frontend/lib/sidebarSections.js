export const sections = [
  { title: "Target Job Title", key: "jobTitle", ai: false, fields: [{ label: "Job Title", name: "jobTitle" }] },
  {
    title: "Personal Info",
    key: "personalInfo",
    ai: false,
    fields: [
      { label: "Full Name", name: "name" },
      { label: "Email", name: "email" },
      { label: "Phone", name: "phone" },
      { label: "Address", name: "address" },
    ],
  },
  { title: "Summary", key: "summary", ai: false, fields: [{ label: "Summary", name: "summary", type: "textarea" }] },
  {
    title: "Work Experience",
    key: "experience",
    ai: false,
    fields: [
      { label: "Company", name: "company" },
      { label: "Role", name: "role" },
      { label: "Address", name: "address" },
      {
        label: "Start Date", name: "start", type: "date"
      },
      {
        label: "End Date", name: "end", type: "date"
      },
      { label: "Description", name: "expDescription", type: "textarea" },
    ],
  },
  {
    title: "Volunteer Experience",
    key: "volunteer",
    ai: false,
    fields: [
      { label: "Organization", name: "organization" },
      { label: "Role", name: "role" },
      {
        label: "Start Date", name: "start", type: "date"
      },
      {
        label: "End Date", name: "end", type: "date"
      },
      { label: "Description", name: "description", type: "textarea" },
    ],
  },
  {
    title: "Education",
    key: "education",
    ai: false,
    fields: [
      { label: "School/College", name: "college" },
      { label: "Degree", name: "degree" },
      { label: "Stream", name: "stream" },
      {
        label: "Start Date", name: "start", type: "date"
      },
      {
        label: "End Date", name: "end", type: "date"
      }
    ],
  },
  { title: "Skills", key: "skills", ai: false, fields: [{ label: "Skills (comma separated)", name: "skills" }] },
  {
    title: "Projects",
    key: "projects",
    ai: false,
    fields: [
      { label: "Project Title", name: "title" },
      { label: "Description", name: "description", type: "textarea" },
    ],
  },
  {
    title: "Certifications",
    key: "certifications",
    ai: false,
    fields: [
      { label: "Certification", name: "certification" },
      { label: "Issuer", name: "issuer" },
      { label: "Year", name: "year" },
    ]
  },

  {
    title: "Social Media & Links",
    key: "socialMedia",
    ai: false,
    fields: [
      { label: "LinkedIn", name: "linkedin" },
      { label: "GitHub", name: "github" },
      { label: "Portfolio", name: "portfolio" },
    ],
  },

];

export const colors = ['#2563EB', '#059669', '#8B5CF6', '#DC2626', '#374151']
export const fonts = [
  { name: 'Inter', family: 'Inter, sans-serif' },
  { name: 'Lato', family: 'Lato, sans-serif' },
  { name: 'Arial', family: 'Arial, sans-serif' },
  { name: 'Calibri', family: 'Calibri, sans-serif' },
  { name: 'Times New Roman', family: 'Times New Roman, sans-serif' },
  { name: 'Playfair Display', family: '"Playfair Display", serif' }
]