import { useState, useEffect, useRef } from 'react';
import {
  X,
  ClipboardList,
  ChevronDown,
  Bold,
  Italic,
  Underline,
  List,
  RemoveFormatting,
  Plus,
  Upload,
  Link2,
  HardDrive,
  FileText,
  Presentation,
  Table,
  PenTool,
  FileQuestion,
  Users,
  Check,
  Calendar,
  Clock,
  Info,
  Trash2,
  CheckCircle2,
  Award,
  PlaySquare
} from 'lucide-react';

// Mock Data for Classes, Students, and Topics
const MOCK_CLASSES = [
  { id: 'cs101', name: 'CS 101 - Intro to Computer Science', section: 'Section A' },
  { id: 'cs202', name: 'CS 202 - Data Structures & Algorithms', section: 'Fall Term' },
  { id: 'web301', name: 'WEB 301 - Modern Frontend Architecture', section: 'Morning Lab' }
];

const MOCK_STUDENTS = [
  { id: 's1', name: 'Aung Kyaw', email: 'aung.kyaw@edu.example.com', avatar: 'AK', color: 'bg-blue-600' },
  { id: 's2', name: 'Maya Lin', email: 'maya.lin@edu.example.com', avatar: 'ML', color: 'bg-emerald-600' },
  { id: 's3', name: 'Liam Chen', email: 'liam.chen@edu.example.com', avatar: 'LC', color: 'bg-purple-600' },
  { id: 's4', name: 'Sofia Rodriguez', email: 'sofia.r@edu.example.com', avatar: 'SR', color: 'bg-amber-600' },
  { id: 's5', name: 'Noah Patel', email: 'noah.p@edu.example.com', avatar: 'NP', color: 'bg-rose-600' }
];

const INITIAL_TOPICS = [
  'Week 1: Foundations',
  'Algorithms & Complexity',
  'Hands-on Labs',
  'Capstone Projects'
];

const PERMISSION_OPTIONS = [
  { value: 'view', label: 'Students can view file' },
  { value: 'edit', label: 'Students can edit file' },
  { value: 'copy', label: 'Make a copy for each student' }
];

export default function AssignmentForm() {
  
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#3c4043] font-sans antialiased flex flex-col">
      {/* Top Action Bar (Google Classroom Header) */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#dadce0] px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Close Icon + Assignment Badge & Title */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => alert('Closed editor (draft preserved)')}
            title="Close"
            className="p-2 rounded-full text-[#5f6368] hover:bg-[#f1f3f4] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
            <h1 className="text-lg sm:text-[22px] font-normal text-[#3c4043] tracking-tight">
              Assignment
            </h1>
          </div>
        </div>

        {/* Right: Auto-save status + Split Assign Primary Button */}
        <div className="flex items-center gap-3 sm:gap-5">
          <span className="text-xs sm:text-sm text-[#5f6368] hidden xs:inline-block select-none">
            
          </span>

          {/* Split Button Container */}
          <div className="relative inline-flex rounded-md shadow-xs" >
            <button
              type="button"
              
              className={`px-5 py-2 text-sm font-medium rounded-l-md transition-colors flex items-center gap-2 bg-[#e8eaed] text-[#80868b] cursor-not-allowed`}
            >
              Assign
            </button>
            <button
              type="button"
              
              
              aria-label="More assign options"
              className={`px-2.5 py-2 rounded-r-md border-l transition-colors text-[#80868b] border-[#dadce0] cursor-not-allowed bg-[#e8eaed] text-[#80868b] border-[#dadce0] cursor-not-allowed`}
            >
              <ChevronDown className="w-4 h-4" />
            </button>

           
          </div>
        </div>
      </header>

      {/* Main Two-Column Responsive Layout */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12">
     
       
      </main>

    </div>
  );
}
