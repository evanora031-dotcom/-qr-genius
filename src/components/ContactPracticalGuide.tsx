import { PrintCheck } from './PrintCheck';
import React from 'react';
import type { Language } from '../types';

type Guide = { title:string; intro:string; usesTitle:string; uses:{title:string;body:string}[]; mistakesTitle:string; mistakes:string[]; printTitle:string; print:string; privacyTitle:string; privacy:string };
const copy: Record<Language, Record<'whatsapp'|'business', Guide>> = {
  en: {
    whatsapp: {
      title:'Create a WhatsApp QR code customers can use with confidence',
      intro:'A WhatsApp QR code opens a chat with a phone number and, optionally, a prepared message. It reduces the effort of finding and saving a business number, but it does not send a message automatically: the visitor reviews the chat and chooses whether to send. Use a number that is active on WhatsApp, include the correct country code, and test the exact link on a phone that is not logged in to the business account.',
      usesTitle:'Practical ways to use a WhatsApp QR code',
      uses:[
        {title:'Restaurants and cafés',body:'Put a code on a takeaway menu or table tent so customers can ask about ingredients, opening hours or an order. Keep the suggested message short and let the customer edit it.'},
        {title:'Hotels and holiday rentals',body:'Add a code to the welcome card for reception questions, late check-in or housekeeping requests. State the service hours so guests know when a reply is likely.'},
        {title:'Retail shops and product packaging',body:'Invite buyers to ask about sizes, availability, delivery or product support. Link to the official business number and avoid asking customers to send payment-card details or passwords.'},
        {title:'Events and service professionals',body:'Use a poster, appointment card or business card to start an enquiry. A prefilled message can identify the event or service, but should not include private information about the visitor.'}
      ],
      mistakesTitle:'Common mistakes to avoid',
      mistakes:[
        'Enter the full international number correctly. Do not add a leading zero from the local dialing format after the country code; compare the result with the number shown in the official WhatsApp profile.',
        'Do not assume a prefilled message is delivered when the code is scanned. WhatsApp opens a draft and the visitor must press Send.',
        'Avoid vague messages such as “Hello” if the team needs context. A short prompt like “I have a question about today’s menu” is more useful, but customers should be free to change it.',
        'Do not print an old employee’s personal number or a number that is not monitored. Check who owns the account, who can answer, and what happens outside business hours.'
      ],
      printTitle:'Print, placement and scan testing',
      print:'For a small counter card, around 2.5–3 cm square is a reasonable starting point, not a universal minimum. Increase the code for posters or scans from a distance. Preserve a clear quiet zone of at least four QR modules on every side; keep borders, text and decorative shapes outside it. Use dark modules on a light matte background, keep any centre logo small, and avoid glossy reflections. Print a proof at the final size and scan it with two different phones. Confirm that the correct WhatsApp account opens, the draft text is readable, and the phone can return to the page without losing context.',
      privacyTitle:'Privacy and customer expectations',
      privacy:'The phone number and optional message are encoded in the QR destination, so anyone who scans or photographs the printed code can read them. Do not place private staff numbers in public materials. QR GENIUS builds the QR payload in the browser; the entered number and message are not sent to our servers for QR generation. The code itself is not a privacy shield: WhatsApp handles the chat after the visitor opens it, under WhatsApp’s own terms and privacy practices. Recent tool history may remain in the browser on that device until it is cleared.'
    },
    business: {
      title:'Make a business card QR code that saves the right contact details',
      intro:'A vCard QR code stores contact fields in a format that many phone cameras and contact apps can recognize. A scan may offer to create a new contact, allowing someone to save your details without typing them. The result depends on the scanner and phone, so keep the essential information accurate and test the downloaded code before sending a design to print. Include only fields you want to share with anyone who receives the card.',
      usesTitle:'Where a vCard QR code helps',
      uses:[
        {title:'Freelancers and consultants',body:'Add a code to a printed card so a prospective client can save your name, role, business email and professional website after a meeting.'},
        {title:'Sales teams and retail staff',body:'Use a consistent work contact card at trade shows or in-store consultations. Prefer a shared business number or role address when staff changes are likely.'},
        {title:'Conferences and networking events',body:'Put the code on a badge, brochure or presentation slide. Keep the printed name and role visible so people can identify the contact before scanning.'},
        {title:'Small businesses and service providers',body:'Add business address, phone and website details to a card or invoice. Check that the map or website destination is current and suitable for public sharing.'}
      ],
      mistakesTitle:'Common vCard mistakes',
      mistakes:[
        'Check every field before generating: a misplaced country code, missing digit or typo in the email address can make the saved contact unusable.',
        'Avoid adding sensitive personal details, private home addresses or notes that are not meant for public distribution. A QR code can be copied as easily as a printed phone number.',
        'Do not fill every optional field just because it is available. A concise contact card is easier to review and less likely to expose outdated information.',
        'A large logo, low contrast or dense contact payload can reduce scan reliability. Keep the logo modest, use a high-contrast design and test the final export.'
      ],
      printTitle:'Business card printing and testing',
      print:'For a standard business card, reserve enough space for a QR code of roughly 2.5 cm square where the layout permits; larger is safer when the card has a textured finish or the code contains many fields. Leave a clear quiet zone of at least four modules around the pattern. Do not place text, trim marks, folds or a border inside that margin. Use dark modules on a light background and avoid a logo that covers the data pattern. Print a proof at actual size, scan it with both iPhone and Android devices if possible, and verify the previewed name, phone, email and website before approving the print run.',
      privacyTitle:'Contact data and browser privacy',
      privacy:'Every field included in the vCard is readable by someone who scans the code; it is not encrypted or access-controlled. Share a work email and business phone rather than private details unless you deliberately want them public. QR GENIUS creates the vCard QR content in your browser and does not send the entered contact fields to our servers for QR generation. A downloaded vCard file is saved by your browser to the location you choose, and recent tool history may remain locally on that device until cleared.'
    }
  },
  ar: {
    whatsapp: {
      title:'أنشئ رمز واتساب QR يسهل على العملاء استخدامه',
      intro:'يفتح رمز واتساب محادثة مع رقم هاتف، ويمكن أن يتضمن رسالة مقترحة. يساعد ذلك العميل على الوصول إلى نشاطك دون البحث عن الرقم وحفظه، لكنه لا يرسل الرسالة تلقائياً؛ إذ يراجع الزائر المحادثة ويختار الإرسال بنفسه. استخدم رقماً نشطاً على واتساب، وأدخل رمز الدولة الصحيح، واختبر الرابط على هاتف لا يستخدم حساب النشاط التجاري.',
      usesTitle:'استخدامات عملية لرمز واتساب',
      uses:[
        {title:'المطاعم والمقاهي',body:'ضع الرمز على قائمة الطعام أو بطاقة الطاولة لطرح أسئلة عن المكونات أو ساعات العمل أو الطلبات. اجعل الرسالة المقترحة قصيرة واترك للعميل حرية تعديلها.'},
        {title:'الفنادق والإيجارات السياحية',body:'أضف الرمز إلى بطاقة الترحيب لاستفسارات الاستقبال أو الوصول المتأخر أو طلبات التنظيف. وضّح ساعات الخدمة حتى يعرف النزيل متى يتوقع الرد.'},
        {title:'المتاجر والمنتجات',body:'اسمح للمشتري بالسؤال عن المقاسات أو التوفر أو التوصيل أو الدعم. استخدم رقم النشاط الرسمي ولا تطلب إرسال بيانات البطاقات البنكية أو كلمات المرور.'},
        {title:'الفعاليات والمهنيون',body:'استخدم ملصقاً أو بطاقة موعد أو بطاقة عمل لبدء الاستفسار. يمكن للرسالة الجاهزة تحديد الفعالية أو الخدمة دون تضمين معلومات شخصية عن الزائر.'}
      ],
      mistakesTitle:'أخطاء شائعة يجب تجنبها',
      mistakes:[
        'أدخل الرقم الدولي كاملاً وبشكل صحيح. لا تضف الصفر المحلي بعد رمز الدولة، وقارن الرقم ببيانات حساب واتساب الرسمي.',
        'لا تفترض أن مسح الرمز يرسل الرسالة. يفتح واتساب مسودة، وعلى الزائر الضغط على إرسال بنفسه.',
        'تجنب الرسائل الغامضة مثل «مرحباً» إذا كان الفريق يحتاج إلى معرفة سبب التواصل. استخدم اقتراحاً قصيراً واضحاً مع السماح للعميل بتغييره.',
        'لا تطبع رقم موظف سابق أو رقماً لا تتم متابعته. تأكد ممن يدير الحساب ومن يجيب عن الرسائل خارج ساعات العمل.'
      ],
      printTitle:'الطباعة والمكان واختبار المسح',
      print:'لبطاقة صغيرة على المنضدة، يعد حجم 2.5 إلى 3 سم تقريباً نقطة بداية مناسبة وليس حداً أدنى مضموناً. كبّر الرمز للملصقات أو المسح من بعيد. اترك هامشاً هادئاً لا يقل عن أربعة وحدات QR حول كل جانب، وأبعد النصوص والإطارات والزخارف عنه. استخدم وحدات داكنة على خلفية فاتحة غير لامعة، واجعل الشعار المركزي صغيراً. اطبع عينة بالحجم النهائي وامسحها بهاتفين مختلفين. تأكد من فتح حساب واتساب الصحيح وظهور نص الرسالة بوضوح.',
      privacyTitle:'الخصوصية وتوقعات العملاء',
      privacy:'يُشفّر رقم الهاتف والرسالة الاختيارية داخل وجهة QR، ويمكن لأي شخص يمسح الرمز أو يصور البطاقة قراءتهما. لا تنشر أرقام الموظفين الخاصة. ينشئ QR GENIUS بيانات الرمز داخل المتصفح ولا يرسل الرقم والرسالة إلى خوادمه لغرض الإنشاء. بعد فتح المحادثة، يتولى واتساب معالجتها وفق شروطه وسياسة خصوصيته. وقد يبقى سجل الأدوات الأخيرة في متصفح الجهاز حتى تمسحه.'
    },
    business: {
      title:'أنشئ رمز QR لبطاقة عمل يحفظ بيانات الاتصال الصحيحة',
      intro:'يخزن رمز vCard بيانات الاتصال بصيغة تستطيع كثير من كاميرات الهواتف وتطبيقات جهات الاتصال قراءتها. قد يعرض المسح خيار إنشاء جهة اتصال جديدة، ليحفظ الشخص بياناتك دون كتابتها يدوياً. تختلف النتيجة حسب الهاتف والتطبيق، لذلك راجع الحقول واختبر الرمز قبل إرسال التصميم إلى المطبعة. أدرج فقط المعلومات التي تريد مشاركتها مع كل من يحصل على البطاقة.',
      usesTitle:'أين تفيد بطاقة vCard؟',
      uses:[
        {title:'المستقلون والاستشاريون',body:'أضف الرمز إلى بطاقة مطبوعة ليحفظ العميل اسمك ومهنتك وبريد العمل وموقعك بعد الاجتماع.'},
        {title:'فرق المبيعات والمتاجر',body:'استخدم بطاقة اتصال مهنية موحدة في المعارض أو الاستشارات داخل المتجر. فضّل رقم العمل المشترك إذا كان الموظفون يتغيرون.'},
        {title:'المؤتمرات والفعاليات',body:'ضع الرمز على الشارة أو الكتيب أو شريحة العرض. أبقِ الاسم والمسمى الوظيفي ظاهرين حتى يتعرف الشخص على صاحب البطاقة قبل المسح.'},
        {title:'المشاريع الصغيرة ومقدمو الخدمات',body:'أضف عنوان النشاط والهاتف والموقع إلى البطاقة أو الفاتورة، وتأكد من أن العنوان الإلكتروني والروابط محدثة ومناسبة للنشر.'}
      ],
      mistakesTitle:'أخطاء شائعة في vCard',
      mistakes:[
        'راجع كل حقل قبل الإنشاء؛ فرمز دولة خاطئ أو رقم ناقص أو خطأ في البريد قد يجعل جهة الاتصال غير صالحة.',
        'لا تضف بيانات شخصية حساسة أو عنوان المنزل الخاص أو ملاحظات غير مخصصة للنشر. يمكن نسخ الرمز مثلما يمكن نسخ رقم مطبوع.',
        'لا تملأ كل الحقول الاختيارية لمجرد توفرها. البطاقة المختصرة أسهل في المراجعة وأقل عرضة لاحتواء معلومات قديمة.',
        'قد يقلل الشعار الكبير أو التباين الضعيف أو كثرة البيانات من موثوقية المسح. استخدم تبايناً واضحاً واختبر الملف النهائي.'
      ],
      printTitle:'طباعة بطاقة العمل واختبارها',
      print:'في بطاقة العمل القياسية، حاول تخصيص مساحة لرمز يقارب 2.5 سم مربع متى سمح التصميم؛ ويكون الحجم الأكبر أكثر أماناً مع الورق ذي الملمس أو البيانات الكثيرة. اترك أربعة وحدات QR على الأقل كهامش هادئ حول النمط. لا تضع نصاً أو علامات قص أو طيات داخل الهامش. استخدم وحدات داكنة على خلفية فاتحة ولا تجعل الشعار يغطي النمط. اطبع عينة بالحجم الحقيقي وامسحها بهواتف مختلفة، ثم تحقق من الاسم والهاتف والبريد والموقع قبل اعتماد الطباعة.',
      privacyTitle:'بيانات الاتصال وخصوصية المتصفح',
      privacy:'كل حقل تضعه في vCard يمكن لمن يمسح الرمز قراءته؛ فهو غير مشفر ولا يتطلب صلاحية. شارك بريد العمل ورقم النشاط بدلاً من بياناتك الخاصة إلا إذا أردت نشرها عمداً. ينشئ QR GENIUS محتوى الرمز داخل متصفحك ولا يرسل بيانات الاتصال إلى خوادمه لغرض الإنشاء. يحفظ المتصفح ملف vCard الذي تنزله في المكان الذي تختاره، وقد يبقى سجل الأدوات محلياً حتى تمسحه.'
    }
  },
  fr: {
    whatsapp: {
      title:'Créer un QR code WhatsApp simple pour vos clients',
      intro:'Un QR code WhatsApp ouvre une conversation avec un numéro et, si vous le souhaitez, un message prérempli. Le client trouve ainsi plus facilement votre entreprise, mais le message n’est pas envoyé automatiquement : la personne vérifie le brouillon puis choisit de l’envoyer. Utilisez un numéro actif sur WhatsApp, indiquez le bon indicatif international et testez le lien sur un téléphone distinct.',
      usesTitle:'Utilisations concrètes du QR code WhatsApp',
      uses:[
        {title:'Restaurants et cafés',body:'Placez le code sur un menu à emporter ou une carte de table pour les questions sur les ingrédients, horaires ou commandes. Gardez le message proposé court et modifiable.'},
        {title:'Hôtels et locations',body:'Ajoutez-le à la carte de bienvenue pour joindre la réception, signaler une arrivée tardive ou demander le ménage. Précisez les heures de réponse.'},
        {title:'Boutiques et emballages',body:'Invitez les clients à poser des questions sur les tailles, stocks, livraisons ou l’assistance. Utilisez le numéro officiel et ne demandez jamais de mots de passe ni de données bancaires.'},
        {title:'Événements et professionnels',body:'Ajoutez le code à une affiche, une carte de rendez-vous ou une carte de visite. Le message prérempli peut préciser le service sans révéler d’informations privées.'}
      ],
      mistakesTitle:'Erreurs courantes à éviter',
      mistakes:[
        'Saisissez le numéro international complet. N’ajoutez pas le zéro national après l’indicatif du pays et comparez le résultat au profil WhatsApp officiel.',
        'Le scan n’envoie pas le message. WhatsApp ouvre un brouillon et le visiteur doit appuyer lui-même sur Envoyer.',
        'Évitez un message vague si votre équipe a besoin de contexte. Proposez une phrase courte et utile, tout en laissant le client la modifier.',
        'N’imprimez pas le numéro personnel d’un ancien employé ou un compte non surveillé. Définissez qui répond et comment les demandes hors horaires sont traitées.'
      ],
      printTitle:'Impression, emplacement et tests',
      print:'Pour une petite carte de comptoir, environ 2,5 à 3 cm de côté constitue un bon point de départ, pas un minimum universel. Agrandissez le code sur une affiche ou pour un scan à distance. Gardez une zone de silence d’au moins quatre modules QR de chaque côté, sans texte ni bordure. Choisissez des modules foncés sur un fond clair mat, un petit logo et une surface sans reflets. Imprimez une épreuve à taille réelle et testez-la avec deux téléphones. Vérifiez le bon compte WhatsApp et le texte du brouillon.',
      privacyTitle:'Confidentialité et attentes des clients',
      privacy:'Le numéro et le message facultatif sont encodés dans la destination QR et peuvent être lus par toute personne qui scanne ou photographie le code. N’exposez pas les numéros privés du personnel. QR GENIUS génère le contenu dans le navigateur et ne transmet pas ces champs à ses serveurs pour créer le code. WhatsApp traite ensuite la conversation selon ses propres conditions et pratiques de confidentialité. L’historique récent peut rester dans le navigateur jusqu’à sa suppression.'
    },
    business: {
      title:'Créer un QR code vCard qui enregistre les bonnes coordonnées',
      intro:'Un QR code vCard contient des champs de contact dans un format reconnu par de nombreuses caméras et applications de contacts. Le scan peut proposer de créer une fiche, sans saisie manuelle. Le résultat dépend du téléphone et de son application : vérifiez donc chaque champ et testez le fichier avant impression. N’ajoutez que les informations que vous souhaitez partager avec toute personne qui reçoit la carte.',
      usesTitle:'Quand utiliser une vCard',
      uses:[
        {title:'Indépendants et consultants',body:'Ajoutez le code à une carte imprimée pour qu’un prospect enregistre votre nom, fonction, e-mail professionnel et site après un rendez-vous.'},
        {title:'Équipes commerciales et magasins',body:'Utilisez une fiche professionnelle cohérente lors de salons ou de conseils en boutique. Préférez un numéro partagé si les équipes changent.'},
        {title:'Conférences et réseautage',body:'Placez le code sur un badge, une brochure ou une diapositive. Gardez le nom et la fonction visibles avant le scan.'},
        {title:'Petites entreprises et artisans',body:'Ajoutez adresse professionnelle, téléphone et site sur une carte ou une facture. Vérifiez que chaque lien est actuel et public.'}
      ],
      mistakesTitle:'Erreurs fréquentes avec une vCard',
      mistakes:[
        'Vérifiez chaque champ : un indicatif incorrect, un chiffre manquant ou une faute dans l’e-mail peut rendre la fiche inutilisable.',
        'N’ajoutez pas d’informations personnelles sensibles, d’adresse privée ou de notes non destinées au public. Un QR code peut être copié.',
        'Ne remplissez pas tous les champs facultatifs. Une fiche concise est plus facile à relire et vieillit mieux.',
        'Un grand logo, un faible contraste ou trop de données peuvent gêner le scan. Gardez un bon contraste et testez le fichier final.'
      ],
      printTitle:'Impression et test de la carte',
      print:'Sur une carte de visite standard, prévoyez si possible un QR code d’environ 2,5 cm de côté ; une taille supérieure est préférable sur un papier texturé ou pour une fiche dense. Gardez une zone de silence d’au moins quatre modules autour du motif. Éloignez le texte, les repères de coupe et les plis. Utilisez un motif foncé sur fond clair et ne laissez pas le logo couvrir les données. Imprimez une épreuve à taille réelle, testez-la sur plusieurs téléphones et vérifiez le nom, le téléphone, l’e-mail et le site avant le tirage.',
      privacyTitle:'Données de contact et confidentialité du navigateur',
      privacy:'Chaque champ de la vCard est lisible par toute personne qui scanne le code ; il n’est ni chiffré ni protégé par un accès. Préférez vos coordonnées professionnelles à vos informations privées. QR GENIUS crée le contenu dans le navigateur et ne transmet pas les champs saisis à ses serveurs pour générer le code. Le fichier vCard téléchargé est enregistré par votre navigateur à l’emplacement choisi ; l’historique peut rester local jusqu’à son effacement.'
    }
  },
  es: {
    whatsapp: {
      title:'Crea un código QR de WhatsApp fácil de usar para tus clientes',
      intro:'Un código QR de WhatsApp abre un chat con un número y, si quieres, un mensaje preparado. Facilita que el cliente encuentre tu negocio, pero no envía el mensaje automáticamente: la persona revisa el borrador y decide si lo envía. Utiliza un número activo en WhatsApp, introduce el prefijo internacional correcto y prueba el enlace en otro teléfono.',
      usesTitle:'Usos prácticos del código QR de WhatsApp',
      uses:[
        {title:'Restaurantes y cafeterías',body:'Coloca el código en un menú para llevar o una tarjeta de mesa para preguntas sobre ingredientes, horarios o pedidos. Mantén breve el mensaje sugerido y permite editarlo.'},
        {title:'Hoteles y alojamientos',body:'Añádelo a la tarjeta de bienvenida para consultas de recepción, llegadas tardías o limpieza. Indica el horario en el que el equipo responde.'},
        {title:'Tiendas y envases',body:'Invita a preguntar por tallas, disponibilidad, entregas o asistencia. Usa el número oficial y nunca solicites contraseñas ni datos bancarios.'},
        {title:'Eventos y profesionales',body:'Incluye el código en un cartel, tarjeta de cita o tarjeta de visita. El mensaje preparado puede identificar el servicio sin incluir datos privados del visitante.'}
      ],
      mistakesTitle:'Errores habituales que debes evitar',
      mistakes:[
        'Introduce el número internacional completo. No añadas el cero local después del prefijo del país y compara el resultado con el perfil oficial de WhatsApp.',
        'Escanear el código no envía el mensaje. WhatsApp abre un borrador y el visitante debe pulsar Enviar.',
        'Evita mensajes vagos si el equipo necesita contexto. Sugiere una frase corta y útil, pero deja que el cliente la cambie.',
        'No imprimas el número personal de un antiguo empleado ni una cuenta sin supervisión. Define quién responde y qué ocurre fuera del horario comercial.'
      ],
      printTitle:'Impresión, ubicación y pruebas',
      print:'Para una tarjeta pequeña de mostrador, unos 2,5–3 cm por lado son un buen punto de partida, no un mínimo universal. Aumenta el código en carteles o para escaneos desde lejos. Conserva una zona libre de al menos cuatro módulos QR en cada lado y mantén fuera el texto y los bordes. Usa módulos oscuros sobre fondo claro mate, un logotipo pequeño y evita reflejos. Imprime una prueba al tamaño final y escanéala con dos teléfonos. Confirma que se abre la cuenta correcta y que el mensaje se entiende.',
      privacyTitle:'Privacidad y expectativas del cliente',
      privacy:'El número y el mensaje opcional quedan codificados en el destino QR y cualquier persona que escanee o fotografíe el código puede leerlos. No publiques números privados del personal. QR GENIUS genera el contenido en el navegador y no envía esos campos a sus servidores para crear el código. WhatsApp gestiona después la conversación según sus propias condiciones y prácticas de privacidad. El historial reciente puede permanecer en el navegador hasta que lo borres.'
    },
    business: {
      title:'Crea un código QR vCard que guarde los datos de contacto correctos',
      intro:'Un código QR vCard almacena campos de contacto en un formato que reconocen muchas cámaras y aplicaciones de contactos. Al escanearlo, el teléfono puede ofrecer crear una ficha sin escribir los datos manualmente. El resultado depende del dispositivo y de la aplicación, así que revisa cada campo y prueba el archivo antes de imprimir. Incluye solo la información que quieras compartir con cualquiera que reciba la tarjeta.',
      usesTitle:'Dónde ayuda un código QR vCard',
      uses:[
        {title:'Autónomos y consultores',body:'Añade el código a una tarjeta impresa para que un posible cliente guarde tu nombre, cargo, correo profesional y web tras una reunión.'},
        {title:'Equipos comerciales y tiendas',body:'Utiliza una ficha profesional uniforme en ferias o consultas en tienda. Es preferible un número compartido si el personal cambia.'},
        {title:'Conferencias y networking',body:'Coloca el código en una acreditación, folleto o diapositiva. Mantén visible el nombre y el cargo para identificar el contacto antes de escanear.'},
        {title:'Pequeñas empresas y profesionales',body:'Incluye dirección comercial, teléfono y web en una tarjeta o factura. Comprueba que los enlaces sean actuales y públicos.'}
      ],
      mistakesTitle:'Errores comunes en una vCard',
      mistakes:[
        'Revisa todos los campos: un prefijo incorrecto, un dígito que falta o un error en el correo puede inutilizar el contacto guardado.',
        'No incluyas datos personales sensibles, direcciones privadas ni notas que no deban ser públicas. Un código QR se puede copiar.',
        'No rellenes todos los campos opcionales. Una ficha breve es más fácil de revisar y tiene menos posibilidades de quedar desactualizada.',
        'Un logotipo grande, poco contraste o demasiados datos pueden dificultar el escaneo. Mantén buen contraste y prueba la exportación final.'
      ],
      printTitle:'Impresión y prueba de la tarjeta',
      print:'En una tarjeta de visita estándar, reserva si es posible un espacio para un código de unos 2,5 cm cuadrados; utiliza uno mayor si el papel tiene textura o la ficha contiene muchos campos. Deja una zona libre de al menos cuatro módulos QR alrededor del patrón. Mantén fuera el texto, las marcas de corte y los pliegues. Usa módulos oscuros sobre fondo claro y evita que el logotipo tape los datos. Imprime una prueba a tamaño real, escanéala con varios teléfonos y verifica nombre, teléfono, correo y web antes de aprobar la tirada.',
      privacyTitle:'Datos de contacto y privacidad del navegador',
      privacy:'Cualquier persona que escanee el código puede leer todos los campos de la vCard; no están cifrados ni protegidos por permisos. Comparte datos profesionales en lugar de información privada. QR GENIUS crea el contenido en tu navegador y no envía los campos introducidos a sus servidores para generar el código. El navegador guarda el archivo vCard descargado donde elijas, y el historial reciente puede permanecer local hasta que lo borres.'
    }
  }
};

export function ContactPracticalGuide({ tool, lang }: { tool:'whatsapp'|'business'; lang:Language }) {
  const t = copy[lang][tool];
  return <section id="tool-practical-guide" className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7 space-y-6">
    <div><h2 className="text-xl sm:text-2xl font-bold text-slate-900">{t.title}</h2><p className="mt-3 text-sm leading-relaxed text-slate-700">{t.intro}</p></div>
    <div><h3 className="text-base font-bold text-slate-900">{t.usesTitle}</h3><ul className="mt-3 space-y-3">{t.uses.map(x=><li key={x.title}><strong className="text-sm text-slate-900">{x.title}:</strong><span className="ms-1 text-sm leading-relaxed text-slate-700">{x.body}</span></li>)}</ul></div>
    <div><h3 className="text-base font-bold text-slate-900">{t.mistakesTitle}</h3><ul className="mt-3 list-disc ps-5 space-y-2 text-sm leading-relaxed text-slate-700">{t.mistakes.map(x=><li key={x}>{x}</li>)}</ul></div>
    <div><h3 className="text-base font-bold text-slate-900">{t.printTitle}</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{t.print}</p></div>
    <div><h3 className="text-base font-bold text-slate-900">{t.privacyTitle}</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{t.privacy}</p></div>
    {lang === 'en' && <PrintCheck tool={tool} />}
  </section>;
}
