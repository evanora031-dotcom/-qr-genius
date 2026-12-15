import React from 'react';
import type { Language } from '../types';

const GUIDE = {
  "en": {
    "heading": "Resizing an image for a website or application",
    "steps": "Start with the pixel dimensions your destination asks for. A profile form might specify a width and height, while a website might specify only the maximum width. Work from the original photo or graphic so that you can make another size later. Resizing a copy that has already been reduced can make fine lettering and edges harder to read.",
    "exampleHeading": "What height should I use for a 500-pixel-wide image?",
    "example": "For a 1000 × 600 photo, enter 500 as the width and leave Keep aspect ratio selected. The height becomes 300. A portrait image with the dimensions reversed produces a different height at the same width. Check the calculated value before downloading, especially if the destination sets a maximum height as well. Compare the original and resized copies at the size your audience will actually see.",
    "ratioHeading": "How can I fit a square slot without stretching a photo?",
    "ratio": "A landscape picture and a square slot have different proportions. Setting width and height independently stretches the picture to the requested shape. If you need the whole photograph, keep its proportions and use the dimensions the form allows. If you need a tightly framed square portrait, crop a separate copy first and then resize it. Look at faces and circular shapes to spot accidental stretching.",
    "privacyHeading": "Which format should I download?",
    "privacy": "Use PNG for a graphic that needs a transparent background. JPEG fills transparent areas with white, so check a logo against the background where you plan to use it. For a photograph, try JPEG or WebP if the destination accepts it. A pixel limit and a file size limit are separate requirements. After downloading, check both the dimensions and the file size in the file properties. If your image has the right dimensions but is still too large, try the image compressor."
  },
  "ar": {
    "heading": "كيفية تغيير حجم صورة عبر الإنترنت",
    "steps": "اختر صورة JPEG أو PNG أو WebP، ثم أدخل العرض والارتفاع بالبكسل وحدد صيغة PNG أو JPEG أو WebP للتنزيل.",
    "exampleHeading": "تغيير عرض الصورة إلى 500 بكسل",
    "example": "مثلاً، إذا كانت الصورة 1000 × 600 بكسل وأدخلت 500 للعرض، يصبح الارتفاع 300 بكسل تلقائياً عند تفعيل الحفاظ على تناسب الأبعاد.",
    "ratioHeading": "الحفاظ على الأبعاد أو تحديد قيم مستقلة",
    "ratio": "اترك خيار الحفاظ على تناسب الأبعاد مفعلاً لتجنب تمدد الصورة. ألغِ تفعيله فقط إذا أردت ضبط العرض والارتفاع بشكل مستقل، وقد تتشوه الصورة.",
    "privacyHeading": "هل تُرفع الصورة إلى الخادم؟",
    "privacy": "لا. تتم المعالجة داخل المتصفح دون إرسال الملف إلى خوادم QR Genius. تُقبل صور JPEG وPNG وWebP حتى 20 ميغابايت."
  },
  "fr": {
    "heading": "Comment redimensionner une image en ligne",
    "steps": "Choisissez une image JPEG, PNG ou WebP, saisissez la largeur et la hauteur en pixels, puis sélectionnez PNG, JPEG ou WebP pour le téléchargement.",
    "exampleHeading": "Réduire la largeur à 500 pixels",
    "example": "Par exemple, une image de 1000 × 600 pixels devient 500 × 300 pixels si vous saisissez 500 en largeur et conservez les proportions.",
    "ratioHeading": "Conserver les proportions ou saisir deux dimensions",
    "ratio": "Gardez l’option de proportions activée pour éviter les déformations. Désactivez-la uniquement pour définir largeur et hauteur séparément, ce qui peut étirer l’image.",
    "privacyHeading": "Mes images sont-elles envoyées sur un serveur ?",
    "privacy": "Non. Le redimensionnement se fait dans votre navigateur, sans transfert vers les serveurs QR Genius. Formats acceptés : JPEG, PNG et WebP, jusqu’à 20 Mo."
  },
  "es": {
    "heading": "Cómo cambiar el tamaño de una imagen en línea",
    "steps": "Elige una imagen JPEG, PNG o WebP, introduce el ancho y el alto en píxeles y selecciona PNG, JPEG o WebP para descargar.",
    "exampleHeading": "Cambiar el ancho a 500 píxeles",
    "example": "Por ejemplo, una imagen de 1000 × 600 píxeles pasa a 500 × 300 al introducir 500 de ancho con la proporción bloqueada.",
    "ratioHeading": "Mantener la proporción o elegir medidas independientes",
    "ratio": "Deja activada la opción de proporción para evitar deformaciones. Desactívala solo si necesitas cambiar ancho y alto por separado; la imagen podría estirarse.",
    "privacyHeading": "¿Se suben mis imágenes al servidor?",
    "privacy": "No. El cambio de tamaño se realiza en tu navegador, sin enviar archivos a los servidores de QR Genius. Se admiten JPEG, PNG y WebP de hasta 20 MB."
  }
}satisfies Record<Language, Record<string, string>>;


const EXTRA: Record<Language, {heading:string; use:string; mistakesHeading:string; mistakes:string[]; printHeading:string; print:string}> = {
 en: {
  heading:'Real-world uses and common mistakes',
  use:'A shop may need a square product thumbnail and a wider image for its product page. A freelancer may need a profile photo that meets a platform limit, while a teacher may resize a diagram for a worksheet. Check the destination requirements first: some services crop automatically, while others reject images above a maximum width, height or file size. Resizing changes pixel dimensions; it does not crop unwanted objects, restore detail to a blurry photo or guarantee a smaller file. If a precise crop is required, make a separate cropped copy before resizing.',
  mistakesHeading:'Avoid these mistakes',
  mistakes:['Do not enter unrelated width and height values with Keep aspect ratio enabled; the second dimension is calculated to preserve the image shape.','Do not enlarge a small source image expecting new detail. Upscaling can soften edges and make lettering less clear.','Check transparency before choosing JPEG. This tool fills transparent areas with white; choose PNG or WebP if transparency matters.','Keep the original file and save the resized copy under a different name so you can prepare other sizes later.'],
  printHeading:'Print and verify the final image',
  print:'For print work, ask the printer for the required physical size, pixel dimensions and resolution. A 500-pixel image may look sharp on a phone but appear soft when enlarged on paper. Inspect logos and text-based graphics at 100% zoom, and print a proof when the result is important. For QR artwork, use a high-contrast QR export rather than resizing a screenshot. After downloading, check the actual pixel dimensions and file size in the file properties.'
 },
 ar: {
  heading:'استخدامات عملية وأخطاء شائعة',
  use:'قد يحتاج متجر إلى صورة مربعة لعرض المنتج وصورة أعرض لصفحة التفاصيل. وقد يحتاج مستقل إلى صورة شخصية توافق متطلبات منصة مهنية، أو يحتاج مدرس إلى ضبط رسم توضيحي لورقة عمل. ابدأ بمراجعة متطلبات المكان الذي ستستخدم فيه الصورة؛ فبعض المنصات تقص الصور تلقائياً، بينما ترفض منصات أخرى الصور التي تتجاوز حداً معيناً للعرض أو الارتفاع أو حجم الملف. تغيير الحجم يعدّل أبعاد البكسل فقط، ولا يزيل العناصر غير المرغوبة ولا يعالج ضعف التركيز ولا يضمن تقليل حجم الملف. إذا كنت تحتاج إلى قص محدد، فاقص نسخة منفصلة أولاً ثم غيّر حجمها.',
  mistakesHeading:'تجنب هذه الأخطاء',
  mistakes:['لا تدخل عرضاً وارتفاعاً غير متناسبين مع تفعيل الحفاظ على الأبعاد؛ سيُحسب البعد الثاني تلقائياً.','لا تكبّر صورة صغيرة وتتوقع ظهور تفاصيل جديدة؛ فقد تصبح الحواف والنصوص أقل وضوحاً.','تحقق من الشفافية قبل اختيار JPEG؛ إذ تتحول المناطق الشفافة إلى الأبيض. استخدم PNG أو WebP عند الحاجة إلى خلفية شفافة.','احتفظ بالملف الأصلي واحفظ النسخة المعدّلة باسم مختلف لإعداد مقاسات أخرى لاحقاً.'],
  printHeading:'افحص الصورة قبل الاستخدام والطباعة',
  print:'قبل الطباعة، اطلب من المطبعة الحجم الفعلي وأبعاد البكسل والدقة المطلوبة. قد تبدو صورة بعرض 500 بكسل واضحة على الهاتف لكنها تصبح ضبابية عند تكبيرها على الورق. افحص الشعارات والرسومات النصية عند تكبير 100٪ واطبع عينة إذا كانت النتيجة مهمة. بالنسبة إلى رسومات QR، استخدم ملفاً أصلياً عالي التباين بدلاً من تغيير حجم لقطة شاشة. بعد التنزيل، تحقق من أبعاد البكسل وحجم الملف من خصائصه.'
 },
 fr: {
  heading:'Usages pratiques et erreurs courantes',
  use:'Une boutique peut avoir besoin d’une vignette carrée pour son catalogue et d’une image plus large pour une fiche produit. Un indépendant peut préparer une photo de profil conforme aux limites d’une plateforme, tandis qu’un enseignant adapte un schéma à une fiche. Vérifiez d’abord les exigences de destination : certains services recadrent automatiquement les images, d’autres refusent celles qui dépassent une largeur, une hauteur ou une taille maximale. Le redimensionnement modifie les dimensions en pixels ; il ne recadre pas les objets, ne corrige pas le flou et ne garantit pas un fichier plus léger. Si un cadrage précis est nécessaire, recadrez une copie séparée avant de la redimensionner.',
  mistakesHeading:'Erreurs à éviter',
  mistakes:['Ne saisissez pas deux dimensions incompatibles lorsque le verrouillage des proportions est activé : la seconde valeur est calculée automatiquement.','N’agrandissez pas une petite image en espérant récupérer des détails ; les contours et les lettres peuvent devenir moins nets.','Vérifiez la transparence avant de choisir JPEG : les zones transparentes deviennent blanches. Préférez PNG ou WebP si elle est nécessaire.','Conservez l’original et enregistrez la copie redimensionnée sous un autre nom pour préparer d’autres tailles.'],
  printHeading:'Vérifier avant utilisation ou impression',
  print:'Pour l’impression, demandez à l’imprimeur la taille physique, les dimensions en pixels et la résolution requises. Une image de 500 pixels peut sembler nette sur un téléphone et devenir floue sur papier lorsqu’elle est agrandie. Examinez les logos et les visuels contenant du texte à 100 % et imprimez un essai si le résultat est important. Pour un QR code, utilisez un export net et contrasté plutôt qu’une capture d’écran redimensionnée. Après le téléchargement, vérifiez les dimensions et le poids du fichier.'
 },
 es: {
  heading:'Usos prácticos y errores habituales',
  use:'Una tienda puede necesitar una miniatura cuadrada para su catálogo y una imagen más ancha para la ficha del producto. Un profesional puede preparar una foto de perfil que cumpla los límites de una plataforma, y un docente puede adaptar un diagrama para una hoja de ejercicios. Revisa primero los requisitos del destino: algunos servicios recortan las imágenes automáticamente y otros rechazan archivos que superan el ancho, alto o peso permitido. Cambiar el tamaño modifica los píxeles; no recorta objetos, no corrige el desenfoque ni garantiza un archivo más pequeño. Si necesitas un encuadre concreto, recorta una copia aparte antes de redimensionarla.',
  mistakesHeading:'Errores que debes evitar',
  mistakes:['No introduzcas valores incompatibles de ancho y alto cuando está activada la proporción; la segunda dimensión se calcula automáticamente.','No amplíes una imagen pequeña esperando recuperar detalles. Los bordes y las letras pueden perder nitidez.','Comprueba la transparencia antes de elegir JPEG: las zonas transparentes se vuelven blancas. Usa PNG o WebP si necesitas transparencia.','Conserva el original y guarda la copia redimensionada con otro nombre para crear otras medidas más adelante.'],
  printHeading:'Comprueba el resultado antes de imprimir',
  print:'Para imprimir, pregunta a la imprenta por el tamaño físico, las dimensiones en píxeles y la resolución necesarios. Una imagen de 500 píxeles puede verse nítida en un móvil y quedar borrosa al ampliarla en papel. Revisa logotipos y gráficos con texto al 100 % e imprime una prueba cuando el resultado sea importante. Para gráficos QR, utiliza una exportación nítida y de alto contraste en lugar de redimensionar una captura de pantalla. Después de descargar, comprueba las dimensiones reales y el tamaño del archivo.'
 }
};

export function ResizeGuide({ lang }: { lang: Language }) {
  const guide = GUIDE[lang];
  const extra = EXTRA[lang];
  return (
    <section aria-labelledby="resizer-guide-heading" className="mt-10 space-y-5 text-slate-700">
      <h2 id="resizer-guide-heading" className="text-2xl font-bold text-slate-900">{guide.heading}</h2>
      <p>{guide.steps}</p>
      <h3 className="text-lg font-semibold text-slate-900">{guide.exampleHeading}</h3>
      <p>{guide.example}</p>
      <h3 className="text-lg font-semibold text-slate-900">{guide.ratioHeading}</h3>
      <p>{guide.ratio}</p>
      <h3 className="text-lg font-semibold text-slate-900">{guide.privacyHeading}</h3>
      <p>{guide.privacy}</p>
      <h3 className="text-lg font-semibold text-slate-900">{extra.heading}</h3>
      <p>{extra.use}</p>
      <h3 className="text-lg font-semibold text-slate-900">{extra.mistakesHeading}</h3>
      <ul className="list-disc space-y-2 pl-5">{extra.mistakes.map(item => <li key={item}>{item}</li>)}</ul>
      <h3 className="text-lg font-semibold text-slate-900">{extra.printHeading}</h3>
      <p>{extra.print}</p>
      {lang === 'en' && <a href="/tools/image-compressor" className="text-indigo-700 underline">Compress the resized image</a>}
    </section>
  );
}
