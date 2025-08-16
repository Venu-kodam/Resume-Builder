"use client"
import ResumeProvider  from '@/components/resumeContext'
import ResumePreview from '@/components/ResumePreview'
import RightPanel from '@/components/RightPanel'
import SidebarEditor from '@/components/Sidebar'
import React, { useState } from 'react'

export default function Home() {
  return (
    <ResumeProvider>
      <div className="flex-1 overflow-hidden" >
        <div className="flex h-[calc(100vh-64px)]">
          <div className="w-[28%] border-r border-gray-200 overflow-auto">
            <SidebarEditor/>
          </div>
          <div className="w-[44%] p-4 overflow-auto bg-gray-50 flex justify-center">
            <ResumePreview />
          </div>
          <div className="w-[28%] border-l border-gray-200 p-4 overflow-auto">
            <RightPanel />
          </div>
        </div>
      </div>
    </ResumeProvider>
  )
}
