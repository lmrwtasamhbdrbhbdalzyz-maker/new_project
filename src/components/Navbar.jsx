import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-purple-50/80 backdrop-blur-md py-4 px-8 border-b border-purple-100 sticky top-0 z-50" dir="rtl">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* اسم مس/ مروةاسامه واضح وبنفسجي غامق ملكي */}
        <div className="text-2xl font-black text-purple-900 tracking-wide">
مس/مروة اسامه        </div>

        {/* الروابط واضحة بنشاط */}
        <div className="flex items-center gap-6 font-extrabold text-purple-700 text-base">
          <Link href="/" className="hover:text-fuchsia-600 hover:bg-white px-4 py-2 rounded-xl transition-all shadow-sm">
            الرئيسية
          </Link>
          <Link href="/courses" className="hover:text-fuchsia-600 hover:bg-white px-4 py-2 rounded-xl transition-all shadow-sm">
            الكورسات
          </Link>
        </div>
      </div>
    </nav>
  );
}
