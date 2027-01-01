import { Language, PageId } from '../types';

export interface PageMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  h1: string;
}

export const SEO_METADATA: Record<PageId, Record<Language, PageMeta>> = {
  home: {
    en: {
      title: "QR Genius | Free QR Code Generator and Scanner",
      description: "Paste a link to create a free QR code and download a PNG. Make codes for Wi-Fi, WhatsApp or contacts, or scan a code from a screenshot.",
      keywords: "free qr code generator online, qr code generator free online, create qr code free, website qr code",
      canonicalPath: "/",
      h1: "Create. Scan. Connect. Free QR Code Generator Online"
    },
    ar: {
      title: "كيو آر جينيوس – مولد رموز QR مجاني متعدد اللغات | أنشئ. امسح. تواصل.",
      description: "أنشئ رموز QR مجانية ومخصصة فوراً. دعم روابط المواقع، شبكات الواي فاي، محادثات الواتساب، وبطاقات العمل مع تصدير عالي الدقة بصيغ SVG وPNG وPDF.",
      keywords: "مولد باركود مجاني, تصميم باركود qr, كيو ار واي فاي, كود واتساب, بطاقة عمل qr",
      canonicalPath: "/",
      h1: "أنشئ. امسح. تواصل. المولد المجاني فائق السرعة لرموز QR"
    },
    fr: {
      title: "Générateur de QR Code Gratuit en Ligne | QR Genius",
      description: "Créez un QR code gratuit en ligne pour un lien, le Wi-Fi ou WhatsApp. Personnalisez couleurs et logo, puis téléchargez en PNG, SVG ou PDF sans inscription.",
      keywords: "generateur qr code gratuit, qr code vectoriel svg, qr wifi, qr whatsapp, vcard qr",
      canonicalPath: "/",
      h1: "Créer. Scanner. Connecter. Le générateur de QR code rapide et gratuit"
    },
    es: {
      title: "Generador de Códigos QR Gratis Online | QR Genius",
      description: "Crea códigos QR gratis online para enlaces, Wi-Fi o WhatsApp. Personaliza colores y logotipo, y descarga PNG, SVG o PDF sin registrarte.",
      keywords: "generador codigo qr gratis, crear qr personalizado, qr wifi, qr whatsapp, tarjeta vcard qr",
      canonicalPath: "/",
      h1: "Crear. Escanear. Conectar. El generador de códigos QR gratuito de alta velocidad"
    }
  },
  'pdf-merge': {
    en: { title: 'Merge PDF Files Free | QR Genius', description: 'Combine 2 to 10 PDF documents privately in your browser without uploading files.', keywords: 'merge pdf, combine pdf files, join pdf', canonicalPath: '/tools/merge-pdf', h1: 'Merge PDF Files Free' },
    ar: { title: 'دمج ملفات PDF مجاناً | QR Genius', description: 'ادمج ملفات PDF داخل متصفحك دون رفع المستندات إلى الخادم.', keywords: 'دمج pdf, جمع ملفات pdf', canonicalPath: '/tools/merge-pdf', h1: 'دمج ملفات PDF مجاناً' },
    fr: { title: 'Fusionner des PDF gratuitement | QR Genius', description: 'Fusionnez vos fichiers PDF dans le navigateur, sans transfert vers un serveur.', keywords: 'fusionner pdf, assembler pdf', canonicalPath: '/tools/merge-pdf', h1: 'Fusionner des PDF gratuitement' },
    es: { title: 'Unir archivos PDF gratis | QR Genius', description: 'Combina archivos PDF en tu navegador sin subir documentos.', keywords: 'unir pdf, combinar pdf', canonicalPath: '/tools/merge-pdf', h1: 'Unir archivos PDF gratis' }
  },
  'images-to-pdf': {
    en: { title: 'Convert Images to PDF Free | QR Genius', description: 'Convert up to 10 JPEG or PNG images to A4 PDF privately in your browser without uploading files.', keywords: 'images to pdf, jpg to pdf, png to pdf', canonicalPath: '/tools/images-to-pdf', h1: 'Convert Images to PDF Free' },
    ar: { title: 'تحويل الصور إلى PDF مجاناً | QR Genius', description: 'حوّل صور JPEG وPNG إلى PDF داخل متصفحك دون رفع الملفات.', keywords: 'تحويل الصور إلى pdf, jpg الى pdf', canonicalPath: '/tools/images-to-pdf', h1: 'تحويل الصور إلى PDF مجاناً' },
    fr: { title: 'Convertir des images en PDF | QR Genius', description: 'Convertissez des images JPEG et PNG en PDF A4 directement dans votre navigateur.', keywords: 'image en pdf, jpg en pdf', canonicalPath: '/tools/images-to-pdf', h1: 'Convertir des images en PDF gratuitement' },
    es: { title: 'Convertir imágenes a PDF gratis | QR Genius', description: 'Convierte imágenes JPEG y PNG a PDF A4 en tu navegador sin subir archivos.', keywords: 'imágenes a pdf, jpg a pdf', canonicalPath: '/tools/images-to-pdf', h1: 'Convertir imágenes a PDF gratis' }
  },
  'image-resizer': {
    en: { title: 'Resize Images Online Free | QR Genius', description: 'Resize JPEG, PNG and WebP images to exact pixel dimensions in your browser without uploading files.', keywords: 'resize image online, image resizer free', canonicalPath: '/tools/image-resizer', h1: 'Resize Images Online Free' },
    ar: { title: 'تغيير حجم الصور مجاناً | QR Genius', description: 'غيّر أبعاد صور JPEG وPNG وWebP بالبكسل داخل متصفحك دون رفع الصور.', keywords: 'تغيير حجم الصور, تعديل أبعاد الصور', canonicalPath: '/tools/image-resizer', h1: 'تغيير حجم الصور مجاناً' },
    fr: { title: 'Redimensionner une image gratuitement | QR Genius', description: 'Modifiez les dimensions de vos images JPEG, PNG et WebP directement dans votre navigateur.', keywords: 'redimensionner image, changer taille photo', canonicalPath: '/tools/image-resizer', h1: 'Redimensionner une image gratuitement' },
    es: { title: 'Cambiar el tamaño de imágenes gratis | QR Genius', description: 'Cambia las dimensiones de imágenes JPEG, PNG y WebP directamente en tu navegador.', keywords: 'cambiar tamaño imagen, redimensionar foto', canonicalPath: '/tools/image-resizer', h1: 'Cambiar el tamaño de imágenes gratis' }
  },
  'image-compressor': {
    en: { title: 'Free Image Compressor Online | QR Genius', description: 'Compress JPEG, PNG and WebP images privately in your browser. Resize and download WebP or JPEG without uploading files.', keywords: 'free image compressor, compress images online, webp compressor', canonicalPath: '/tools/image-compressor', h1: 'Free Online Image Compressor' },
    ar: { title: 'ضغط الصور مجاناً عبر الإنترنت | QR Genius', description: 'اضغط صور JPEG وPNG وWebP داخل متصفحك دون رفعها إلى خادم. نزّل النتيجة بصيغة WebP أو JPEG.', keywords: 'ضغط الصور, تصغير حجم الصور, ضغط webp', canonicalPath: '/tools/image-compressor', h1: 'أداة ضغط الصور مجاناً' },
    fr: { title: 'Compresseur d’images gratuit en ligne | QR Genius', description: 'Compressez vos images JPEG, PNG et WebP dans votre navigateur, sans transfert. Téléchargez en WebP ou JPEG.', keywords: 'compresser image, compression webp, réduire taille image', canonicalPath: '/tools/image-compressor', h1: 'Compresseur d’images gratuit' },
    es: { title: 'Compresor de imágenes gratis en línea | QR Genius', description: 'Comprime imágenes JPEG, PNG y WebP en tu navegador sin subir archivos. Descarga en WebP o JPEG.', keywords: 'comprimir imágenes, compresor webp, reducir tamaño imagen', canonicalPath: '/tools/image-compressor', h1: 'Compresor de imágenes gratis' }
  },
  menu: {
    en: { title: 'Restaurant Menu QR Code Generator & Printable Cards | QR Genius', h1: 'Menu QR Code Generator', description: 'Turn a public menu link into a restaurant table card or a hotel room service card. Add your logo and colors, then download a PNG or print-ready PDF.', keywords: 'restaurant menu QR code, hotel room service menu', canonicalPath: '/tools/menu-qr-code' },
    ar: { title: 'إنشاء رمز QR لقائمة الطعام وبطاقات للطباعة | QR Genius', h1: 'بطاقات QR لقائمة الطعام', description: 'حوّل رابط قائمة الطعام إلى بطاقة لطاولات المطعم أو لخدمة الغرف في الفندق. أضف الشعار والألوان ونزّل البطاقة بصيغة PNG أو PDF للطباعة.', keywords: 'رمز QR للمطاعم، قائمة خدمة الغرف', canonicalPath: '/tools/menu-qr-code' },
    fr: { title: 'QR code pour menu de restaurant à imprimer | QR Genius', h1: 'Créer une carte QR pour votre menu', description: 'Transformez le lien public de votre menu en carte de table ou de service en chambre. Ajoutez votre logo et vos couleurs, puis exportez en PNG ou PDF.', keywords: 'QR code menu restaurant, menu hôtel', canonicalPath: '/tools/menu-qr-code' },
    es: { title: 'Código QR para menú de restaurante imprimible | QR Genius', h1: 'Crea tarjetas QR para tu menú', description: 'Convierte el enlace público del menú en una tarjeta para mesas o servicio de habitaciones. Añade tu logo y colores y descarga un PNG o PDF para imprimir.', keywords: 'código QR para menú, carta de hotel', canonicalPath: '/tools/menu-qr-code' }
  },
  bulk: {
    en: { title: 'Free Bulk QR Code Generator from CSV or Links | QR Genius', h1: 'Bulk QR Code Generator', description: 'Paste up to 100 links or choose a CSV file. Review the destinations and download one PNG per link in a ZIP file.', keywords: 'bulk QR code generator, CSV to QR codes', canonicalPath: '/tools/bulk-qr-generator' },
    ar: { title: 'إنشاء رموز QR دفعة واحدة من روابط أو ملف CSV | QR Genius', h1: 'إنشاء رموز QR دفعة واحدة', description: 'ألصق حتى 100 رابط أو اختر ملف CSV. راجع الوجهات ثم نزّل ملف ZIP يحتوي على صورة PNG لكل رابط.', keywords: 'إنشاء رموز QR بالجملة، تحويل CSV إلى QR', canonicalPath: '/tools/bulk-qr-generator' },
    fr: { title: 'Générateur de QR codes en lot par CSV | QR Genius', h1: 'Créer des QR codes en lot', description: 'Collez jusqu’à 100 liens ou choisissez un fichier CSV. Vérifiez les destinations et téléchargez un ZIP avec un PNG par lien.', keywords: 'QR codes en série, CSV vers QR', canonicalPath: '/tools/bulk-qr-generator' },
    es: { title: 'Generador de códigos QR en lote desde CSV | QR Genius', h1: 'Crear códigos QR en lote', description: 'Pega hasta 100 enlaces o elige un archivo CSV. Revisa los destinos y descarga un ZIP con un PNG por enlace.', keywords: 'crear QR en lote, CSV a QR', canonicalPath: '/tools/bulk-qr-generator' }
  },
  scanner: {
    en: { title: 'Free QR Code Scanner from Image or Camera | QR Genius', h1: 'QR Code Scanner', description: 'Scan a QR code with your camera or choose a screenshot. Read the result in your browser and check the destination before opening a link.', keywords: 'QR scanner, read QR from image', canonicalPath: '/tools/qr-scanner' },
    ar: { title: 'قارئ رمز QR من الصور أو الكاميرا مجانًا | QR Genius', h1: 'قارئ رمز QR', description: 'امسح رمز QR بالكاميرا أو اختر لقطة شاشة. اقرأ النتيجة في متصفحك وتحقق من الوجهة قبل فتح الرابط.', keywords: 'قارئ رمز QR، مسح رمز من صورة', canonicalPath: '/tools/qr-scanner' },
    fr: { title: 'Scanner un QR code par image ou caméra | QR Genius', h1: 'Lecteur de QR code', description: 'Scannez un QR code avec la caméra ou sélectionnez une capture d’écran. Vérifiez la destination dans votre navigateur avant d’ouvrir le lien.', keywords: 'scanner QR code, lire QR image', canonicalPath: '/tools/qr-scanner' },
    es: { title: 'Escáner QR gratis con cámara o imagen | QR Genius', h1: 'Lector de códigos QR', description: 'Escanea un código QR con la cámara o elige una captura de pantalla. Revisa el destino en tu navegador antes de abrir el enlace.', keywords: 'lector QR, escanear QR de imagen', canonicalPath: '/tools/qr-scanner' }
  },
  generator: {
    en: {
      title: "Free QR Code Generator & Custom Designer | QR GENIUS",
      description: "Create free QR codes for links, Wi-Fi, WhatsApp and contacts. Customize colors and logos, then download PNG, SVG or PDF in your browser.",
      keywords: "qr code studio, qr designer, custom qr dots, qr logo generator, free high res qr",
      canonicalPath: "/generator",
      h1: "Free QR Code Generator & Custom Designer"
    },
    ar: {
      title: "مولد رموز QR مجاني مع تخصيص الشعار والألوان | كيو آر جينيوس",
      description: "أنشئ رمز QR مجاناً للرابط أو الواي فاي أو واتساب أو بطاقة الاتصال، وخصّص الألوان والشعار ثم نزّله بصيغة PNG أو SVG أو PDF.",
      keywords: "استوديو كيو ار, مصمم باركود, كيو ار مع لوجو, تخصيص الباركود",
      canonicalPath: "/generator",
      h1: "مولد رموز QR مجاني مع تخصيص التصميم"
    },
    fr: {
      title: "Générateur de QR Code Gratuit et Personnalisable | QR GENIUS",
      description: "Créez gratuitement un QR code pour URL, Wi-Fi, WhatsApp ou vCard. Personnalisez les couleurs et le logo, puis téléchargez en PNG, SVG ou PDF.",
      keywords: "studio qr code, createur qr sur mesure, qr avec logo, export qr haute resolution",
      canonicalPath: "/generator",
      h1: "Générateur de QR Codes Gratuit et Personnalisable"
    },
    es: {
      title: "Generador de Códigos QR Gratis y Personalizable | QR GENIUS",
      description: "Crea códigos QR gratis para enlaces, Wi-Fi, WhatsApp o vCard. Personaliza colores y logotipos y descarga en PNG, SVG o PDF.",
      keywords: "estudio qr, disenador de qr, qr con logotipo, descargar qr vector",
      canonicalPath: "/generator",
      h1: "Generador de Códigos QR Gratis y Personalizable"
    }
  },
  url: {
    en: {
      title: "Free URL to QR Code Generator for Website Links | QR Genius",
      description: "Create a free QR code from any URL. Paste your website link, customize the colors or logo, and download a static QR code in PNG or SVG. No sign-up needed.",
      keywords: "url to qr code, create qr code from url, generate qr code for url, qr code for website, turn link into qr code, website link qr code generator",
      canonicalPath: "/tools/url",
      h1: "URL to QR Code Generator"
    },
    ar: {
      title: "مولد QR للرابط والموقع الإلكتروني مجاناً | QR Genius",
      description: "حوّل رابط موقعك إلى رمز QR قابل للتخصيص، وأضف الألوان أو الشعار ثم نزّله للمشاركة أو الطباعة.",
      keywords: "تحويل رابط الى باركود, كود موقع ويب, باركود رابط مجاني",
      canonicalPath: "/tools/url",
      h1: "مولد رموز QR لروابط المواقع الإلكترونية"
    },
    fr: {
      title: "QR Code pour Site Web Gratuit | QR Genius",
      description: "Transformez un lien de site web en QR code gratuit. Ajoutez vos couleurs ou un logo et téléchargez-le en PNG ou SVG pour le partager ou l’imprimer.",
      keywords: "lien vers qr code, generateur qr url, qr code site internet",
      canonicalPath: "/tools/url",
      h1: "Générateur de QR Code pour URL de Site Web"
    },
    es: {
      title: "Crear Código QR para un Enlace Gratis | QR Genius",
      description: "Convierte el enlace de tu web en un código QR gratis. Personaliza los colores o añade un logotipo y descárgalo en PNG o SVG.",
      keywords: "convertir enlace a qr, generador qr url, qr pagina web",
      canonicalPath: "/tools/url",
      h1: "Generador de Códigos QR para Enlaces Web"
    }
  },
  wifi: {
    en: {
      title: "Free WiFi QR Code Generator for Guest Access | QR Genius",
      description: "Make a WiFi QR code for guests at home, a café or a hotel. Enter your network details in your browser and download a printable guest sign.",
      keywords: "wifi qr code generator, wifi password qr code generator, qr code to connect to wifi, guest wifi qr code",
      canonicalPath: "/tools/wifi",
      h1: "Free WiFi QR Code Generator for Guests"
    },
    ar: {
      title: "مولد QR للواي فاي مجاناً | مشاركة الشبكة بالمسح | QR Genius",
      description: "أنشئ رمز QR لشبكة Wi-Fi كي يتصل الضيوف دون كتابة كلمة المرور. خصّص الرمز وشاركه في المنزل أو المكتب أو المقهى.",
      keywords: "باركود واي فاي, مشاركة شبكة نت qr, اتصال فوري بالواي فاي",
      canonicalPath: "/tools/wifi",
      h1: "مولد رموز QR للاتصال بشبكات الواي فاي"
    },
    fr: {
      title: "QR Code Wi-Fi Gratuit : Générateur en Ligne | QR Genius",
      description: "Générez gratuitement un QR code Wi-Fi avec le nom du réseau et son mot de passe. Vos invités peuvent le scanner pour se connecter sans saisir le mot de passe.",
      keywords: "qr code wifi gratuit, connexion directe wifi, qr reseau invite",
      canonicalPath: "/tools/wifi",
      h1: "Créer un QR Code Wi-Fi Gratuit pour vos Invités"
    },
    es: {
      title: "Generador QR Wi-Fi Gratis | Conexión al Escanear | QR GENIUS",
      description: "Crea un código QR Wi-Fi para que tus invitados se conecten sin escribir la contraseña. Personalízalo y compártelo en casa, la oficina o tu cafetería.",
      keywords: "qr wifi gratis, conectar a wifi con qr, qr red invitados",
      canonicalPath: "/tools/wifi",
      h1: "Generador de Códigos QR para Conexión Wi-Fi"
    }
  },
  whatsapp: {
    en: {
      title: "Free WhatsApp QR Code Generator with Message | QR Genius",
      description: "Create a WhatsApp QR code with a pre-filled message. Check the chat link, download a free PNG and print it on a menu or business card.",
      keywords: "whatsapp qr code, wa me qr generator, whatsapp direct chat qr, scan to message whatsapp",
      canonicalPath: "/tools/whatsapp",
      h1: "Free WhatsApp QR Code Generator for Direct Chat"
    },
    ar: {
      title: "مولد QR لواتساب مجاناً | رابط محادثة مباشرة | QR Genius",
      description: "أنشئ رمز QR يفتح محادثة واتساب مع رقمك ورسالة اختيارية جاهزة. شاركه على المنشورات أو القوائم أو مواد العمل.",
      keywords: "باركود واتساب, رابط واتس مباشر, محادثة فورية qr",
      canonicalPath: "/tools/whatsapp",
      h1: "مولد رموز QR لمحادثات واتساب المباشرة"
    },
    fr: {
      title: "QR Code WhatsApp Gratuit : Générateur en Ligne | QR Genius",
      description: "Créez un QR code qui ouvre une discussion WhatsApp avec votre numéro et un message facultatif. Partagez-le sur vos menus ou supports professionnels.",
      keywords: "qr code whatsapp, lien direct whatsapp, scanner pour discuter whatsapp",
      canonicalPath: "/tools/whatsapp",
      h1: "Créer un QR Code WhatsApp pour une Discussion Directe"
    },
    es: {
      title: "Generador QR WhatsApp Gratis | Enlace para Chatear | QR GENIUS",
      description: "Crea un código QR que abre un chat de WhatsApp con tu número y un mensaje opcional. Compártelo en folletos, menús o materiales comerciales.",
      keywords: "qr whatsapp gratis, escanear chat whatsapp, enlace directo whatsapp",
      canonicalPath: "/tools/whatsapp",
      h1: "Generador de Códigos QR para Chat Directo de WhatsApp"
    }
  },
  business: {
    en: {
      title: "Free vCard QR Code Generator for Business Cards | QR Genius",
      description: "Create a free vCard QR code for a business, name or visiting card. Add your name, company, phone and email, then download PNG, SVG or PDF for print.",
      keywords: "business card qr code, qr code business card, business card qr code generator, vcard qr code generator, create a vcard qr code, contact qr code generator, digital business card qr",
      canonicalPath: "/tools/business-vcard",
      h1: "Free Business Card QR Code Generator (vCard)"
    },
    ar: {
      title: "مولد QR لبطاقة العمل الرقمية vCard مجاناً | QR Genius",
      description: "أنشئ رمز QR لبطاقة عملك الرقمية مع الاسم والهاتف والبريد والشركة. يمكن مسح الرمز لفتح بيانات الاتصال وحفظها على هاتف متوافق.",
      keywords: "بطاقة عمل ذكية qr, باركود vcard, حفظ جهة اتصال بالباركود",
      canonicalPath: "/tools/business-vcard",
      h1: "مولد رموز QR لبطاقات العمل وجهات الاتصال vCard"
    },
    fr: {
      title: "QR Code Carte de Visite Gratuit (vCard) | QR Genius",
      description: "Créez un QR code vCard avec vos coordonnées. Vos contacts peuvent le scanner pour ouvrir votre fiche et l’enregistrer sur un téléphone compatible.",
      keywords: "qr code vcard, carte de visite numerique qr, enregistrer contact qr",
      canonicalPath: "/tools/business-vcard",
      h1: "Créer un QR Code pour Carte de Visite (vCard)"
    },
    es: {
      title: "Generador QR vCard Gratis | Tarjeta de Visita Digital | QR GENIUS",
      description: "Crea un código QR vCard con tus datos de contacto. Otras personas pueden escanearlo para abrir tu ficha y guardarla en un teléfono compatible.",
      keywords: "qr vcard, tarjeta de presentacion qr, guardar contacto con qr",
      canonicalPath: "/tools/business-vcard",
      h1: "Generador de Códigos QR para Tarjetas de Contacto vCard"
    }
  },
  about: {
    en: {
      title: "About QR Genius | How Our Free QR Codes Work",
      description: "Learn how QR Genius creates static QR codes in your browser, what stays on your device and why a printed code needs a working destination link.",
      keywords: "about qr genius, private qr code generator, client side qr, free safe qr codes",
      canonicalPath: "/about",
      h1: "About QR GENIUS & Our Privacy Commitment"
    },
    ar: {
      title: "عن كيو آر جينيوس – مهمتنا وبنيتنا البرمجية القائمة على حماية الخصوصية",
      description: "تعرف على كيفية إنشاء رموز QR داخل متصفحك وحفظ سجل الرموز الأخيرة محلياً على جهازك.",
      keywords: "عن كيو ار جينيوس, خصوصية الباركود, امان توليد qr",
      canonicalPath: "/about",
      h1: "عن كيو آر جينيوس والتزامنا بحماية الخصوصية"
    },
    fr: {
      title: "À propos de QR GENIUS – Notre Mission & Confidentialité Locale",
      description: "Découvrez comment QR GENIUS crée les codes QR dans votre navigateur et conserve localement l’historique récent sur votre appareil.",
      keywords: "a propos qr genius, generateur qr prive, confidentialite qr code",
      canonicalPath: "/about",
      h1: "À propos de QR GENIUS & Confidentialité"
    },
    es: {
      title: "Sobre QR GENIUS – Nuestra Misión y Privacidad en el Navegador",
      description: "Descubra cómo QR GENIUS crea códigos QR en su navegador y guarda localmente el historial reciente en su dispositivo.",
      keywords: "sobre qr genius, privacidad qr, generador qr seguro",
      canonicalPath: "/about",
      h1: "Sobre QR GENIUS y Nuestro Compromiso de Privacidad"
    }
  },
  contact: {
    en: {
      title: "Contact QR GENIUS Support & Enterprise Inquiries",
      description: "Get in touch with the QR GENIUS engineering and support team for feedback, enterprise API integrations, or feature requests.",
      keywords: "contact qr genius, qr code support, enterprise qr inquiries",
      canonicalPath: "/contact",
      h1: "Contact Our Team"
    },
    ar: {
      title: "اتصل بفريق دعم واستفسارات كيو آر جينيوس",
      description: "تواصل مع فريق الدعم الفني والتطوير في كيو آر جينيوس للمقترحات أو استفسارات الأعمال والحلول المخصصة.",
      keywords: "اتصل بنا, دعم كيو ار, استفسارات المؤسسات",
      canonicalPath: "/contact",
      h1: "تواصل مع فريق كيو آر جينيوس"
    },
    fr: {
      title: "Contacter le Support & Équipe QR GENIUS",
      description: "Contactez notre équipe technique pour toute suggestion, demande de fonctionnalités ou intégration d'entreprise.",
      keywords: "contact qr genius, support qr code, demande entreprise qr",
      canonicalPath: "/contact",
      h1: "Contacter Notre Équipe"
    },
    es: {
      title: "Contacto y Soporte de QR GENIUS",
      description: "Póngase en contacto con el equipo de soporte e ingeniería de QR GENIUS para comentarios o consultas empresariales.",
      keywords: "contacto qr genius, soporte codigo qr, consultas empresariales",
      canonicalPath: "/contact",
      h1: "Póngase en Contacto con Nosotros"
    }
  },
  privacy: {
    en: {
      title: "Privacy Policy – QR Data, Browser Storage & Contact Form | QR GENIUS",
      description: "Learn how QR GENIUS processes QR content in your browser, stores history locally, and handles contact form messages.",
      keywords: "qr genius privacy policy, no tracking qr, client side security",
      canonicalPath: "/privacy",
      h1: "Privacy Policy"
    },
    ar: {
      title: "سياسة الخصوصية – بيانات QR والتخزين المحلي ونموذج التواصل | كيو آر جينيوس",
      description: "توضح السياسة معالجة محتوى QR في المتصفح، وحفظ السجل محلياً، والتعامل مع رسائل نموذج التواصل.",
      keywords: "سياسة خصوصية qr, حماية بيانات الباركود",
      canonicalPath: "/privacy",
      h1: "سياسة الخصوصية"
    },
    fr: {
      title: "Politique de Confidentialité – Données QR, Stockage et Contact | QR GENIUS",
      description: "Découvrez comment le contenu QR est traité dans le navigateur, comment l’historique y est stocké et comment les messages de contact sont traités.",
      keywords: "politique confidentialite qr code, securite donnees qr",
      canonicalPath: "/privacy",
      h1: "Politique de Confidentialité"
    },
    es: {
      title: "Política de Privacidad – Datos QR, Almacenamiento y Contacto | QR GENIUS",
      description: "Conoce cómo se procesa el contenido QR en el navegador, cómo se guarda el historial localmente y cómo se gestionan los mensajes de contacto.",
      keywords: "politica privacidad qr, seguridad codigo qr local",
      canonicalPath: "/privacy",
      h1: "Política de Privacidad"
    }
  },
  terms: {
    en: {
      title: "Terms of Service – Personal and Commercial Use | QR GENIUS",
      description: "Terms and conditions for creating and using QR codes with QR GENIUS for personal or commercial purposes.",
      keywords: "qr genius terms, commercial use qr code, free qr license",
      canonicalPath: "/terms",
      h1: "Terms of Service"
    },
    ar: {
      title: "شروط الاستخدام – استخدام مجاني تجاري وشخصي | كيو آر جينيوس",
      description: "شروط استخدام كيو آر جينيوس. جميع الرموز المنشأة مجانية للاستخدام التجاري والشخصي والترويجي دون أي رسوم.",
      keywords: "شروط الاستخدام, ترخيص كيو ار مجاني",
      canonicalPath: "/terms",
      h1: "شروط الاستخدام"
    },
    fr: {
      title: "Conditions d'Utilisation – Usage Commercial & Personnel Gratuit | QR GENIUS",
      description: "Conditions d'utilisation de QR GENIUS. Tous les codes générés sont utilisables librement à titre professionnel et personnel.",
      keywords: "conditions utilisation qr, licence qr code gratuite",
      canonicalPath: "/terms",
      h1: "Conditions d'Utilisation"
    },
    es: {
      title: "Términos de Servicio – Uso Comercial y Personal Gratuito | QR GENIUS",
      description: "Términos del servicio de QR GENIUS. Todos los códigos QR generados son de libre uso para fines comerciales y personales.",
      keywords: "terminos servicio qr, licencia gratuita codigo qr",
      canonicalPath: "/terms",
      h1: "Términos de Servicio"
    }
  },
  faq: {
    en: {
      title: "Frequently Asked Questions (FAQ) – QR Codes & Formats | QR GENIUS",
      description: "Answers to common questions about QR code lifespans, vector SVG print quality, Wi-Fi compatibility, and dynamic vs static codes.",
      keywords: "qr code faq, do qr codes expire, high resolution qr print, wifi qr guide",
      canonicalPath: "/faq",
      h1: "Frequently Asked Questions"
    },
    ar: {
      title: "الأسئلة الشائعة حول رموز الاستجابة السريعة QR | كيو آر جينيوس",
      description: "إجابات تفصيلية عن صلاحية الرموز، جودة الطباعة المتجهية SVG، توافق شبكات الواي فاي، والفرق بين الرموز الثابتة والديناميكية.",
      keywords: "اسئلة شائعة كيو ار, هل ينتهي باركود qr, طباعة باركود svg",
      canonicalPath: "/faq",
      h1: "الأسئلة الشائعة"
    },
    fr: {
      title: "Foire Aux Questions (FAQ) sur les QR Codes | QR GENIUS",
      description: "Réponses aux questions fréquentes sur la durée de vie des codes, la qualité vectorielle SVG et la compatibilité smartphone.",
      keywords: "faq qr code, est-ce que les qr codes expirent, impression qr svg",
      canonicalPath: "/faq",
      h1: "Foire Aux Questions"
    },
    es: {
      title: "Preguntas Frecuentes (FAQ) sobre Códigos QR | QR GENIUS",
      description: "Respuestas a dudas comunes sobre caducidad de códigos, calidad de impresión vectorial SVG y compatibilidad móvil.",
      keywords: "preguntas frecuentes qr, caducan los codigos qr, imprimir qr vector",
      canonicalPath: "/faq",
      h1: "Preguntas Frecuentes"
    }
  },
  sitemap: {
    en: {
      title: "XML Sitemap & URL Architecture | QR GENIUS",
      description: "Indexable XML sitemap directory for search engines and crawlers covering all multilingual QR tools and resource pages.",
      keywords: "qr genius sitemap, xml sitemap, indexable pages",
      canonicalPath: "/sitemap",
      h1: "XML Sitemap & Site Directory"
    },
    ar: {
      title: "خريطة الموقع XML وهيكل الروابط | كيو آر جينيوس",
      description: "دليل خريطة الموقع XML لمحركات البحث وفهارس الأرشفة بجميع اللغات المدعومة.",
      keywords: "خريطة الموقع, sitemap xml",
      canonicalPath: "/sitemap",
      h1: "خريطة الموقع XML"
    },
    fr: {
      title: "Plan de Site XML & Structure des Pages | QR GENIUS",
      description: "Index XML complet pour moteurs de recherche répertoriant tous nos outils et pages multilingues.",
      keywords: "plan de site xml, sitemap qr genius",
      canonicalPath: "/sitemap",
      h1: "Plan de Site XML"
    },
    es: {
      title: "Mapa del Sitio XML y Arquitectura de Enlaces | QR GENIUS",
      description: "Directorio XML indexable para motores de búsqueda con todas las páginas y herramientas multilingües.",
      keywords: "mapa del sitio xml, sitemap qr",
      canonicalPath: "/sitemap",
      h1: "Mapa del Sitio XML"
    }
  },
  robots: {
    en: {
      title: "Robots.txt Directive & Crawl Guidelines | QR GENIUS",
      description: "Directives for search engine web crawlers, robots, and automated indexing bots.",
      keywords: "robots.txt, crawl directives, search indexing",
      canonicalPath: "/robots",
      h1: "Robots.txt Crawl Directive"
    },
    ar: {
      title: "ملف Robots.txt وتوجيهات محركات البحث | كيو آر جينيوس",
      description: "توجيهات ملف robots.txt لمحركات البحث وعناكب الفهرسة.",
      keywords: "ملف robots txt, فهرسة محركات البحث",
      canonicalPath: "/robots",
      h1: "توجيهات ملف Robots.txt"
    },
    fr: {
      title: "Fichier Robots.txt & Directives d'Indexation | QR GENIUS",
      description: "Directives d'indexation pour les moteurs de recherche et robots d'exploration.",
      keywords: "robots txt, directives indexation google",
      canonicalPath: "/robots",
      h1: "Directives Robots.txt"
    },
    es: {
      title: "Directivas de Robots.txt y Rastreo | QR GENIUS",
      description: "Directivas de rastreo e indexación para robots y motores de búsqueda.",
      keywords: "robots txt, indexacion google",
      canonicalPath: "/robots",
      h1: "Directivas de Robots.txt"
    }
  }
};

const SEO_LANGUAGES: Language[] = ['en', 'ar', 'fr', 'es'];

function getLocalizedPath(path: string, lang: Language): string {
  if (lang === 'en') return path;
  return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

export function updateDocumentSEO(pageId: PageId, lang: Language) {
  const meta = SEO_METADATA[pageId]?.[lang] || SEO_METADATA.home.en;
  const baseUrl = 'https://getqrgenius.com';
  const canonicalUrl = `${baseUrl}${getLocalizedPath(meta.canonicalPath, lang)}`;

  document.title = meta.title;

  let descTag = document.querySelector('meta[name="description"]');
  if (!descTag) {
    descTag = document.createElement('meta');
    descTag.setAttribute('name', 'description');
    document.head.appendChild(descTag);
  }
  descTag.setAttribute('content', meta.description);

  const setMeta = (selector: string, value: string) => {
    let tag = document.querySelector(selector);
    if (!tag) {
      tag = document.createElement('meta');
      const [key, name] = selector.match(/\[(property|name)="([^"]+)"\]/)?.slice(1) || [];
      if (key && name) tag.setAttribute(key, name);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', value);
  };

  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
  SEO_LANGUAGES.forEach((locale) => {
    const alternate = document.createElement('link');
    alternate.rel = 'alternate';
    alternate.hreflang = locale;
    alternate.href = `${baseUrl}${getLocalizedPath(meta.canonicalPath, locale)}`;
    document.head.appendChild(alternate);
  });
  const defaultAlternate = document.createElement('link');
  defaultAlternate.rel = 'alternate';
  defaultAlternate.hreflang = 'x-default';
  defaultAlternate.href = `${baseUrl}${getLocalizedPath(meta.canonicalPath, 'en')}`;
  document.head.appendChild(defaultAlternate);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

export function generateSitemapXML(): string {
  const baseUrl = 'https://getqrgenius.com';
  const pages: PageId[] = ['home', 'generator', 'scanner', 'bulk', 'menu', 'image-resizer', 'image-compressor', 'images-to-pdf', 'url', 'wifi', 'whatsapp', 'business', 'about', 'contact', 'privacy', 'terms', 'faq'];
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

  for (const page of pages) {
    for (const locale of SEO_LANGUAGES) {
      const path = SEO_METADATA[page][locale].canonicalPath;
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}${getLocalizedPath(path, locale)}</loc>\n`;
      for (const alternateLocale of SEO_LANGUAGES) {
        xml += `    <xhtml:link rel="alternate" hreflang="${alternateLocale}" href="${baseUrl}${getLocalizedPath(path, alternateLocale)}" />\n`;
      }
      xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${getLocalizedPath(path, 'en')}" />\n`;
      xml += `  </url>\n`;
    }
  }

  xml += `</urlset>`;
  return xml;
}

export function generateRobotsTxt(): string {
  const baseUrl = 'https://getqrgenius.com';
  return `# Robots.txt for QR GENIUS
User-agent: *
Allow: /
Allow: /generator
Allow: /tools/
Allow: /about
Allow: /faq
Allow: /privacy
Allow: /terms

Sitemap: ${baseUrl}/sitemap.xml
`;
}
