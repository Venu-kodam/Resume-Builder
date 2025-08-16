import { format } from "date-fns";
import { forwardRef } from "react";

function formatDateRange(start, end) {
    if (!start) return ""
    const formattedStart = format(new Date(start), "MMM yyyy")
    const formattedEnd = end ? format(new Date(end), "MMM yyyy") : "Present"
    return `${formattedStart} – ${formattedEnd}`
}

export const ClassicLayout = forwardRef(({ resume }, ref) => (
    <div ref={ref} className="resume-paper w-full px-8 py-6" style={{ minHeight: '80vh', maxWidth: '720px' }}>
        {/* Header */}
        <div className=" pb-3 mb-4" style={{ borderColor: 'var(--primary-color)' }}>
            <h1 className="text-3xl font-bold" style={{ color: 'var(--primary-color)' }}>{resume?.personalInfo?.name}</h1>
            <div className="text-sm mt-1" style={{ color: 'var(--primary-color)' }}>{resume?.targetJobTitle}</div>
            <div className="text-xs" style={{ color: 'var(--primary-color)' }}>
                {[
                    resume?.targetJobTitle?.trim(),
                    resume?.personalInfo?.address?.trim(),
                    resume?.personalInfo?.phone?.trim(),
                    resume?.personalInfo?.email?.trim(),
                ]
                    .filter(val => val && val.length > 0) // removes null, undefined, "", " "
                    .join(" | ")}
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                {resume?.personalInfo?.linkedin && (
                    <a
                        href={resume.personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                    >
                        LinkedIn
                    </a>
                )}
                {resume?.personalInfo?.github && (
                    <a
                        href={resume.personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                    >
                        GitHub
                    </a>
                )}
                {resume?.personalInfo?.portfolio && (
                    <a
                        href={resume.personalInfo.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                    >
                        Portfolio
                    </a>
                )}
            </div>
        </div>

        {/* Summary */}
        {resume?.professionalSummary?.trim() && (
            <section className="mb-4">
                <h3 className="font-semibold text-base border-b-2 pb-1" style={{ borderColor: 'var(--primary-color)' }}>Professional Summary</h3>
                <p className="text-sm mt-2">{resume.professionalSummary}</p>
            </section>
        )}
        {/* Work Experience */}
        <section className="mb-4">
            {resume.workExperience?.length > 0 &&
                resume.workExperience.some(w =>
                    w.company || w.role || w.address || w.start || w.end || (w.responsibilities && w.responsibilities.length > 0)
                ) && (
                    <>
                        <h3 className="font-semibold text-base border-b-2 pb-1" style={{ borderColor: 'var(--primary-color)' }}>Work Experience</h3>
                        {resume?.workExperience?.map((w, i) => (
                            <div key={i} className="mt-2">
                                <div className="font-medium flex justify-between">
                                    <span>{w.company} - {w.role}</span>
                                    <span className="text-sm font-normal text-gray-600">{w.address}</span>
                                </div>
                                <div className="text-xs">{formatDateRange(w.start, w.end)} </div>
                                <ul className="list-disc ml-5 text-sm mt-1">
                                    {w.responsibilities.map((r, ri) => <li key={ri}>{r}</li>)}
                                </ul>
                            </div>
                        ))}
                    </>
                )
            }
        </section>

        {/* Education */}
        {resume.education?.length > 0 &&
            resume.education.some(ed =>
                ed.institution || ed.degree || ed.stream || ed.start || ed.end)
            && (
                <section className="mb-4">
                    <h3 className="font-semibold text-base border-b-2 pb-1" style={{ borderColor: 'var(--primary-color)' }}>Education</h3>
                    {resume.education.map((ed, i) => (
                        <div key={i} className="mt-2">
                            <div className="font-medium">
                                <span>{ed.degree} - </span>
                                <span>{ed.institution}</span>
                            </div>
                            <div className="text-xs">{formatDateRange(ed.start, ed.end)} - {ed.stream} </div>
                        </div>
                    ))}
                </section>
            )}

        {/* Skills */}
        {resume?.skills?.length > 0 && (
            <section>
                <h3 className="font-semibold text-base border-b-2 pb-1" style={{ borderColor: 'var(--primary-color)' }}>Skills</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                    {resume.skills.map((skill, i) => (
                        <span key={i} className="px-2 py-1 rounded border text-xs" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>
                            {skill}
                        </span>
                    ))}
                </div>
            </section>
        )}
        {/* Projects */}
        <div className="mb-4">
            {resume?.projects?.length > 0 && (
                <section className="mt-4">
                    <h3 className="font-semibold text-base border-b-2 pb-1" style={{ borderColor: 'var(--primary-color)' }}>Projects</h3>
                    {resume.projects?.map((proj, i) => (
                        <div key={i} className="mt-2">
                            <div className="font-medium">{proj.title}</div>
                            {proj.description && (
                                <ul className="list-disc ml-5 text-sm mt-1">
                                    {proj.description
                                        .split(/[\n•]/) // split by newlines or bullet symbol if present
                                        .map((point, idx) => point.trim())
                                        .filter(Boolean)
                                        .map((point, idx) => (
                                            <li key={idx}>{point}</li>
                                        ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </section>
            )
            }
        </div>

        {/* Volunteer Experience */}
        <div className="mb-4">
            {resume?.volunteerExperience?.length > 0 &&
                resume.volunteerExperience.some(vol =>
                    vol.organization || vol.role || vol.start || vol.end)
                && (
                    <section className="mt-4">
                        <h3 className="font-semibold text-base border-b-2 pb-1" style={{ borderColor: 'var(--primary-color)' }}>Volunteer Experience</h3>
                        {resume.volunteerExperience?.map((vol, i) => (
                            <div key={i} className="mt-2">
                                <div className="font-medium flex justify-between">
                                    <span>{vol.organization} - {vol.role}</span>
                                </div>
                                <div className="text-xs">{formatDateRange(vol.start, vol.end)}</div>
                                {vol.description && (
                                    <ul className="list-disc ml-5 text-sm mt-1">
                                        {vol.description
                                            .split(/[\n•]/)
                                            .map(point => point.trim())
                                            .filter(Boolean)
                                            .map((point, idx) => (
                                                <li key={idx}>{point}</li>
                                            ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </section>
                )}
        </div>

        {/* Certifications */}
        <div className="mb-4">
            {resume?.certifications?.length > 0 && (
                <section className="mt-4">
                    <h3 className="font-semibold text-base border-b-2 pb-1" style={{ borderColor: 'var(--primary-color)' }}>Certifications</h3>
                    {resume.certifications?.map((cert, i) => (
                        <div key={i} className="mt-2">
                            <div className="font-medium">{cert.name}</div>
                            <div className="text-xs text-gray-500">{cert.issuer} • {cert.year}</div>
                        </div>
                    ))}
                </section>
            )}
        </div>

    </div>
)
);
