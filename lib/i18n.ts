import type { Lang } from './model';
const en = {
 home:'Home',about:'About',products:'Products',offers:'Offers',services:'Services',contact:'Contact',
 welcome:'Welcome to Dr. Mohamed El-Eleraky Pharmacy',location:'Tanta, Egypt',directions:'Get directions',
 eyebrow:'YOUR PHARMACY IN TANTA',explore:'Browse products',whatsapp:'Chat on WhatsApp',visit:'Find the pharmacy',
 exploreTitle:'Explore Eleraky',exploreSub:'Everything you need to connect with your pharmacy.',
 catalogDesc:'Browse the pharmacy catalog and inquire about products.',serviceDesc:'Discover the services shared by our pharmacy team.',visitDesc:'Find our location and get in touch with us.',
 featured:'Featured products',featuredSub:'Selected by the pharmacy team.',allProducts:'View all products',
 emptyProducts:'The catalog is being prepared. Contact the pharmacy for product inquiries.',
 currentOffers:'Current offers',emptyOffers:'No offers have been published yet.',aboutTitle:'About the pharmacy',readAbout:'Learn about us',
 serviceTitle:'Our services',emptyServices:'Service information will be added by the pharmacy team. Contact us to ask what is available.',
 why:'Why choose Eleraky?',why1:'Local presence',why1Text:'A pharmacy based in Tanta, Egypt.',why2:'Direct communication',why2Text:'Reach the pharmacy team directly on WhatsApp.',why3:'Pharmacist confirmation',why3Text:'The team confirms prices, availability and prescription requirements.',
 testimonials:'Customer feedback',locationTitle:'Find us in Tanta',contactTitle:'Contact the pharmacy',contactText:'For product inquiries, prescriptions or delivery questions, speak with the pharmacy team.',
 prescription:'Prescription inquiry',privacy:'Privacy policy',terms:'Terms and conditions',footerText:'Dr. Mohamed El-Eleraky Pharmacy · Tanta, Egypt',
 search:'Search products',allCategories:'All categories',noResults:'No matching products. Try another search or contact the pharmacy.',
 catalogTitle:'Product catalog',catalogText:'Browse published listings. Please confirm pricing and availability with the pharmacist.',
 details:'View details',price:'Listed price',quantity:'Quantity',inquire:'Inquire on WhatsApp',back:'Back to products',
 confirm:'The pharmacist will confirm availability, pricing, prescription requirements and delivery details.',
 offersText:'Published promotions from the pharmacy team.',servicesText:'Information about services shared by the pharmacy team.',
 menu:'Open menu',close:'Close menu',language:'العربية',brand:'PHARMACY',signature:'BRAND SIGNATURE',artLabel:'E / 01',
 contactNav:'Contact us',admin:'Admin',map:'Open in Google Maps',phone:'Phone / WhatsApp',noImage:'No image available',
 homeLabel:'Home',categories:'Product categories',offer:'View offers'
};
const ar:typeof en = {
 home:'الرئيسية',about:'من نحن',products:'المنتجات',offers:'العروض',services:'الخدمات',contact:'اتصل بنا',
 welcome:'مرحباً بكم في صيدلية الدكتور محمد العراقي',location:'طنطا، مصر',directions:'احصل على الاتجاهات',
 eyebrow:'صيدليتك في طنطا',explore:'تصفّح المنتجات',whatsapp:'تواصل عبر واتساب',visit:'موقع الصيدلية',
 exploreTitle:'اكتشف العراقي',exploreSub:'كل ما تحتاجه للتواصل مع صيدليتك.',
 catalogDesc:'تصفح كتالوج الصيدلية واستفسر عن المنتجات.',serviceDesc:'تعرّف على الخدمات التي يعلن عنها فريق الصيدلية.',visitDesc:'اعرف موقعنا وتواصل معنا.',
 featured:'منتجات مميزة',featuredSub:'اختيارات فريق الصيدلية.',allProducts:'عرض كل المنتجات',
 emptyProducts:'يجري إعداد الكتالوج. تواصل مع الصيدلية للاستفسار عن المنتجات.',
 currentOffers:'العروض الحالية',emptyOffers:'لم تُنشر عروض حتى الآن.',aboutTitle:'عن الصيدلية',readAbout:'تعرّف علينا',
 serviceTitle:'خدماتنا',emptyServices:'سيضيف فريق الصيدلية معلومات الخدمات. تواصل معنا للاستفسار عن المتاح.',
 why:'لماذا صيدلية العراقي؟',why1:'في طنطا',why1Text:'صيدلية في طنطا، مصر.',why2:'تواصل مباشر',why2Text:'تواصل مباشرة مع فريق الصيدلية عبر واتساب.',why3:'تأكيد الصيدلي',why3Text:'يؤكد الفريق الأسعار والتوفر ومتطلبات الوصفة الطبية.',
 testimonials:'آراء العملاء',locationTitle:'موقعنا في طنطا',contactTitle:'تواصل مع الصيدلية',contactText:'للاستفسار عن المنتجات أو الوصفات أو التوصيل، تحدث مع فريق الصيدلية.',
 prescription:'استفسار عن وصفة طبية',privacy:'سياسة الخصوصية',terms:'الشروط والأحكام',footerText:'صيدلية الدكتور محمد العراقي · طنطا، مصر',
 search:'ابحث عن منتج',allCategories:'كل الفئات',noResults:'لا توجد نتائج مطابقة. جرّب بحثاً آخر أو تواصل مع الصيدلية.',
 catalogTitle:'كتالوج المنتجات',catalogText:'تصفح المنتجات المنشورة. يرجى تأكيد الأسعار والتوفر مع الصيدلي.',
 details:'عرض التفاصيل',price:'السعر المعلن',quantity:'الكمية',inquire:'استفسر عبر واتساب',back:'العودة للمنتجات',
 confirm:'يؤكد الصيدلي التوفر والأسعار ومتطلبات الوصفة وتفاصيل التوصيل.',
 offersText:'العروض المنشورة من فريق الصيدلية.',servicesText:'معلومات الخدمات التي يشاركها فريق الصيدلية.',
 menu:'افتح القائمة',close:'أغلق القائمة',language:'English',brand:'صيدلية',signature:'هوية العلامة',artLabel:'E / 01',
 contactNav:'اتصل بنا',map:'افتح في خرائط جوجل',phone:'الهاتف / واتساب',noImage:'لا توجد صورة',
 homeLabel:'الرئيسية',categories:'فئات المنتجات',offer:'عرض العروض',admin:'الإدارة'
};
export const t=(lang:Lang)=>lang==='ar'?ar:en;
export const route=(lang:Lang,path='')=>'/'+lang+(path?'/'+path:'');

