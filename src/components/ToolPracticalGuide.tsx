import { PrintCheck } from './PrintCheck';
import React from 'react';
import type { Language } from '../types';

type GuideTool = 'url' | 'wifi';
type GuideCopy = {
  heading: string;
  intro: string;
  useCasesHeading: string;
  useCases: { title: string; body: string }[];
  mistakesHeading: string;
  mistakes: string[];
  printHeading: string;
  print: string;
  privacyHeading: string;
  privacy: string;
};
const guides: Record<Language, Record<GuideTool, GuideCopy>> = {
  en: {
    url: {
      heading: 'Plan a website QR code that works after printing',
      intro: 'A URL QR code is useful when the next step is a webpage: reading a menu, checking a product, booking a room or registering for an event. Before generating it, open the destination on a phone and confirm that it loads without an account, an editor session or a temporary preview. Use the final public HTTPS address so the code leads visitors to the page you intend them to see.',
      useCasesHeading: 'Practical ways to use a URL QR code',
      useCases: [
        { title: 'Restaurants and cafés', body: 'Place a code on a table card to open a mobile menu, allergen details or a seasonal menu. Keep the menu page readable on a small screen and update the page itself when prices change.' },
        { title: 'Hotels and rentals', body: 'Link a welcome card to check-in guidance, house rules, local recommendations or a booking page. Use a separate Wi-Fi QR code when the goal is to connect a guest device to a network.' },
        { title: 'Retail and product packaging', body: 'Send shoppers to care instructions, product specifications, warranty information or a demonstration video. Keep the destination relevant to the exact product and avoid links that require staff-only access.' },
        { title: 'Events and professionals', body: 'Use a poster or business card to open registration, an event schedule, a portfolio or a map. Test the page on mobile data as well as Wi-Fi so you know it is publicly reachable.' }
      ],
      mistakesHeading: 'Common URL QR code mistakes',
      mistakes: [
        'Do not use a private preview, editing link or page that requires a sign-in. Visitors who scan a printed code should reach a public page.',
        'Avoid pasting a temporary campaign URL that will be deleted. If you need to change the destination later, use a short URL on a domain you control and update its redirect yourself.',
        'A long URL can create a denser QR pattern. Keep the destination concise where possible, but do not remove required parameters or send people to an unrelated generic homepage.',
        'Low contrast, a large centre logo or a missing clear margin can make scanning unreliable. Keep the logo modest and scan the downloaded file before printing.'
      ],
      printHeading: 'Printing and scan testing',
      print: 'For ordinary flyers, about 2.5 cm (1 inch) square is a practical starting point for a short URL, not a universal minimum. Increase the size for longer addresses, glossy surfaces, wall signs or scans from farther away. Preserve a clear quiet zone of at least four QR modules on every side; do not let text, borders or artwork enter it. Export SVG for a print shop or a high-resolution PNG for common documents. Print one sample at the final size and scan it with more than one phone before ordering a batch.',
      privacyHeading: 'What the QR code reveals',
      privacy: 'The URL is encoded in the QR pattern and can be read by anyone who scans it. QR GENIUS creates the code in your browser; the URL is not sent to our servers for QR generation. Do not encode private account links, password-reset links, session tokens or confidential customer records. If you add UTM parameters, remember that those values are part of the visible destination URL.'
    },
    wifi: {
      heading: 'Share Wi-Fi access without exposing your main network',
      intro: 'A Wi-Fi QR code packages the network name (SSID), security type and password in a format supported by many recent phones. A guest scans the printed code and may see a prompt to join, rather than typing every character. The code does not bypass a captive portal, repair weak coverage or make an unsupported device compatible, so test the complete connection process before displaying it.',
      useCasesHeading: 'Where a Wi-Fi QR code is useful',
      useCases: [
        { title: 'Hotels, riads and holiday rentals', body: 'Put a guest-network code in the welcome folder or near the desk. A separate guest network helps keep visitors away from staff devices and private equipment.' },
        { title: 'Cafés and restaurants', body: 'Display a small card on the counter or table so customers can join the guest network. Make sure the sign is visible without blocking menus, payment instructions or emergency information.' },
        { title: 'Offices and meeting rooms', body: 'Give visitors access to a dedicated visitor network. Ask the network administrator to confirm isolation and access limits before printing a code for public use.' },
        { title: 'Events and shared spaces', body: 'Use a temporary guest network for attendees, then change or disable its password after the event. Replace printed codes whenever the network credentials change.' }
      ],
      mistakesHeading: 'Common Wi-Fi QR code mistakes',
      mistakes: [
        'The SSID must match the router exactly, including spaces, punctuation and capital letters. A hidden network may need additional setup and is not a good assumption for a simple guest sign.',
        'Select the security type used by the router. Choosing WPA when the network uses a different mode, or entering an old password, can prevent the connection prompt from working.',
        'A QR scan does not guarantee internet access. Captive portals, device restrictions, weak signal or unsupported camera software may still require a manual connection or browser sign-in.',
        'Never publish the password for your primary home or business network. Create a separate guest network and treat every printed copy as if it were a copy of that network password.'
      ],
      printHeading: 'Printing and testing a Wi-Fi code',
      print: 'Around 3 cm (1.2 inches) square is a practical starting point for a simple guest Wi-Fi code; use a larger print for long passwords, distant scans or a busy environment. Keep at least four QR modules of clear quiet zone around every edge and use dark code modules on a light, matte background. Avoid tiny table tents, folds, glossy reflections and logos that cover the pattern. Test with a phone that is not already connected, then confirm that it joins the correct network and reaches the internet.',
      privacyHeading: 'Wi-Fi password and browser privacy',
      privacy: 'The network password is stored inside the QR code. Anyone who can photograph or scan the sign may be able to use those credentials, so place it only where intended guests can see it and rotate the guest password when needed. QR generation takes place in your browser; the Wi-Fi details are not sent to QR GENIUS servers to create the code. Recent-code history may remain in your browser on that device until you clear it.'
    }
  },
  ar: {
    url: {
      heading: 'خطّط لرمز رابط يعمل بعد الطباعة',
      intro: 'يفيد رمز QR للرابط عندما تريد توجيه الزائر إلى صفحة ويب، مثل قائمة طعام أو تفاصيل منتج أو حجز غرفة أو تسجيل فعالية. قبل إنشاء الرمز، افتح الوجهة على هاتف وتأكد من أنها تعمل دون تسجيل دخول أو جلسة تحرير أو رابط معاينة مؤقت. استخدم عنوان HTTPS عاماً ونهائياً حتى يصل الزائر إلى الصفحة الصحيحة.',
      useCasesHeading: 'استخدامات عملية لرمز الرابط',
      useCases: [
        { title: 'المطاعم والمقاهي', body: 'ضع الرمز على بطاقة الطاولة لفتح قائمة رقمية أو معلومات الحساسية أو قائمة موسمية. اجعل الصفحة سهلة القراءة على الهاتف، وحدّث محتوى الصفحة عند تغيير الأسعار.' },
        { title: 'الفنادق والإيجارات السياحية', body: 'اربط بطاقة الترحيب بإرشادات الوصول أو قواعد الإقامة أو توصيات محلية أو صفحة الحجز. استخدم رمز Wi-Fi منفصلاً عندما يكون الهدف هو ربط جهاز النزيل بالشبكة.' },
        { title: 'المتاجر وعبوات المنتجات', body: 'وجّه المتسوق إلى تعليمات العناية أو مواصفات المنتج أو الضمان أو فيديو توضيحي. تأكد من أن الرابط يخص المنتج نفسه ولا يتطلب صلاحيات الموظفين.' },
        { title: 'الفعاليات والمهنيون', body: 'استخدم ملصقاً أو بطاقة عمل لفتح التسجيل أو برنامج الفعالية أو معرض الأعمال أو الخريطة. اختبر الصفحة عبر بيانات الهاتف أيضاً للتأكد من أنها متاحة للعامة.' }
      ],
      mistakesHeading: 'أخطاء شائعة في رموز روابط المواقع',
      mistakes: [
        'لا تستخدم رابط معاينة خاصاً أو صفحة تحرير أو وجهة تتطلب تسجيل الدخول؛ يجب أن يصل زائر البطاقة المطبوعة إلى صفحة عامة.',
        'تجنب رابط حملة مؤقتاً سيتم حذفه. إذا أردت تغيير الوجهة لاحقاً، استخدم رابطاً قصيراً على نطاق تتحكم فيه وأدر التحويل بنفسك.',
        'قد يجعل الرابط الطويل نمط QR أكثر كثافة. اختصر الوجهة عند الإمكان، لكن لا تحذف معلمات ضرورية ولا توجّه الزوار إلى صفحة رئيسية لا علاقة لها بالموضوع.',
        'قد يضعف التباين أو الشعار الكبير أو غياب الهامش الواضح موثوقية المسح. اجعل الشعار صغيراً وامسح الملف المنزّل قبل الطباعة.'
      ],
      printHeading: 'الطباعة واختبار المسح',
      print: 'للنشرات العادية، يُعد حجم 2.5 سم تقريباً نقطة بداية عملية لرابط قصير، وليس حداً أدنى مضموناً لكل الحالات. زد الحجم مع الروابط الطويلة أو الأسطح اللامعة أو اللافتات أو المسح من مسافة بعيدة. اترك منطقة هادئة لا تقل عن أربعة وحدات QR حول كل جانب، ولا تسمح للنص أو الإطار أو الزخرفة بالدخول فيها. نزّل SVG للمطبعة أو PNG عالي الدقة للمستندات المعتادة. اطبع عينة بالحجم النهائي وامسحها بأكثر من هاتف قبل طباعة كمية كبيرة.',
      privacyHeading: 'ما الذي يكشفه رمز الرابط؟',
      privacy: 'يُخزّن عنوان URL داخل نمط QR ويمكن لأي شخص يمسحه قراءته. ينشئ QR GENIUS الرمز داخل متصفحك ولا يرسل الرابط إلى خوادمنا لغرض الإنشاء. لا تضع روابط حسابات خاصة أو إعادة تعيين كلمات المرور أو رموز الجلسات أو بيانات العملاء السرية. وإذا أضفت معلمات UTM فتذكر أنها جزء من عنوان الوجهة الظاهر.'
    },
    wifi: {
      heading: 'شارك شبكة Wi-Fi دون كشف شبكتك الرئيسية',
      intro: 'يجمع رمز Wi-Fi اسم الشبكة (SSID) ونوع الحماية وكلمة المرور بصيغة تدعمها هواتف حديثة كثيرة. يمسح الضيف الرمز وقد يظهر له طلب للانضمام بدلاً من كتابة كل حرف. لكن الرمز لا يتجاوز صفحة تسجيل دخول الشبكة ولا يعالج ضعف التغطية ولا يجعل جهازاً غير متوافق يدعم الميزة؛ لذلك اختبر الاتصال كاملاً قبل عرضه.',
      useCasesHeading: 'أين يفيد رمز Wi-Fi؟',
      useCases: [
        { title: 'الفنادق والرياضات والشقق السياحية', body: 'ضع رمز شبكة الضيوف في ملف الترحيب أو قرب مكتب الاستقبال. تساعد الشبكة المنفصلة على إبعاد أجهزة الزوار عن أجهزة الموظفين والمعدات الخاصة.' },
        { title: 'المقاهي والمطاعم', body: 'اعرض بطاقة صغيرة على الطاولة أو المنضدة ليتمكن الزبائن من الانضمام إلى شبكة الضيوف. اجعلها واضحة دون حجب القائمة أو تعليمات الدفع أو معلومات السلامة.' },
        { title: 'المكاتب وقاعات الاجتماعات', body: 'وفّر للزوار شبكة مخصصة لهم. اطلب من مسؤول الشبكة تأكيد العزل وحدود الوصول قبل طباعة رمز للاستخدام العام.' },
        { title: 'الفعاليات والمساحات المشتركة', body: 'استخدم شبكة ضيوف مؤقتة للحضور، ثم غيّر كلمة مرورها أو أوقفها بعد الفعالية. استبدل الرموز المطبوعة عند تغيير بيانات الشبكة.' }
      ],
      mistakesHeading: 'أخطاء شائعة في رموز Wi-Fi',
      mistakes: [
        'يجب أن يطابق اسم الشبكة SSID إعدادات الموجّه تماماً، بما في ذلك المسافات وعلامات الترقيم والأحرف الكبيرة. وقد تحتاج الشبكة المخفية إلى إعداد إضافي.',
        'اختر نوع الحماية المستخدم فعلياً في الموجّه. اختيار WPA لشبكة تستخدم نمطاً مختلفاً أو إدخال كلمة مرور قديمة قد يمنع ظهور طلب الاتصال.',
        'لا يضمن مسح الرمز الوصول إلى الإنترنت؛ فقد تتطلب بوابة الدخول أو قيود الجهاز أو ضعف الإشارة أو تطبيق الكاميرا إدخال البيانات أو تسجيل الدخول يدوياً.',
        'لا تنشر كلمة مرور شبكتك المنزلية أو التجارية الرئيسية. أنشئ شبكة ضيوف مستقلة وتعامل مع كل نسخة مطبوعة كما لو كانت نسخة من كلمة المرور.'
      ],
      printHeading: 'طباعة رمز Wi-Fi واختباره',
      print: 'يُعد حجم يقارب 3 سم نقطة بداية عملية لرمز شبكة ضيوف بسيط؛ استخدم حجماً أكبر لكلمات المرور الطويلة أو المسح من بعيد أو الأماكن المزدحمة. اترك أربعة وحدات QR على الأقل كهامش هادئ حول الحواف، واستخدم وحدات داكنة على خلفية فاتحة غير لامعة. تجنب البطاقات الصغيرة جداً والطيّات والانعكاسات والشعارات التي تغطي النمط. اختبر الرمز بهاتف غير متصل مسبقاً، ثم تأكد من انضمامه إلى الشبكة الصحيحة ووصوله إلى الإنترنت.',
      privacyHeading: 'خصوصية كلمة مرور Wi-Fi والمتصفح',
      privacy: 'تُضمّن كلمة مرور الشبكة داخل رمز QR. يستطيع كل من يصوّر اللافتة أو يمسحها استخدام بيانات الوصول المحتملة، لذلك ضعها في مكان يراه الضيوف المقصودون فقط وغيّر كلمة مرور شبكة الضيوف عند الحاجة. يتم إنشاء الرمز في متصفحك ولا تُرسل بيانات Wi-Fi إلى خوادم QR GENIUS لإنشائه. وقد يبقى سجل الرموز الأخيرة في متصفح الجهاز حتى تمسحه.'
    }
  },
  fr: {
    url: {
      heading: 'Préparer un QR code URL fiable après impression',
      intro: 'Un QR code URL est utile lorsque l’étape suivante se trouve sur une page web : consulter un menu, vérifier un produit, réserver une chambre ou s’inscrire à un événement. Avant de le créer, ouvrez la destination sur un téléphone et vérifiez qu’elle fonctionne sans compte, session d’édition ni lien d’aperçu temporaire. Utilisez l’adresse HTTPS publique et définitive.',
      useCasesHeading: 'Utilisations concrètes d’un QR code URL',
      useCases: [
        { title: 'Restaurants et cafés', body: 'Placez le code sur une carte de table pour ouvrir un menu mobile, les informations sur les allergènes ou une carte saisonnière. Gardez la page lisible sur téléphone et mettez-la à jour lorsque les prix changent.' },
        { title: 'Hôtels et locations', body: 'Reliez une carte de bienvenue aux consignes d’arrivée, règles du logement, recommandations locales ou réservations. Utilisez un QR code Wi-Fi séparé si le but est de connecter un appareil au réseau.' },
        { title: 'Commerce et emballages', body: 'Dirigez les clients vers les consignes d’entretien, caractéristiques, garanties ou vidéos de démonstration. Vérifiez que le lien concerne le bon produit et ne demande pas un accès réservé au personnel.' },
        { title: 'Événements et professionnels', body: 'Un poster ou une carte de visite peut ouvrir une inscription, un programme, un portfolio ou une carte. Testez aussi la page en données mobiles pour confirmer son accès public.' }
      ],
      mistakesHeading: 'Erreurs fréquentes avec les QR codes URL',
      mistakes: [
        'N’utilisez pas un aperçu privé, un lien d’édition ou une page qui exige une connexion. Les visiteurs doivent pouvoir ouvrir une page publique.',
        'Évitez une URL de campagne temporaire qui sera supprimée. Pour modifier la destination plus tard, utilisez une URL courte sur un domaine que vous gérez et contrôlez vous-même sa redirection.',
        'Une URL longue peut produire un motif plus dense. Gardez une adresse concise si possible, sans supprimer les paramètres nécessaires ni rediriger vers une page d’accueil sans rapport.',
        'Un contraste faible, un grand logo central ou une marge insuffisante peuvent gêner le scan. Réduisez le logo et testez le fichier téléchargé avant impression.'
      ],
      printHeading: 'Impression et test de lecture',
      print: 'Pour un flyer courant, environ 2,5 cm de côté est un point de départ pratique pour une URL courte, pas une taille minimale universelle. Augmentez la taille pour les adresses longues, surfaces brillantes, panneaux ou scans à distance. Gardez une zone de silence d’au moins quatre modules QR sur chaque côté, sans texte ni bordure. Téléchargez le SVG pour un imprimeur ou un PNG haute résolution pour les documents courants. Imprimez un exemplaire à taille réelle et testez-le avec plusieurs téléphones avant le tirage.',
      privacyHeading: 'Ce que révèle le QR code URL',
      privacy: 'L’adresse URL est intégrée au motif et peut être lue par toute personne qui le scanne. QR GENIUS crée le code dans votre navigateur ; l’adresse n’est pas envoyée à nos serveurs pour la génération. N’encodez pas de liens de compte privés, de réinitialisation de mot de passe, de jetons de session ou de dossiers clients confidentiels. Les paramètres UTM font aussi partie de l’adresse visible.'
    },
    wifi: {
      heading: 'Partager le Wi-Fi sans exposer le réseau principal',
      intro: 'Un QR code Wi-Fi rassemble le nom du réseau (SSID), le type de sécurité et le mot de passe dans un format reconnu par de nombreux téléphones récents. Le client scanne le code et peut recevoir une invitation à rejoindre le réseau sans saisir chaque caractère. Le code ne contourne pas un portail captif, ne répare pas une mauvaise couverture et ne rend pas compatible un appareil non pris en charge : testez donc toute la connexion.',
      useCasesHeading: 'Où utiliser un QR code Wi-Fi',
      useCases: [
        { title: 'Hôtels, riads et locations', body: 'Placez le code du réseau invité dans le dossier d’accueil ou près de la réception. Un réseau séparé aide à isoler les appareils des visiteurs de ceux du personnel.' },
        { title: 'Cafés et restaurants', body: 'Affichez une petite carte sur le comptoir ou la table pour permettre aux clients de rejoindre le réseau invité. Ne masquez pas le menu, les consignes de paiement ou les informations de sécurité.' },
        { title: 'Bureaux et salles de réunion', body: 'Proposez un réseau visiteurs dédié. Demandez à l’administrateur de confirmer l’isolation et les limites d’accès avant d’imprimer un code public.' },
        { title: 'Événements et espaces partagés', body: 'Utilisez un réseau invité temporaire pour les participants, puis changez ou désactivez son mot de passe après l’événement. Remplacez les codes imprimés après toute modification.' }
      ],
      mistakesHeading: 'Erreurs fréquentes avec les QR codes Wi-Fi',
      mistakes: [
        'Le SSID doit correspondre exactement au routeur, espaces, ponctuation et majuscules compris. Un réseau masqué peut demander une configuration supplémentaire.',
        'Choisissez le type de sécurité réellement utilisé. Un mauvais mode ou un ancien mot de passe peut empêcher l’invite de connexion de fonctionner.',
        'Le scan ne garantit pas l’accès à Internet. Un portail captif, des restrictions d’appareil, un signal faible ou une application photo incompatible peuvent exiger une connexion manuelle.',
        'Ne publiez jamais le mot de passe de votre réseau principal domestique ou professionnel. Créez un réseau invité séparé et considérez chaque exemplaire imprimé comme une copie du mot de passe.'
      ],
      printHeading: 'Imprimer et tester un QR code Wi-Fi',
      print: 'Environ 3 cm de côté est un point de départ pratique pour un code Wi-Fi invité simple ; augmentez la taille pour les mots de passe longs, les scans à distance ou les lieux fréquentés. Gardez au moins quatre modules QR de zone de silence autour du code et choisissez des modules foncés sur un fond clair mat. Évitez les cartes minuscules, les plis, les reflets et les logos qui couvrent le motif. Testez avec un téléphone qui n’est pas déjà connecté, puis vérifiez l’accès au bon réseau et à Internet.',
      privacyHeading: 'Confidentialité du mot de passe Wi-Fi',
      privacy: 'Le mot de passe est contenu dans le QR code. Toute personne pouvant photographier ou scanner l’affiche peut potentiellement utiliser ces identifiants. Affichez-le uniquement aux visiteurs prévus et changez le mot de passe invité si nécessaire. La génération se fait dans votre navigateur ; les informations Wi-Fi ne sont pas envoyées aux serveurs QR GENIUS. L’historique récent peut rester dans le navigateur de cet appareil jusqu’à sa suppression.'
    }
  },
  es: {
    url: {
      heading: 'Prepara un código QR de URL que funcione después de imprimir',
      intro: 'Un código QR de URL resulta útil cuando el siguiente paso está en una página web: consultar un menú, revisar un producto, reservar una habitación o inscribirse en un evento. Antes de crearlo, abre el destino en un teléfono y comprueba que funciona sin cuenta, sesión de edición ni enlace temporal de vista previa. Utiliza la dirección HTTPS pública y definitiva.',
      useCasesHeading: 'Usos prácticos de un código QR de URL',
      useCases: [
        { title: 'Restaurantes y cafeterías', body: 'Coloca el código en una tarjeta de mesa para abrir un menú móvil, información sobre alérgenos o una carta de temporada. Mantén la página legible en el móvil y actualízala cuando cambien los precios.' },
        { title: 'Hoteles y alojamientos', body: 'Enlaza una tarjeta de bienvenida con instrucciones de llegada, normas, recomendaciones locales o reservas. Utiliza un QR de Wi-Fi separado si el objetivo es conectar un dispositivo a la red.' },
        { title: 'Tiendas y envases', body: 'Dirige a los compradores a instrucciones de cuidado, especificaciones, garantías o vídeos de demostración. Comprueba que el enlace corresponde al producto exacto y no exige acceso del personal.' },
        { title: 'Eventos y profesionales', body: 'Un cartel o una tarjeta de visita puede abrir un registro, programa, portafolio o mapa. Prueba también la página con datos móviles para confirmar que es pública.' }
      ],
      mistakesHeading: 'Errores habituales con códigos QR de URL',
      mistakes: [
        'No utilices una vista previa privada, un enlace de edición ni una página que requiera iniciar sesión. Los visitantes deben poder abrir una página pública.',
        'Evita una URL temporal de campaña que vaya a eliminarse. Si necesitas cambiar el destino más adelante, utiliza una URL corta de un dominio que controles y gestiona tú mismo la redirección.',
        'Una dirección larga puede crear un patrón más denso. Mantén la URL breve cuando sea posible, pero no elimines parámetros necesarios ni envíes a los visitantes a una página de inicio sin relación.',
        'El poco contraste, un logotipo central grande o un margen insuficiente pueden dificultar el escaneo. Reduce el logotipo y prueba el archivo descargado antes de imprimir.'
      ],
      printHeading: 'Impresión y prueba de escaneo',
      print: 'Para folletos habituales, unos 2,5 cm por lado son un punto de partida práctico para una URL corta, no un mínimo universal. Aumenta el tamaño para direcciones largas, superficies brillantes, carteles o escaneos desde lejos. Conserva una zona libre de al menos cuatro módulos QR en cada lado y evita que entren texto o bordes. Descarga SVG para una imprenta o PNG de alta resolución para documentos comunes. Imprime una muestra al tamaño final y pruébala con varios teléfonos antes de hacer muchas copias.',
      privacyHeading: 'Qué revela el código QR de URL',
      privacy: 'La dirección URL queda codificada en el patrón y cualquier persona que escanee el código puede leerla. QR GENIUS genera el código en tu navegador; la dirección no se envía a nuestros servidores para crear el QR. No incluyas enlaces privados de cuentas, restablecimiento de contraseñas, tokens de sesión ni datos confidenciales de clientes. Los parámetros UTM también forman parte de la URL visible.'
    },
    wifi: {
      heading: 'Comparte Wi-Fi sin exponer tu red principal',
      intro: 'Un código QR de Wi-Fi reúne el nombre de red (SSID), el tipo de seguridad y la contraseña en un formato compatible con muchos teléfonos recientes. El huésped escanea el código y puede recibir una solicitud para conectarse sin escribir cada carácter. El código no evita un portal cautivo, no soluciona una cobertura débil ni hace compatible un dispositivo no admitido; por eso debes probar todo el proceso antes de mostrarlo.',
      useCasesHeading: 'Dónde resulta útil un código QR de Wi-Fi',
      useCases: [
        { title: 'Hoteles, riads y alojamientos', body: 'Coloca el código de la red de invitados en la carpeta de bienvenida o junto a recepción. Una red separada ayuda a aislar los dispositivos de los visitantes de los equipos del personal.' },
        { title: 'Cafés y restaurantes', body: 'Muestra una tarjeta pequeña en la barra o la mesa para que los clientes se conecten a la red de invitados. No tapes el menú, las instrucciones de pago ni la información de seguridad.' },
        { title: 'Oficinas y salas de reuniones', body: 'Ofrece una red específica para visitantes. Pide al administrador que confirme el aislamiento y los límites de acceso antes de imprimir un código público.' },
        { title: 'Eventos y espacios compartidos', body: 'Utiliza una red temporal para asistentes y cambia o desactiva su contraseña después del evento. Sustituye los códigos impresos cuando cambien los datos de la red.' }
      ],
      mistakesHeading: 'Errores habituales con códigos QR de Wi-Fi',
      mistakes: [
        'El SSID debe coincidir exactamente con el router, incluidos espacios, signos y mayúsculas. Una red oculta puede requerir una configuración adicional.',
        'Selecciona el tipo de seguridad que utiliza el router. Un modo incorrecto o una contraseña antigua puede impedir que aparezca la solicitud de conexión.',
        'Escanear el código no garantiza el acceso a Internet. Un portal cautivo, restricciones del dispositivo, señal débil o una cámara incompatible pueden exigir una conexión manual.',
        'Nunca publiques la contraseña de tu red principal doméstica o comercial. Crea una red de invitados separada y trata cada copia impresa como si fuera una copia de la contraseña.'
      ],
      printHeading: 'Imprimir y probar un código Wi-Fi',
      print: 'Unos 3 cm por lado son un punto de partida práctico para un código sencillo de invitados; utiliza un tamaño mayor con contraseñas largas, escaneos a distancia o lugares concurridos. Deja al menos cuatro módulos QR de margen libre alrededor y usa módulos oscuros sobre un fondo claro y mate. Evita tarjetas diminutas, pliegues, reflejos y logotipos que cubran el patrón. Pruébalo con un teléfono que no esté conectado y confirma que entra en la red correcta y obtiene Internet.',
      privacyHeading: 'Privacidad de la contraseña Wi-Fi',
      privacy: 'La contraseña de la red queda dentro del código QR. Cualquier persona que pueda fotografiar o escanear el cartel podría utilizar esos datos. Muéstralo solo a los huéspedes previstos y cambia la contraseña de invitados cuando sea necesario. La generación ocurre en tu navegador; los datos Wi-Fi no se envían a los servidores de QR GENIUS. El historial reciente puede permanecer en el navegador de ese dispositivo hasta que lo borres.'
    }
  }
};

export const ToolPracticalGuide: React.FC<{ tool: GuideTool; lang: Language }> = ({ tool, lang }) => {
  const guide = guides[lang][tool];
  return (
    <section id="tool-practical-guide" className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7 space-y-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{guide.heading}</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">{guide.intro}</p>
      </div>
      <div>
        <h3 className="text-base font-bold text-slate-900">{guide.useCasesHeading}</h3>
        <ul className="mt-3 space-y-3">
          {guide.useCases.map((item) => <li key={item.title}>
            <strong className="text-sm text-slate-900">{item.title}:</strong>
            <span className="ms-1 text-sm leading-relaxed text-slate-700">{item.body}</span>
          </li>)}
        </ul>
      </div>
      <div>
        <h3 className="text-base font-bold text-slate-900">{guide.mistakesHeading}</h3>
        <ul className="mt-3 list-disc ps-5 space-y-2 text-sm leading-relaxed text-slate-700">
          {guide.mistakes.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div>
        <h3 className="text-base font-bold text-slate-900">{guide.printHeading}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{guide.print}</p>
      </div>
      <div>
        <h3 className="text-base font-bold text-slate-900">{guide.privacyHeading}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{guide.privacy}</p>
      </div>
      {lang === 'en' && <PrintCheck tool={tool} />}
    </section>
  );
};
