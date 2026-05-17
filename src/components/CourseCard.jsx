import React from 'react';

export default function CourseCard() {
  return (
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl border border-purple-100/80 overflow-hidden text-center p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-fuchsia-500/10 hover:-translate-y-1" dir="rtl">
      
      {/* هيدر الكارت بتدرج نيون رائع يشد العين */}
      <div className="rounded-2xl overflow-hidden h-48 mb-5 bg-gradient-to-tr from-purple-600 via-purple-700 to-fuchsia-600 flex flex-col items-center justify-center text-white font-extrabold shadow-md">
        <span className="text-3xl mb-1">💻</span>
        <span className="text-2xl tracking-wide">دورة Next.js</span>
        <span className="text-xs text-purple-200 mt-1 font-normal">المستوى المتقدم للأكواد</span>
      </div>

      {/* شارة اسمكِ المنور بخلفية صفراء فاقعة تشد النظر فوراً */}
      <div className="mb-4">
        <span className="text-xs bg-yellow-300 text-purple-950 px-4 py-1.5 rounded-full font-black shadow-sm tracking-wider">
          👑 المحاضر: مس/مروةاسامة
        </span>
      </div>

      {/* عنوان الكورس وتفاصيله */}
      <h3 className="text-2xl font-black text-gray-900 mb-2">
        تطوير المواقع المتكاملة
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed px-2 mb-6 font-medium">
        رحلتكِ الحقيقية من الصفر تماماً إلى بناء مواقع ذكية، سريعة، ومثالية بالكامل خطوة بخطوة وبدعم مباشر!
      </p>

      {/* زرار التسجيل البنفسجي/الفوشيا الواضح جداً */}
      <button className="w-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-700 hover:to-fuchsia-700 text-white py-4 rounded-xl font-bold transition-all shadow-md active:scale-95">
        🎯 سجل الآن في الدورة فوراً
      </button>
    </div>
  );
}