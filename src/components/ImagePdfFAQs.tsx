import React from 'react';
import type { Language } from '../types';

export type ImagePdfPage='image-resizer'|'image-compressor'|'images-to-pdf'|'pdf-merge';
export type FAQItem={question:string;answer:string};
export const imagePdfFaq:Record<Language,Record<ImagePdfPage,{heading:string;items:FAQItem[]}>>={
 en:{
  'image-resizer':{heading:'Image resizing FAQs',items:[
   {question:'Will resizing improve a blurry photo?',answer:'No. Resizing changes pixel dimensions but cannot restore detail that was not captured in the original image.'},
   {question:'How do I avoid stretching an image?',answer:'Keep the aspect-ratio option enabled and change one dimension. The other dimension is calculated to preserve the original proportions.'},
   {question:'Which output format should I choose?',answer:'Use PNG for graphics that need transparency, JPEG for common photographs, or WebP when your destination supports it.'},
   {question:'Are my photos uploaded?',answer:'No. The image is decoded and resized in your browser. This tool does not send the selected image to QR Genius servers.'}
  ]},
  'image-compressor':{heading:'Image compression FAQs',items:[
   {question:'Will every image become smaller?',answer:'No. Images that are already efficiently compressed can stay the same size or become larger after re-encoding.'},
   {question:'Does JPEG preserve transparent backgrounds?',answer:'No. JPEG output replaces transparent areas with white in this tool.'},
   {question:'Which files can I use?',answer:'JPEG, PNG and WebP images under 20 MB. The available output formats are WebP and JPEG.'},
   {question:'What should I check before publishing?',answer:'Compare the downloaded file size and inspect text, edges, color gradients and transparency against the original.'}
  ]},
  'images-to-pdf':{heading:'Images to PDF FAQs',items:[
   {question:'Which image formats can I convert?',answer:'The tool accepts JPEG and PNG images. Other formats should be converted to a supported type before selection.'},
   {question:'How many images can I add?',answer:'You can select 1 to 10 images. Each file must be under 20 MB and the combined selection must not exceed 60 MB.'},
   {question:'Will the PDF contain selectable text?',answer:'No. Each page contains the image itself. Optical character recognition (OCR) is not performed.'},
   {question:'Are the images uploaded to a server?',answer:'No. The images are read and placed into the PDF in your browser; this tool does not upload them to QR Genius servers.'}
  ]},
  'pdf-merge':{heading:'Merge PDF FAQs',items:[
   {question:'How many PDF files can I merge?',answer:'Select 2 to 10 PDF files. Each file must be under 20 MB and the combined selection must not exceed 60 MB.'},
   {question:'Will the pages stay in the order I select?',answer:'Yes. Pages from the first selected PDF are followed by pages from the next file, in selection order.'},
   {question:'Can I merge password-protected PDFs?',answer:'No. Password-protected or damaged PDFs are not supported. Ask for an unlocked copy and select a valid PDF.'},
   {question:'Does merging reduce the file size?',answer:'Not necessarily. Merging combines pages; it does not promise compression or remove large images from the source files.'}
  ]}
 },
 ar:{
  'image-resizer':{heading:'أسئلة شائعة عن تغيير حجم الصور',items:[
   {question:'هل يؤدي تغيير الحجم إلى تحسين الصورة المشوشة؟',answer:'لا. يغيّر الأبعاد بالبكسل لكنه لا يستعيد تفاصيل لم تكن موجودة في الصورة الأصلية.'},
   {question:'كيف أتجنب تمدد الصورة؟',answer:'اترك خيار الحفاظ على تناسب الأبعاد مفعلاً وغيّر أحد البعدين؛ يُحسب البعد الآخر تلقائياً.'},
   {question:'ما صيغة التنزيل المناسبة؟',answer:'استخدم PNG للرسومات الشفافة، وJPEG للصور المعتادة، وWebP عندما تدعمها وجهة الاستخدام.'},
   {question:'هل تُرفع صوري إلى الخادم؟',answer:'لا. تتم قراءة الصورة وتغيير حجمها داخل المتصفح ولا ترسل هذه الأداة الملف إلى خوادم QR Genius.'}
  ]},
  'image-compressor':{heading:'أسئلة شائعة عن ضغط الصور',items:[
   {question:'هل يصبح حجم كل صورة أصغر؟',answer:'لا. قد يبقى حجم الصورة المضغوطة مسبقاً كما هو أو يزداد بعد إعادة الترميز.'},
   {question:'هل يحتفظ JPEG بالخلفية الشفافة؟',answer:'لا. تستبدل صيغة JPEG المساحات الشفافة باللون الأبيض في هذه الأداة.'},
   {question:'ما الملفات المدعومة؟',answer:'صور JPEG وPNG وWebP التي يقل حجمها عن 20 ميغابايت. صيغ الإخراج هي WebP وJPEG.'},
   {question:'ماذا أفحص قبل النشر؟',answer:'قارن حجم الملف المنزّل وافحص النصوص والحواف والتدرجات والشفافية مقابل الأصل.'}
  ]},
  'images-to-pdf':{heading:'أسئلة شائعة عن تحويل الصور إلى PDF',items:[
   {question:'ما صيغ الصور التي يمكن تحويلها؟',answer:'تقبل الأداة صور JPEG وPNG. حوّل الصيغ الأخرى إلى نوع مدعوم قبل الاختيار.'},
   {question:'كم صورة يمكنني إضافتها؟',answer:'يمكن اختيار صورة واحدة إلى 10 صور. يجب أن يقل حجم كل ملف عن 20 ميغابايت وألا يتجاوز المجموع 60 ميغابايت.'},
   {question:'هل يحتوي PDF على نص قابل للتحديد؟',answer:'لا. تحتوي كل صفحة على الصورة نفسها ولا تُجرى عملية التعرف الضوئي على الحروف (OCR).'},
   {question:'هل تُرفع الصور إلى خادم؟',answer:'لا. تُقرأ الصور ويُنشأ ملف PDF داخل متصفحك ولا ترفعها الأداة إلى خوادم QR Genius.'}
  ]},
  'pdf-merge':{heading:'أسئلة شائعة عن دمج PDF',items:[
   {question:'كم ملف PDF يمكنني دمجه؟',answer:'اختر من ملفين إلى 10 ملفات. يجب أن يقل حجم كل ملف عن 20 ميغابايت وألا يتجاوز المجموع 60 ميغابايت.'},
   {question:'هل تبقى الصفحات بترتيب الاختيار؟',answer:'نعم. تأتي صفحات الملف الأول ثم صفحات الملف التالي وفق ترتيب اختيار الملفات.'},
   {question:'هل يمكن دمج ملفات PDF المحمية بكلمة مرور؟',answer:'لا. لا تدعم الأداة الملفات المحمية أو التالفة. اطلب نسخة غير محمية واختر ملف PDF صالحاً.'},
   {question:'هل يقل حجم الملف بعد الدمج؟',answer:'ليس بالضرورة. يجمع الدمج الصفحات ولا يضمن ضغطها أو إزالة الصور الكبيرة من الملفات الأصلية.'}
  ]}
 },
 fr:{
  'image-resizer':{heading:'FAQ sur le redimensionnement des images',items:[
   {question:'Le redimensionnement rend-il une photo floue plus nette ?',answer:'Non. Il modifie les dimensions en pixels, mais ne restaure pas les détails absents de l’image d’origine.'},
   {question:'Comment éviter de déformer une image ?',answer:'Gardez l’option de proportions activée et modifiez une dimension ; l’autre est calculée automatiquement.'},
   {question:'Quel format de sortie choisir ?',answer:'Choisissez PNG pour la transparence, JPEG pour les photos courantes ou WebP si votre destination le prend en charge.'},
   {question:'Mes photos sont-elles envoyées sur un serveur ?',answer:'Non. L’image est lue et redimensionnée dans votre navigateur, sans envoi aux serveurs QR Genius.'}
  ]},
  'image-compressor':{heading:'FAQ sur la compression d’images',items:[
   {question:'Toutes les images deviennent-elles plus légères ?',answer:'Non. Une image déjà optimisée peut garder la même taille ou grossir après réencodage.'},
   {question:'JPEG conserve-t-il la transparence ?',answer:'Non. Dans cet outil, la sortie JPEG remplace les zones transparentes par du blanc.'},
   {question:'Quels fichiers sont acceptés ?',answer:'Les images JPEG, PNG et WebP de moins de 20 Mo. Les formats de sortie sont WebP et JPEG.'},
   {question:'Que vérifier avant publication ?',answer:'Comparez la taille téléchargée et inspectez les textes, contours, dégradés et transparence.'}
  ]},
  'images-to-pdf':{heading:'FAQ sur la conversion d’images en PDF',items:[
   {question:'Quels formats d’image puis-je convertir ?',answer:'L’outil accepte les images JPEG et PNG. Convertissez les autres formats avant de les sélectionner.'},
   {question:'Combien d’images puis-je ajouter ?',answer:'Sélectionnez 1 à 10 images. Chaque fichier doit faire moins de 20 Mo et le total ne doit pas dépasser 60 Mo.'},
   {question:'Le PDF contiendra-t-il du texte sélectionnable ?',answer:'Non. Chaque page contient l’image elle-même ; aucune reconnaissance optique de caractères (OCR) n’est effectuée.'},
   {question:'Les images sont-elles envoyées sur un serveur ?',answer:'Non. Les images sont lues et assemblées en PDF dans votre navigateur, sans transfert vers les serveurs QR Genius.'}
  ]},
  'pdf-merge':{heading:'FAQ sur la fusion de PDF',items:[
   {question:'Combien de fichiers PDF puis-je fusionner ?',answer:'Sélectionnez 2 à 10 PDF. Chaque fichier doit faire moins de 20 Mo et le total ne doit pas dépasser 60 Mo.'},
   {question:'Les pages conservent-elles l’ordre de sélection ?',answer:'Oui. Les pages du premier PDF sont suivies de celles du fichier suivant, dans l’ordre choisi.'},
   {question:'Puis-je fusionner des PDF protégés par mot de passe ?',answer:'Non. Les PDF protégés ou endommagés ne sont pas pris en charge. Demandez une copie déverrouillée.'},
   {question:'La fusion réduit-elle la taille du fichier ?',answer:'Pas nécessairement. La fusion assemble les pages sans garantir leur compression ni supprimer les grandes images.'}
  ]}
 },
 es:{
  'image-resizer':{heading:'Preguntas frecuentes sobre cambiar el tamaño',items:[
   {question:'¿Cambiar el tamaño mejora una foto borrosa?',answer:'No. Cambia las dimensiones en píxeles, pero no recupera detalles que no estaban en la imagen original.'},
   {question:'¿Cómo evito estirar una imagen?',answer:'Mantén activada la proporción y cambia una dimensión; la otra se calcula automáticamente.'},
   {question:'¿Qué formato de salida debo elegir?',answer:'Usa PNG para transparencias, JPEG para fotografías comunes o WebP si el destino lo admite.'},
   {question:'¿Se suben mis fotos a un servidor?',answer:'No. La imagen se lee y redimensiona en tu navegador, sin enviarla a los servidores de QR Genius.'}
  ]},
  'image-compressor':{heading:'Preguntas frecuentes sobre compresión',items:[
   {question:'¿Todas las imágenes se hacen más pequeñas?',answer:'No. Una imagen ya optimizada puede mantener su tamaño o aumentar al volver a codificarse.'},
   {question:'¿JPEG conserva la transparencia?',answer:'No. En esta herramienta, JPEG sustituye las zonas transparentes por blanco.'},
   {question:'¿Qué archivos se admiten?',answer:'Imágenes JPEG, PNG y WebP de menos de 20 MB. Los formatos de salida son WebP y JPEG.'},
   {question:'¿Qué debo revisar antes de publicar?',answer:'Compara el tamaño descargado y revisa textos, bordes, degradados y transparencia.'}
  ]},
  'images-to-pdf':{heading:'Preguntas frecuentes sobre convertir imágenes a PDF',items:[
   {question:'¿Qué formatos de imagen puedo convertir?',answer:'La herramienta admite imágenes JPEG y PNG. Convierte otros formatos a uno compatible antes de seleccionarlos.'},
   {question:'¿Cuántas imágenes puedo añadir?',answer:'Selecciona de 1 a 10 imágenes. Cada archivo debe pesar menos de 20 MB y el total no superar 60 MB.'},
   {question:'¿El PDF tendrá texto seleccionable?',answer:'No. Cada página contiene la imagen y no se realiza reconocimiento óptico de caracteres (OCR).'},
   {question:'¿Se suben las imágenes a un servidor?',answer:'No. Las imágenes se leen y se convierten en PDF en tu navegador, sin enviarlas a los servidores de QR Genius.'}
  ]},
  'pdf-merge':{heading:'Preguntas frecuentes sobre unir PDF',items:[
   {question:'¿Cuántos archivos PDF puedo unir?',answer:'Selecciona de 2 a 10 archivos PDF. Cada uno debe pesar menos de 20 MB y el total no superar 60 MB.'},
   {question:'¿Se mantiene el orden de las páginas?',answer:'Sí. Las páginas del primer PDF van seguidas por las del siguiente archivo, según el orden seleccionado.'},
   {question:'¿Puedo unir PDF protegidos con contraseña?',answer:'No. No se admiten PDF protegidos o dañados. Solicita una copia desbloqueada.'},
   {question:'¿Unir archivos reduce su tamaño?',answer:'No necesariamente. La unión combina páginas y no garantiza comprimirlas ni eliminar imágenes grandes.'}
  ]}
 }
};

export function ImagePdfFAQs({page,lang}:{page:ImagePdfPage;lang:Language}){
 const data=imagePdfFaq[lang][page];
 return <section aria-label={data.heading} className="mt-8 space-y-4 border-t border-slate-200 pt-6">
  <h2 className="text-xl font-bold text-slate-900">{data.heading}</h2>
  {data.items.map(item=><div key={item.question}><h3 className="font-semibold text-slate-900">{item.question}</h3><p className="mt-1 text-sm leading-relaxed text-slate-700">{item.answer}</p></div>)}
 </section>;
}
