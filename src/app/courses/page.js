import React from 'react';
import Navbar from '../../components/Navbar';
import CourseCard from '../../components/CourseCard';

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-purple-50/50" dir="rtl">
      {/* شريط التنقل العلوي */}
      <Navbar />
      
      <main className="max-w-6xl mx-auto pt-12 px-6 flex flex-col items-center">
        {/* عنوان الصفحة بنفسجي وواضح */}
        <h1 className="text-3xl font-extrabold text-purple-950 mb-12 flex items-center gap-2">
          ✨ كورساتي التعليمية ✨
        </h1>

        {/* عرض الكارت البنفسجي الواضح */}
        <div className="w-full flex justify-center pb-12">
          <CourseCard />
        </div>
      </main>
    </div>
  );
}