'use client'
import React, { useEffect, useRef, useState } from 'react'
import { useResume } from './resumeContext'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CircleCheck, LayoutTemplateIcon, Loader2, Minus, Plus } from 'lucide-react'
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_BASE

function CircleGauge({ value = 80, size = 190, stroke = 10 }) {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        let raf;
        let start = 0;
        const dur = 1000;
        const step = () => {
            start += 16;
            const progress = Math.min(1, start / dur);
            setDisplay(Math.round(progress * value));
            if (progress < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [value]);

    const radius = (size - stroke) / 2;
    const circumference = Math.PI * radius; // half-circle length
    const offset = circumference - (display / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center">
            <svg width={size} height={size / 2} viewBox={`0 0 ${size} ${size / 2}`}>
                {/* Background arc */}
                <path
                    d={`M ${stroke / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - stroke / 2} ${size / 2}`}
                    fill="transparent"
                    stroke="#f3f4f6"
                    strokeWidth={stroke}
                    strokeLinecap="round"
                />
                {/* Foreground arc */}
                <path
                    d={`M ${stroke / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - stroke / 2} ${size / 2}`}
                    fill="transparent"
                    stroke="#22c55e"
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    style={{ transition: 'stroke-dashoffset 800ms ease' }}
                />
                {/* Centered text */}
                <text
                    x="50%"
                    y="60%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="36"
                    fontWeight="bold"
                    fill="#2b165b"
                >
                    {display}
                </text>
                <text
                    x="50%"
                    y="85%"
                    textAnchor="middle"
                    fontSize="14"
                    fill="#6b7280"
                >
                    resume score
                </text>
            </svg>
        </div>
    );
}

const layouts = [
    {
        id: 'modern',
        title: 'Modern',
        desc: 'Clean and professional with a touch of color'
    },
    {
        id: 'classic',
        title: 'Classic',
        desc: 'Traditional layout with elegant typography',
    },
]

export default function RightPanel() {
    const { resume, setResume } = useResume()
    const [loading, setLoading] = useState(false)
    const [openSection, setOpenSection] = useState(null);
    const breakdownRefs = useRef([]);
    const selectLayout = (layoutId) => {
        setResume(prev => ({ ...prev, template: layoutId }))
    }

    const analyzeResume = async () => {
        if (!resume?.id) return;
        try {
            setLoading(true);
            const { data } = await axios.post(`${API_URL}/resumes/${resume.id}/analyze`);
            setResume(prev => ({ ...prev, ...data }));
        } catch (err) {
            // Extract a readable error from backend
            let errorMsg = "An unexpected error occurred";
            if (err.response?.data?.detail) {
                errorMsg = err.response.data.detail; // FastAPI detail
            } else if (err.message) {
                errorMsg = err.message; // Axios / network error
            }
            console.error("Error analyzing resume:", errorMsg);
            alert(`Error: ${errorMsg}`); // You can replace alert with a toast
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Tabs defaultValue="score" className="w-full">
                <TabsList className="border-b grid grid-cols-2 text-sm">
                    <TabsTrigger value="templates" className="flex cursor-pointer gap-2 p-2 font-semibold text-gray-700">
                        <LayoutTemplateIcon className="w-4 h-4" />
                        Templates
                    </TabsTrigger>
                    <TabsTrigger value="score" className="flex cursor-pointer gap-2 p-2 font-semibold text-gray-700">
                        <CircleCheck className="w-4 h-4" />
                        Score
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="templates">
                    <div className="grid grid-cols-1 gap-4 p-4">
                        {layouts.map((layout) => (
                            <div
                                key={layout.id}
                                onClick={() => selectLayout(layout.id)}
                                className={`p-4 border rounded-lg cursor-pointer hover:shadow-md transition ${resume?.template === layout.id ? 'border-blue-500 shadow-md' : 'border-gray-300'
                                    }`}
                            >
                                <div className="h-32 bg-gray-100 font-bold text-2xl mb-2 flex items-center justify-center rounded">
                                    {layout.title} Preview
                                </div>
                                <h4 className="font-bold">{layout.title}</h4>
                                <p className="text-sm text-gray-600">{layout.desc}</p>
                            </div>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="score">
                    <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center">
                        {loading ? <Loader2 className="animate-spin w-10 h-10 text-gray-500" /> :
                            <CircleGauge value={resume?.score ?? 0} />}
                        <button
                            onClick={analyzeResume}
                            className="mt-4 px-4 py-2 bg-purple-600 cursor-pointer text-sm text-white rounded hover:bg-purple-500 transition"
                        >
                            {loading ? 'Analyzing...' : 'Analyze Resume'}
                        </button>
                    </div>

                    <div className="mt-6 space-y-3">
                        {resume?.breakdown?.map((b, i) => {
                            const review = resume?.aiReview?.find(r => r.section === b.title);
                            const isOpen = openSection === i;
                            if (!breakdownRefs.current[i]) {
                                breakdownRefs.current[i] = React.createRef();
                            }

                            return (
                                <div key={i} className="bg-white rounded-lg border">
                                    <div
                                        className="flex items-center justify-between p-4 cursor-pointer"
                                        onClick={() => setOpenSection(isOpen ? null : i)}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`px-3 py-1 rounded text-sm font-bold min-w-[40px] text-center ${b.value < 40 ? 'bg-red-50 text-red-700' :
                                                b.value < 80 ? 'bg-orange-50 text-orange-700' :
                                                    'bg-green-50 text-green-700'}`}>
                                                {b.value}
                                            </div>
                                            <div className="text-gray-800 font-medium">{b.title}</div>
                                        </div>
                                        {isOpen ? <Minus className='w-4 h-4 text-gray-500' /> : <Plus
                                            className={`w-4 h-4 text-gray-500`}
                                        />}
                                    </div>

                                    <div
                                        ref={breakdownRefs.current[i]}
                                        style={{
                                          maxHeight: isOpen ? `${breakdownRefs.current[i]?.current?.scrollHeight || 0}px` : "0px",
                                          opacity: isOpen ? 1 : 0,
                                        }}
                                        className="transition-all duration-300 ease-in-out overflow-hidden"
                                    >
                                        {review && (
                                            <div className="p-4 border-t text-sm text-gray-700 space-y-2">
                                                <p className="font-semibold">Explanation:</p>
                                                <p>{review.explanation}</p>
                                                <p className="font-semibold mt-2">Suggestions:</p>
                                                <ul className="list-disc list-inside">
                                                    {review.suggestions.map((s, idx) => (
                                                        <li key={idx}>{s}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
