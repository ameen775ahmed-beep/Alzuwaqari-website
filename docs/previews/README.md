# معاينة موقع الزوقري — 2027-01-01

لقطات شاشة فعلية ملتقطة من المتصفح المحلي بعد تحسين الصور، وليست نماذج تصميم.

## لوحات المعاينة
- [الكمبيوتر — 1280px، 16 صفحة](desktop-contact-sheet.jpg)
- [الهاتف — 390px، 16 صفحة](mobile-contact-sheet.jpg)

## اللقطات الفردية
- `desktop/`: 16 لقطة JPG كاملة.
- `mobile/`: 16 لقطة JPG كاملة.

## مقاسات الاختبار
تم تشغيل الصفحات الـ16 على عروض 390px و430px و768px و1280px و1440px، أي 80 تشغيلًا. النتائج التفصيلية في [test-results.json](test-results.json).

- جميع الصفحات HTTP 200.
- أخطاء JavaScript: صفر.
- طلبات فاشلة: صفر.
- صور مكسورة: صفر.
- تجاوز أفقي: صفر.
- اختبار قائمة الهاتف: فتح وإغلاق ناجح.
- الروابط الداخلية ومراجع الصور والخطوط: لا توجد مسارات محلية مفقودة.

Latest update (2027-01-01): all 16 desktop and 16 mobile full-page captures, plus both contact sheets, were regenerated after integrating the original flight JPEG and gold contact sprite and correcting the 14 malformed background-image attributes.
