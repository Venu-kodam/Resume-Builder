import React from 'react'
const { colors, fonts } = require("@/lib/sidebarSections");
const { useResume } = require("./resumeContext");

const LayoutSection = () => {
    const { resume, setResume } = useResume();

    const selectColor = (color) => {
        setResume({ ...resume, primaryColor: color })
    }

    const selectFont = (font) => {
        setResume({ ...resume, font: font.family })
    }
    return (
        <div>
            <div className="space-y-6 p-4">
                {/* Colors */}
                <div>
                    <h3 className="font-semibold mb-2">Colors</h3>
                    <div className="flex gap-3">
                        {colors.map((color) => (
                            <button
                                key={color}
                                onClick={() => selectColor(color)}
                                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${resume.primaryColor === color ? 'border-blue-500' : 'border-gray-300'
                                    }`}
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>
                </div>

                {/* Fonts */}
                <div>
                    <h3 className="font-semibold mb-2">Fonts</h3>
                    <div className="grid grid-cols-3 gap-3">
                        {fonts.map((font) => (
                            <button
                                key={font.name}
                                onClick={() => selectFont(font)}
                                style={{ fontFamily: font.family }}
                                className={`p-2 border cursor-pointer rounded-lg ${resume.font === font.family ? 'border-blue-500' : 'border-gray-300'
                                    }`}
                            >
                                <div className="font-bold">{font.name}</div>
                                <div className="text-sm">The quick brown fox jumps</div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LayoutSection

