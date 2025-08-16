'use client'
import React, { useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import { useResume } from './resumeContext'
import jsPDF from 'jspdf'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Download, EyeIcon, FileCheck, MinusIcon, PlusIcon } from 'lucide-react'
import { ClassicLayout } from './ClassicTemplate'
import { format } from 'date-fns'

export default function ResumePreview() {
    const { resume, setResume } = useResume()
    const ref = useRef()
    const [zoom, setZoom] = useState(1) //zoom state

    const previewStyles = {
        fontFamily: resume.font,
        '--primary-color': resume.primaryColor,
        transform: `scale(${zoom})`,
        transformOrigin: 'top center',
        transition: 'transform 0.3s ease-in-out'
    }

    //function for exporting resume into pdf
    // async function exportPDF() {
    //     if (!ref.current) {
    //         console.error("Resume content not found for export.");
    //         return;
    //     }

    //     // Fix colors for html2canvas
    //     const elements = ref.current.querySelectorAll("*");
    //     elements.forEach(el => {
    //         const color = getComputedStyle(el).color;
    //         if (color.includes("lab(")) {
    //             el.style.color = "#000000"; // fallback to black or any safe color
    //         }
    //         const bgColor = getComputedStyle(el).backgroundColor;
    //         if (bgColor.includes("lab(")) {
    //             el.style.backgroundColor = "#ffffff"; // fallback to white or safe bg color
    //         }
    //     });

    //     const canvas = await html2canvas(ref.current, { scale: 2, useCORS: true })
    //     const imgData = canvas.toDataURL('image/png')
    //     const pdf = new jsPDF('p', 'pt', 'a4')
    //     const pdfWidth = pdf.internal.pageSize.getWidth()
    //     const pdfHeight = (canvas.height * pdfWidth) / canvas.width
    //     pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    //     pdf.save('resume.pdf')
    // }

    function handleZoomIn() {
        setZoom(prev => Math.min(prev + 0.1, 2)) // limit max zoom
    }

    function handleZoomOut() {
        setZoom(prev => Math.max(prev - 0.1, 0.5)) // limit min zoom
    }

    function formatDateRange(start, end) {
        if (!start) return ""
        const formattedStart = format(new Date(start), "MMM yyyy")
        const formattedEnd = end ? format(new Date(end), "MMM yyyy") : "Present"
        return `${formattedStart} – ${formattedEnd}`
    }

    return (
        <div className={`w-full  max-w-[720px] min-h-screen resume-preview ${resume.template}-template`}
            style={previewStyles}>
            <div className=' bg-gray-100 pb-4 min-h-screen'>
                <Tabs defaultValue="pdf-preview" >
                    <div className='flex justify-between border-b pb-2'>
                        <TabsList className="grid grid-cols-2 gap-2 text-sm">
                            <TabsTrigger value="suggested" className="flex text-gray-700 cursor-pointer font-semibold gap-2 p-2 items-center">
                                <FileCheck className="w-4 h-4" />
                                <span>Suggested Edits</span>
                            </TabsTrigger>
                            <TabsTrigger value="pdf-preview" className="flex border-2 bg-purple-100 rounded-lg p-2 border-purple-500 text-gray-700 cursor-pointer font-semibold gap-2 items-center">
                                <EyeIcon className="w-4 h-4 text-purple-500" />
                                <span className='font-semibold'>PDF Preview</span>
                            </TabsTrigger>
                        </TabsList>
                        <div className='flex items-center self-end-safe border-2 border-gray-500 cursor-pointer rounded-lg gap-2 p-2'>
                            <span className='text-sm font-semibold'>Resume Score</span>
                            <span className='bg-green-500  text-white font-semibold px-2 py-0.5 text-xs rounded-md'>{resume?.score ?? 0}</span>
                        </div>
                    </div>
                    <TabsContent value="pdf-preview">
                        <div>
                            <div className='w-full flex gap-4 justify-end my-2'>
                                {/* resume download button */}
                                {/* <button
                                    onClick={exportPDF}
                                    className="bg-black cursor-pointer text-sm text-white px-4 py-2 rounded-lg flex items-center gap-2"
                                >
                                    <Download className="w-4 h-4" />
                                    Download
                                </button> */}
                                <div className=' bg-black flex w-fit px-6 py-2.5 text-white gap-2 rounded-lg'>
                                    <span
                                        className='w-1/2 cursor-pointer'
                                        onClick={handleZoomOut}
                                    >
                                        <MinusIcon className="w-4 h-4" />
                                    </span>
                                    <span
                                        className='w-1/2 cursor-pointer'
                                        onClick={handleZoomIn}
                                    >
                                        <PlusIcon className="w-4 h-4" />
                                    </span>
                                </div>
                            </div>
                            {resume.template === 'modern' && (
                                <div ref={ref} className="resume-paper  w-full" style={{ minHeight: '80vh', maxWidth: '720px' }}>
                                    <div className="text-center">
                                        <h1 className="text-2xl font-serifNice" style={{ color: 'var(--primary-color)' }}>{resume?.personalInfo?.name}</h1>
                                        <div
                                            className="text-sm text-gray-600 mt-1"
                                            style={{ color: 'var(--primary-color)' }}
                                        >
                                            {[
                                                resume?.targetJobTitle?.trim(),
                                                resume?.personalInfo?.address?.trim(),
                                                resume?.personalInfo?.phone?.trim(),
                                                resume?.personalInfo?.email?.trim(),
                                            ]
                                                .filter(val => val && val.length > 0) // removes null, undefined, "", " "
                                                .join(" | ")}
                                        </div>
                                        {resume?.personalInfo?.linkedin && (
                                            <a
                                                href={resume.personalInfo.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-600 hover:underline mx-2"
                                            >
                                                LinkedIn
                                            </a>
                                        )}
                                        {resume?.personalInfo?.github && (
                                            <a
                                                href={resume.personalInfo.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-600 hover:underline mx-2"
                                            >
                                                GitHub
                                            </a>
                                        )}
                                        {resume?.personalInfo?.portfolio && (
                                            <a
                                                href={resume.personalInfo.portfolio}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-600 hover:underline mx-2"
                                            >
                                                Portfolio
                                            </a>
                                        )}
                                    </div>
                                    {/* Only render HR if personal info block has data */}
                                    {(
                                        resume?.personalInfo?.name?.trim() ||
                                        resume?.targetJobTitle?.trim() ||
                                        resume?.personalInfo?.address?.trim() ||
                                        resume?.personalInfo?.phone?.trim() ||
                                        resume?.personalInfo?.email?.trim() ||
                                        resume?.personalInfo?.github?.trim() ||
                                        resume?.personalInfo?.linkedin?.trim() ||
                                        resume?.personalInfo?.portfolio?.trim()
                                    ) && <hr className="my-4" />}
                                    {/* SUMMARY */}
                                    {resume?.professionalSummary?.trim() && (
                                        <>
                                            <section>
                                                <h3 className="font-semibold text-sm">Summary</h3>
                                                <p className="text-sm text-gray-700 mt-2">{resume.professionalSummary}</p>
                                            </section>
                                            <hr className="my-4" />
                                        </>
                                    )}

                                    <div className="mt-4 space-y-6">
                                        {resume.workExperience?.length > 0 &&
                                            resume.workExperience.some(w =>
                                                w.company || w.role || w.address || w.start || w.end || (w.responsibilities && w.responsibilities.length > 0)
                                            ) && (
                                                <>
                                                    <div>
                                                        <h4 className="font-semibold text-sm">Work Experience</h4>
                                                        {resume?.workExperience?.map((w, i) => (
                                                            <div key={i} className="mt-2">
                                                                <div className="flex justify-between">
                                                                    <div className="font-medium">{w.company}</div>
                                                                    <div className="text-sm text-gray-600">{w.address}</div>
                                                                </div>
                                                                <div className="text-sm text-gray-700 flex justify-between items-center">
                                                                    <span>{w.role}</span>
                                                                    <span>{formatDateRange(w.start, w.end)}</span>
                                                                </div>
                                                                <ul className="list-disc ml-5 text-sm text-gray-700 mt-1">
                                                                    {Array.isArray(w.responsibilities)
                                                                        ? w.responsibilities.map((resp, idx) => (
                                                                            <li key={idx} className="list-disc ml-6">
                                                                                {resp}
                                                                            </li>
                                                                        ))
                                                                        : typeof w.responsibilities === "string" &&
                                                                        w.responsibilities
                                                                            .split(".")
                                                                            .map((resp, idx) =>
                                                                                resp.trim() ? (
                                                                                    <li key={idx} className="list-disc ml-6">
                                                                                        {resp.trim()}
                                                                                    </li>
                                                                                ) : null
                                                                            )}
                                                                </ul>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <hr className="my-4" />
                                                </>
                                            )
                                        }

                                        {/* EDUCATION */}
                                        {resume.education?.length > 0 &&
                                            resume.education.some(ed =>
                                                ed.institution || ed.degree || ed.stream || ed.start || ed.end)
                                            && (
                                                <>
                                                    <div>
                                                        <h4 className="font-semibold text-sm">Education</h4>
                                                        {resume.education.map((ed, i) => (
                                                            <div key={i} className="mt-2">
                                                                <div className="text-sm text-gray-700 flex justify-between items-center">
                                                                    <span className="font-bold text-black">{ed.institution}</span>
                                                                    <span className="text-sm text-gray-500">{formatDateRange(ed.start, ed.end)}</span>
                                                                </div>
                                                                <div className="text-sm text-gray-700">{ed.degree} - {ed.stream}</div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <hr className="my-4" />
                                                </>
                                            )}
                                        {/* SKILLS */}
                                        {resume?.skills?.length > 0 && (
                                            <>
                                                <div>
                                                    <h4 className="font-semibold text-sm">Skills</h4>
                                                    <div className="flex flex-wrap gap-2 mt-2">
                                                        {resume.skills.map((skill, i) => <div key={i} className="px-2 py-1 bg-gray-100 rounded text-sm">{skill}</div>)}
                                                    </div>
                                                </div>
                                                <hr className="my-4" />
                                            </>
                                        )}

                                        {/* PROJECTS */}
                                        <div className="mb-4">
                                            {resume?.projects?.length > 0 && (
                                                <>
                                                    <div>
                                                        <h3 className="font-semibold text-base pb-1" style={{ borderColor: 'var(--primary-color)' }}>Projects</h3>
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
                                                    </div>
                                                    <hr className="my-4" />
                                                </>
                                            )
                                            }
                                        </div>

                                        {/* VOLUNTEER EXPERIENCE */}
                                        <div className="mb-4">
                                            {resume?.volunteerExperience?.length > 0 && (
                                                <>
                                                    <div>
                                                        <h3 className="font-semibold text-base pb-1" style={{ borderColor: 'var(--primary-color)' }}>Volunteer Experience</h3>
                                                        {resume.volunteerExperience?.map((vol, i) => (
                                                            <div key={i} className="mt-2">
                                                                <div className="font-medium">{vol.organization}</div>
                                                                <div className="text-sm text-gray-700 flex justify-between items-center">
                                                                    <span>{vol.role}</span>
                                                                    <span>{formatDateRange(vol.start, vol.end)}</span>
                                                                </div>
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
                                                    </div>
                                                    <hr className="my-4" />
                                                </>
                                            )}
                                        </div>

                                        {/* CERTIFICATIONS */}
                                        <div className="mb-4">
                                            {resume?.certifications?.length > 0 && (
                                                <>
                                                    <div>
                                                        <h3 className="font-semibold text-base pb-1" style={{ borderColor: 'var(--primary-color)' }}>Certifications</h3>
                                                        {resume.certifications
                                                            ?.filter(cert => cert.certification.trim() !== "" || cert.issuer.trim() !== "" || cert.year.trim() !== "")
                                                            .map((cert, i) => (
                                                                <div key={i} className="mt-2">
                                                                    <div className='flex justify-between'>
                                                                        <span className="font-bold text-black">
                                                                            {cert.certification}
                                                                            {cert.certification && cert.issuer && " - "}
                                                                            <span className="font-semibold text-gray-600">{cert.issuer}</span>
                                                                        </span>
                                                                        <span className="text-sm text-gray-600">{cert.year}</span>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                    </div>
                                                </>
                                            )}
                                        </div>

                                    </div>
                                </div>
                            )}
                            {resume.template === 'classic' && <ClassicLayout ref={ref} resume={resume} />}
                        </div>
                    </TabsContent>
                    <TabsContent value="suggested">
                        <div className="p-4 space-y-3">
                            {/* Suggested Edits from AI Review */}
                            {resume?.aiReview?.map((review, idx) => (
                                <div key={idx} className="border p-3 rounded">
                                    <h4 className="font-semibold text-sm text-purple-700">{review.section}</h4>
                                    <ul className="list-disc ml-5 mt-2 text-sm text-gray-700">
                                        {review.suggestions.map((s, i) => (
                                            <li key={i}>{s}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                            {!resume?.aiReview?.length && (
                                <p className="text-gray-500 text-sm">No AI suggestions available.</p>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}
