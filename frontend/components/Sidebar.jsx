"use client";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Sparkles, Pencil, Settings, Plus, Minus, Trash2, X, RefreshCcw } from "lucide-react";
import { useState, useRef } from "react";
import { useResume } from "./resumeContext";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { format } from "date-fns";
import { Calendar } from "./ui/calendar";
import {sections } from "@/lib/sidebarSections";
import LayoutSection from "./LayoutSection";

const formatDateRange = (start, end) => {
  if (!start && !end) return "";
  const startStr = start ? format(new Date(start), "MMM yyyy") : "";
  const endStr = end ? format(new Date(end), "MMM yyyy") : "Present";
  return `${startStr} – ${endStr}`;
};

export default function SidebarEditor() {
  const [openItem, setOpenItem] = useState(null);
  const { resume, setResume } = useResume();
  const [formData, setFormData] = useState({});
  const [editIndex, setEditIndex] = useState(null);
  const [formOpenSection, setFormOpenSection] = useState(null);
  const [editIndexMap, setEditIndexMap] = useState({});

  const toggleItem = (index) => {
    if (openItem === index) {
      setOpenItem(null);
      setFormData({});
      setEditIndex(null);
      setFormOpenSection(null);
    } else {
      setOpenItem(index);
      setFormData({});
      setEditIndex(null);
      setFormOpenSection(null);
    }
  };

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (sectionKey) => {
    setResume((prev) => {
      const updated = { ...prev };

      const saveListItem = (listKey, newItem) => {
        const idx = editIndexMap[sectionKey];
        if (idx != null && Number.isInteger(idx)) {
          const list = [...(updated[listKey] || [])];
          list[idx] = newItem;
          updated[listKey] = list;
        } else {
          updated[listKey] = [...(updated[listKey] || []), newItem];
        }
      };

      switch (sectionKey) {
        case "jobTitle":
          updated.targetJobTitle = formData.jobTitle || "";
          break;

        case "personalInfo":
          updated.personalInfo = { ...updated.personalInfo, ...formData, };
          break;

        case "summary":
          updated.professionalSummary = formData.summary || "";
          break;

        case "experience":
          saveListItem("workExperience", {
            company: formData.company || "",
            role: formData.role || "",
            address: formData.address || "",
            start: formData.start || "",
            end: formData.end || "",
            dateRange: formatDateRange(formData.start, formData.end),
            responsibilities: formData.expDescription
              ? formData.expDescription
                .split(".")
                .map((item) => item.trim())
                .filter(Boolean)
              : [],
          });
          break;

        case "education":
          saveListItem("education", {
            institution: formData.college || "",
            degree: formData.degree || "",
            stream: formData.stream || "",
            start: formData.start || "",
            end: formData.end || "",
            dateRange: formatDateRange(formData.start, formData.end),
          });
          break

        case "skills":
          updated.skills = formData.skills
            ? formData.skills.split(",").map((s) => s.trim())
            : [];
          break;

        case "projects":
          saveListItem("projects", {
            title: formData.title || "",
            description: formData.description || "",
          });
          break;

        case "certifications":
          saveListItem("certifications", {
            certification: formData.certification || "",
            issuer: formData.issuer || "",
            year: formData.year || "",
          });
          break;

        case "socialMedia":
          updated.personalInfo = { ...updated.personalInfo, ...formData };
          break;

        case "volunteer":
          saveListItem("volunteerExperience", {
            organization: formData.organization || "",
            role: formData.role || "",
            start: formData.start || "",
            end: formData.end || "",
            dateRange: formatDateRange(formData.start, formData.end),
            description: formData.description || "",
          });
          break;
      }
      return updated;
    });

    setOpenItem(null);
    setFormData({});
    setEditIndex(null);
    setFormOpenSection(null);
    setEditIndexMap((prev) => ({ ...prev, [sectionKey]: null }));
  };

  const handleEdit = (sectionKey, index) => {
    setEditIndex(index);
    setFormOpenSection(sectionKey);

    setEditIndexMap(prev => ({ ...prev, [sectionKey]: index }));
    const item = resumeMap(sectionKey)[index];
    if (sectionKey === "experience") {
      setFormData({
        ...item,
        expDescription: Array.isArray(item?.responsibilities)
          ? item.responsibilities.join(". ")
          : (item?.expDescription || "")
      });
    } else {
      setFormData(item);
    }
  };

  const handleDelete = (sectionKey, index) => {
    setResume((prev) => {
      const updated = { ...prev };
      const listKey = sectionKeyMap(sectionKey);
      const list = [...(updated[listKey] || [])];
      updated[listKey] = list.filter((_, i) => i !== index);
      return updated;
    });
  };

  const removeSkill = (index) => {
    setResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  // Map section key to resume state property
  const sectionKeyMap = (key) => {
    switch (key) {
      case "experience": return "workExperience";
      case "education": return "education";
      case "projects": return "projects";
      case "certifications": return "certifications";
      case "volunteer": return "volunteerExperience";
      default: return key;
    }
  };

  const resumeMap = (key) => {
    const map = {
      experience: resume.workExperience || [],
      education: resume.education || [],
      projects: resume.projects || [],
      certifications: resume.certifications || [],
      volunteer: resume.volunteerExperience || [],
    };
    return map[key] || [];
  };

  return (
    <div className="border-r w-full  h-full">
      <Tabs defaultValue="editor" className="w-full">
        <TabsList className="grid grid-cols-3 py-4  text-sm">
          <TabsTrigger value="ai-review" className="flex text-gray-700 cursor-pointer font-semibold gap-2 p-2 items-center">
            <Sparkles className="w-4 h-4 text-purple-500" /><span>AI Review</span>
          </TabsTrigger>
          <TabsTrigger value="editor" className="flex text-gray-700 cursor-pointer font-semibold gap-2 p-2 items-center">
            <Pencil className="w-4 h-4 text-purple-500" /><span>Editor</span>
          </TabsTrigger>
          <TabsTrigger value="layout" className="flex text-gray-700 cursor-pointer font-semibold gap-2 p-2 items-center">
            <Settings className="w-4 h-4 text-purple-500" /><span>Layout & Style</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="editor" className="space-y-4 mt-4">
          {sections.map((sec, idx) => {
            const isOpen = openItem === idx;
            return (
              <div key={idx} className="border  overflow-hidden my-0">
                <div
                  onClick={() => toggleItem(idx)}
                  className="flex gap-4 items-center justify-between px-4 py-4 cursor-pointer"
                >
                  <div className="flex gap-4 items-center">
                    {isOpen ? (
                      <Minus size={16} className="border border-gray-600 text-gray-700 rounded-md w-6 h-6" />
                    ) : (
                      <Plus size={16} className="border border-gray-600 text-gray-700 rounded-md w-6 h-6" />
                    )}
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{sec.title}</span>
                    </div>
                  </div>
                  {sec.ai && (
                    <span className="bg-gray-300 text-purple-700 px-2 py-1 text-xs rounded-full flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-purple-700" />
                      <span className="text-black font-bold">AI</span>
                    </span>
                  )}
                </div>

                {isOpen && (
                  <div className="px-4 py-2 space-y-2">
                    {/* Hide list if editing */}
                    {formOpenSection !== sec.key &&
                      sec.key !== "skills" &&
                      ["experience", "education", "projects", "certifications", "volunteer"].includes(sec.key) &&
                      resumeMap(sec.key).map((item, index) => (
                        <div key={index} className="flex shadow-2xl rounded-xl justify-between items-center border p-2 mt-2">
                          <div className="text-sm">
                            {sec.key === "experience" &&
                              <div className="p-4">
                                <p className="text-black font-bold mt-2">{item.role}</p>
                                <span className="text-gray-500 mt-2">{item.company}, {item.address}</span>
                                <p className="mt-2">{item.dateRange}</p>
                              </div>
                            }
                            {sec.key === "education" &&
                              <div className="p-4">
                                <p className="text-black font-bold mt-2">{item.degree}</p>
                                <span className="text-gray-500 mt-2">{item.institution}</span>
                                <p className="mt-2">{item.dateRange}</p>
                              </div>
                            }
                            {sec.key === "projects" &&
                              <div className="p-4">
                                <p className="text-black font-bold mt-2">{item.title}</p>
                              </div>
                            }
                            {sec.key === "certifications" && item.certification}
                            {sec.key === "volunteer" &&
                              <div className="p-4">
                                <p className="text-black font-bold mt-2">{item.role}</p>
                                <span className="text-gray-500 mt-2">{item.organization}</span>
                                <p className="mt-2">{item.dateRange}</p>
                              </div>
                            }
                          </div>
                          <div className="flex gap-2">
                            <Button className="cursor-pointer" variant="outline" onClick={() => handleEdit(sec.key, index)}><Pencil className="w-4 h-4" /></Button>
                            <Button className="cursor-pointer" variant="destructive" onClick={() => handleDelete(sec.key, index)}><Trash2 className="w-4 h-4" /></Button>
                          </div>
                        </div>
                      ))}

                    {/* Skills Pills */}
                    {sec.key === "skills" && (
                      <div className="flex flex-wrap gap-2">
                        {resume.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="bg-gray-200 text-sm px-3 py-1 rounded-full flex items-center gap-2"
                          >
                            {skill}
                            <X
                              size={14}
                              className="cursor-pointer"
                              onClick={() => removeSkill(index)}
                            />
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Show form if adding new or editing */}
                    {(formOpenSection === sec.key || resumeMap(sec.key).length === 0 || sec.key === "skills") && (
                      <div className="space-y-3">
                        {sec.fields.map((f, i) => (
                          <div key={i}>
                            <label className="text-sm font-medium">{f.label}</label>
                            {f.type === "textarea" ? (
                              <Textarea value={formData[f.name] || ""} onChange={(e) => handleChange(f.name, e.target.value)} className="mt-1" />
                            ) : f.type === "date" ? (
                              <Popover>
                                <PopoverTrigger asChild>
                                  <Button variant="outline" className="w-full justify-start text-left font-normal mt-1">
                                    {formData[f.name] ? format(new Date(formData[f.name]), "MMM yyyy") : "Pick a date"}
                                  </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                  <Calendar
                                    mode="single"
                                    selected={formData[f.name] ? new Date(formData[f.name]) : undefined}
                                    onSelect={(date) => handleChange(f.name, date ? date.toISOString() : "")}
                                    initialFocus
                                  />
                                </PopoverContent>
                              </Popover>
                            ) : (
                              <Input value={formData[f.name] || ""} onChange={(e) => handleChange(f.name, e.target.value)} className="mt-1" />
                            )}
                          </div>
                        ))}
                        <Button onClick={() => handleSave(sec.key)} className="w-full">
                          {editIndexMap[sec.key] != null ? "Update" : "Save"}
                        </Button>
                      </div>
                    )}

                    {/* Add button for new items */}
                    {formOpenSection !== sec.key &&
                      sec.key !== "skills" &&
                      resumeMap(sec.key).length > 0 && (
                        <Button onClick={() => { setFormOpenSection(sec.key); setFormData({}); setEditIndex(null); }} className="w-full mt-2">
                          Add {sec.title}
                        </Button>
                      )}
                  </div>
                )}

              </div>
            );
          })}
        </TabsContent>

        <TabsContent value="ai-review">
          {/* implement the ai review here */}
          <div className="mt-6 px-4">
            <h3 className="text-lg font-bold mb-3">AI Review</h3>
            <div className="space-y-4">
              {resume?.aiReview?.map((review, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg border p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-sm text-purple-700">
                      {review.section}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 mt-2">
                    {review.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="layout">
          <LayoutSection />
        </TabsContent>

      </Tabs>
    </div>
  );
}
