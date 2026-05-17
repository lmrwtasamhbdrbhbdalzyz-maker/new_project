import React from 'react';
import Navbar from '../components/Navbar';

export default function Page() {
  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* شريط التنقل */}
      <Navbar />

      <main className="max-w-4xl mx-auto pt-14 px-6 flex flex-col items-center text-center">
        {/* عنوان ترحيبي بتدرج لوني حماسي يشد العين */}
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 mb-4 tracking-wide animate-pulse">
          ✨ لعيّ تخصصكِ.. واصنعي مستقبلكِ المشرق ✨
        </h1>
        
        <p className="text-gray-800 text-xl font-medium max-w-2xl mb-4">
          اكتشفي متعة بناء تطبيقات الويب واكتبي كودكِ الأول بكل فخر وثقة! 💻🚀
        </p>
        
        {/* العبارة الملهمة الجديدة البديلة بخلفية صفراء مبهجة جداً تشد العين */}
        <p className="text-purple-950 text-base font-bold max-w-2xl mb-10 bg-gradient-to-r from-yellow-300 to-amber-300 px-6 py-3.5 rounded-2xl shadow-md border border-yellow-400">
          "البرمجة ليست مجرد كتابة سطور، بل هي القوة السحرية التي تمكنكِ من تحويل كل فكرة ذكية في خيالكِ إلى حقيقة ملموسة تغير العالم بلمسة من أصابعكِ!" 💡👑🔥
        </p>

        {/* لقطة صورة اللابتوب بإطار بنفسجي نيون جذاب */}
        <div className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl mb-10 border-4 border-fuchsia-400/30">
          <img 
            src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80" 
            alt="برمجة"
            className="w-full h-[360px] object-cover"
          />
        </div>

        {/* زرار بنفسجي فوشيا لامع ينبض بالحيوية */}
        <a 
          href="/courses" 
          className="bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white font-extrabold text-lg px-10 py-4 rounded-2xl shadow-xl shadow-purple-500/20 transition-all transform hover:scale-105 active:scale-95 mb-16"
        >
          ابدئي رحلتكِ وتصفحي الكورسات الآن 🚀
        </a>
      </main>
    </div>
  );
}