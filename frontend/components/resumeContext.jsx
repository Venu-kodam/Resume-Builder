'use client'
import { createResume, getResume, updateResume, analyzeResume } from '@/lib/api'
import React, { createContext, useContext, useState, useEffect } from 'react'

export const ResumeCtx = createContext()

const defaultResume = {
    targetJobTitle: "",
    personalInfo: {},
    professionalSummary: "",
    workExperience: [],
    education: [],
    skills: [],
    projects: [],
    volunteerExperience: [],
    certifications: [],
    socialMedia: [],
    score: 0,
    breakdown: [],
    aiReview: [],
    primaryColor: "black",
    font: "Inter, sans-serif",
    template: "modern"
}

export default function ResumeProvider({ children }) {
    const [openSection, setOpenSection] = useState(null)
    const [template, setTemplate] = useState("modern")
    const [theme, setTheme] = useState({
        primaryColor: "#007ACC",
        fontFamily: "Inter"
    })

    const [resume, setResume] = useState(defaultResume)
    const [resumeId, setResumeId] = useState(null)

    const API_URL = process.env.NEXT_PUBLIC_API_BASE

    function toggleSection(key) {
        setOpenSection(prev => prev === key ? null : key)
    }
    // Initialize resume
    useEffect(() => {
        async function initResume() {
            try {
                const savedId = localStorage.getItem("resumeId")
                if (savedId) {
                    const data = await getResume(savedId)
                    setResume({ ...defaultResume, ...data }) // merge to ensure all keys exist
                    setResumeId(savedId)
                } else {
                    const newResume = await createResume(defaultResume)
                    setResume(newResume)
                    setResumeId(newResume.id)
                    localStorage.setItem("resumeId", newResume.id)
                }
            } catch (error) {
                console.error("Error initializing resume", error)
            }
        }
        initResume()
    }, [])

    // Auto-save when resume changes
    useEffect(() => {
        if (resume && resumeId) {
            updateResume(resumeId, resume).catch(console.error)
        }
    }, [resume])

    // backend analysis and store results
    async function runAnalysis() {
        if (!resumeId) return
        try {
            const analyzed = await analyzeResume(resumeId)
            setResume(prev => ({ ...prev, ...analyzed }))
        } catch (e) {
            console.error('Analyze error', e)
        }
    }

    return (
        <ResumeCtx.Provider value={{ resume, setResume,runAnalysis,resumeId, openSection, toggleSection, template, setTemplate, theme, setTheme }}>
            {children}
        </ResumeCtx.Provider>
    )
}

export function useResume() {
    return useContext(ResumeCtx)
}
