import React from 'react';
import type { Lang } from './model';

type Copy = { title:string; intro:string; useTitle:string; uses:{title:string;body:string}[]; mistakesTitle:string; mistakes:string[]; printTitle:string; print:string; privacyTitle:string; privacy:string; faqTitle:string; faqs:{q:string;a:string}[] };
export const guestSEOContent:Record<Lang,Copy>={
 en:{
  title:'A practical guide to multilingual guest request QR cards',
  intro:'Guest Connect helps a hotel, riad or holiday rental prepare a separate room card that lets a guest contact reception through WhatsApp. The guest scans the room QR code, chooses an available request in a preferred language, reviews a message addressed to the reception number, and then decides whether to open WhatsApp and send it. It is designed for simple service requests, not emergency communication, payment collection or a replacement for a staffed reception desk.',
  useTitle:'Where room request cards are useful',
  uses:[
   {title:'Riads and boutique hotels',body:'Place one card in each guest room so visitors can request fresh towels, housekeeping, breakfast information or help with a room issue without searching for the reception number.'},
   {title:'Holiday apartments',body:'Include the card in a welcome folder with check-in instructions and house rules. Guests can contact the host about a practical request while the room number is already included in the draft.'},
   {title:'Small guesthouses with multilingual visitors',body:'Choose the guest-facing language separately from the reception language. This helps a visitor read the request in a familiar language while the message can also provide context for the team.'},
   {title:'Serviced apartments and hostels',body:'Use the cards for a short, clearly defined list of routine requests. Keep a separate contact route for urgent maintenance, safety issues or matters that need an immediate human response.'}
  ],
  mistakesTitle:'Setup mistakes to avoid',
  mistakes:[
   'Enter the reception WhatsApp number in international format, including the country code. Test it with a phone outside the business account before printing any room cards.',
   'Only enable services the team can actually provide. If breakfast is not included or housekeeping is available only on request, make the wording and service hours clear to guests.',
   'Do not assume that scanning sends a message. The guest reviews the prepared text and must choose to open WhatsApp and press Send. The property must monitor the inbox and respond.',
   'Do not reuse a card after changing the reception number, property name, room number or available requests. Generate and test a replacement so the printed QR matches the current details.',
   'Keep the room name short and readable. Avoid unusual symbols or excessive decoration in the property name, and do not cover the QR pattern with a logo.'
  ],
  printTitle:'Print and test each room card',
  print:'Download the PDF and print one sample before producing a full set. As a practical starting point, keep the QR symbol around 3 cm square or larger on a room card; increase it if the paper is textured, the lighting is dim or guests will scan from a distance. Preserve a clear quiet zone of at least four QR modules around every edge. Do not let text, borders, folds or artwork enter that margin. Use a dark QR pattern on a light, matte background and avoid glossy lamination that creates reflections. Scan the sample from the actual place where it will be displayed, using at least two different phones. Check that the correct room, property name, reception number, guest language and requested service appear in the WhatsApp draft.',
  privacyTitle:'Privacy, links and guest expectations',
  privacy:'The room-card link contains the property name, room identifier, reception number, language settings and enabled request types. Anyone who receives or photographs that link may be able to read those details, so enter public business information only and do not include guest names, booking references, access codes or sensitive notes. The tool does not track whether WhatsApp messages are delivered and does not store guest conversations. Guests choose whether to send the draft in WhatsApp, which then handles the conversation under its own privacy terms. Keep the PDF and printed cards in controlled areas and replace them when details change.',
  faqTitle:'Guest Connect questions',
  faqs:[
   {q:'Does scanning a room card send a WhatsApp message automatically?',a:'No. The guest reviews the prepared request, opens WhatsApp and chooses Send.'},
   {q:'Can the guest and reception use different languages?',a:'Yes. The guest can choose a supported language, while the reception language is configured separately for the card.'},
   {q:'What details are encoded in the room link?',a:'The property name, room, reception number, language settings and enabled request types. Do not include private guest information.'},
   {q:'Can I print a card for every room?',a:'Yes. Enter room numbers or ranges, generate the PDF and verify each card before placing it in a room.'},
   {q:'Does Guest Connect confirm that a request was received?',a:'No. It opens WhatsApp but does not track delivery, read receipts or staff response times.'}
  ]
 },
 ar:{
  title:'دليل إعداد بطاقات طلبات النزلاء متعددة اللغات',
  intro:'تساعدك Guest Connect على إعداد بطاقة مستقلة لكل غرفة في فندق أو رياض أو شقة سياحية، حتى يتمكن النزيل من التواصل مع الاستقبال عبر واتساب. يمسح النزيل رمز الغرفة، ويختار الطلب بلغته، ويراجع رسالة موجهة إلى رقم الاستقبال، ثم يقرر فتح واتساب وإرسالها. الأداة مخصصة للطلبات الخدمية البسيطة وليست للطوارئ أو الدفع أو بديلاً عن وجود استقبال يتابع الطلبات.',
  useTitle:'أين تفيد بطاقات طلبات الغرف؟',
  uses:[
   {title:'الرياضات والفنادق الصغيرة',body:'ضع بطاقة في كل غرفة ليطلب الزائر مناشف نظيفة أو تنظيفاً أو معلومات الإفطار أو المساعدة في مشكلة داخل الغرفة دون البحث عن رقم الاستقبال.'},
   {title:'الشقق السياحية',body:'أضف البطاقة إلى ملف الترحيب بجانب تعليمات الدخول وقواعد الإقامة، حتى يتواصل النزيل بشأن طلب عملي مع تضمين رقم الغرفة في الرسالة.'},
   {title:'أماكن الإقامة متعددة اللغات',body:'اختر لغة النزيل بشكل مستقل عن لغة الاستقبال. يستطيع الزائر قراءة الطلب بلغته بينما يحصل الفريق على سياق واضح للرد.'},
   {title:'الشقق الفندقية والنُزل',body:'استخدم قائمة قصيرة من الطلبات المتكررة، ووفّر وسيلة أخرى للأعطال العاجلة أو مسائل السلامة التي تتطلب رداً فورياً.'}
  ],
  mistakesTitle:'أخطاء يجب تجنبها عند الإعداد',
  mistakes:[
   'أدخل رقم واتساب الاستقبال بالصيغة الدولية مع رمز الدولة، ثم اختبره بهاتف خارج حساب النشاط قبل طباعة البطاقات.',
   'فعّل الخدمات التي يستطيع الفريق تقديمها فعلاً فقط. وضّح إن كان الإفطار غير مشمول أو كان التنظيف متاحاً عند الطلب.',
   'لا يعني المسح إرسال الرسالة تلقائياً. يراجع النزيل النص ويفتح واتساب ويضغط إرسال بنفسه، وعلى مكان الإقامة متابعة صندوق الرسائل.',
   'أنشئ بطاقات جديدة عند تغيير رقم الاستقبال أو اسم المكان أو رقم الغرفة أو الخدمات المتاحة، ولا تستخدم نسخة قديمة.',
   'اجعل اسم المكان قصيراً وواضحاً، وتجنب الرموز الغريبة والزخارف الكثيرة ولا تضع شعاراً فوق نمط QR.'
  ],
  printTitle:'طباعة بطاقة كل غرفة واختبارها',
  print:'نزّل ملف PDF واطبع عينة قبل إعداد المجموعة كاملة. يُعد حجم يقارب 3 سم مربع نقطة بداية عملية للرمز على بطاقة الغرفة، وزده إذا كان الورق ذا ملمس أو الإضاءة ضعيفة أو كان المسح من بعيد. اترك هامشاً هادئاً لا يقل عن أربعة وحدات QR حول كل حافة، وأبعد النص والإطار والطيات والزخارف عنه. استخدم رمزاً داكناً على خلفية فاتحة غير لامعة وتجنب التغليف الذي يعكس الضوء. اختبر العينة من المكان الفعلي باستخدام هاتفين مختلفين، وتحقق من اسم المكان والغرفة ورقم الاستقبال واللغة والطلب قبل وضع البطاقة.',
  privacyTitle:'الخصوصية وروابط البطاقات وتوقعات النزلاء',
  privacy:'يحتوي رابط بطاقة الغرفة على اسم المكان ورقم الغرفة ورقم الاستقبال وإعدادات اللغة والطلبات المفعلة. يستطيع من يحصل على الرابط أو يصوره قراءة هذه التفاصيل؛ لذلك أدخل بيانات العمل العامة فقط ولا تضع أسماء النزلاء أو أرقام الحجوزات أو رموز الدخول أو ملاحظات حساسة. لا تتعقب الأداة تسليم رسائل واتساب ولا تخزن المحادثات. يقرر النزيل إرسال الرسالة في واتساب الذي يتولى المحادثة وفق سياسة الخصوصية الخاصة به. احتفظ بملفات PDF والبطاقات في أماكن مناسبة واستبدلها عند تغيير البيانات.',
  faqTitle:'أسئلة حول Guest Connect',
  faqs:[
   {q:'هل يرسل مسح البطاقة رسالة واتساب تلقائياً؟',a:'لا. يراجع النزيل الطلب ويفتح واتساب ويختار إرسال بنفسه.'},
   {q:'هل يمكن أن تختلف لغة النزيل عن لغة الاستقبال؟',a:'نعم. يختار النزيل لغته، وتُضبط لغة الاستقبال بشكل مستقل.'},
   {q:'ما البيانات الموجودة في رابط الغرفة؟',a:'اسم المكان والغرفة ورقم الاستقبال وإعدادات اللغة والطلبات المفعلة. لا تضف بيانات خاصة بالنزلاء.'},
   {q:'هل يمكن طباعة بطاقة لكل غرفة؟',a:'نعم. أدخل أرقام الغرف أو نطاقاتها وأنشئ ملف PDF ثم اختبر كل بطاقة.'},
   {q:'هل تؤكد الأداة وصول الطلب؟',a:'لا. تفتح واتساب لكنها لا تتعقب التسليم أو القراءة أو وقت رد الموظفين.'}
  ]
 },
 fr:{
  title:'Guide des cartes de demandes clients multilingues',
  intro:'Guest Connect permet à un hôtel, un riad ou une location de préparer une carte distincte pour chaque chambre afin que le client contacte la réception sur WhatsApp. Le client scanne le QR de sa chambre, choisit une demande dans sa langue, relit un message adressé au numéro de réception, puis décide de l’ouvrir et de l’envoyer. L’outil convient aux demandes courantes, pas aux urgences, aux paiements ni au remplacement d’une réception qui suit les demandes.',
  useTitle:'Où utiliser les cartes de demande',
  uses:[
   {title:'Riads et hôtels de charme',body:'Placez une carte dans chaque chambre pour demander des serviettes, le ménage, l’heure du petit-déjeuner ou de l’aide concernant la chambre.'},
   {title:'Locations de vacances',body:'Ajoutez la carte au dossier d’accueil avec les consignes d’arrivée. Le numéro de chambre est déjà inclus dans le brouillon WhatsApp.'},
   {title:'Hébergements multilingues',body:'Réglez séparément la langue du client et celle de la réception : le visiteur comprend sa demande et l’équipe reçoit le contexte nécessaire.'},
   {title:'Appart-hôtels et auberges',body:'Limitez la liste aux demandes habituelles et prévoyez un autre contact pour les urgences techniques ou de sécurité.'}
  ],
  mistakesTitle:'Erreurs de configuration à éviter',
  mistakes:[
   'Saisissez le numéro WhatsApp de la réception au format international avec l’indicatif du pays, puis testez-le depuis un téléphone externe.',
   'Activez uniquement les services réellement proposés. Précisez les horaires et les conditions du ménage ou du petit-déjeuner.',
   'Le scan n’envoie pas automatiquement le message. Le client doit ouvrir WhatsApp et appuyer sur Envoyer ; l’établissement doit surveiller la boîte de réception.',
   'Recréez les cartes si le numéro, le nom de l’établissement, la chambre ou les services changent. Une ancienne carte peut envoyer une demande au mauvais endroit.',
   'Gardez le nom de l’établissement court et lisible. Évitez les caractères inhabituels et ne placez pas de logo sur le motif QR.'
  ],
  printTitle:'Imprimer et tester chaque carte',
  print:'Téléchargez le PDF et imprimez un exemplaire avant de produire toutes les cartes. Environ 3 cm de côté est un bon point de départ pour le QR d’une carte de chambre ; augmentez la taille si le papier est texturé, la lumière faible ou le scan éloigné. Gardez une zone de silence d’au moins quatre modules QR sur chaque côté, sans texte, bordure ni pli. Choisissez un motif foncé sur fond clair mat et évitez les reflets du pelliculage brillant. Testez la carte à l’endroit réel avec deux téléphones. Vérifiez le nom, la chambre, le numéro de réception, la langue et le service dans le brouillon WhatsApp.',
  privacyTitle:'Confidentialité et attentes des clients',
  privacy:'Le lien de la carte contient le nom de l’établissement, la chambre, le numéro de réception, les paramètres de langue et les demandes activées. Toute personne qui reçoit ou photographie le lien peut lire ces informations. N’ajoutez pas de nom de client, référence de réservation, code d’accès ni note sensible. L’outil ne suit pas la livraison WhatsApp et ne conserve pas les conversations. Le client décide d’envoyer le brouillon dans WhatsApp, qui traite ensuite la conversation selon ses propres règles de confidentialité. Remplacez les cartes lorsque les informations changent.',
  faqTitle:'Questions sur Guest Connect',
  faqs:[
   {q:'Le scan envoie-t-il automatiquement un message WhatsApp ?',a:'Non. Le client relit la demande, ouvre WhatsApp et appuie lui-même sur Envoyer.'},
   {q:'Le client et la réception peuvent-ils utiliser des langues différentes ?',a:'Oui. La langue du client et celle de la réception se règlent séparément.'},
   {q:'Quelles informations contient le lien de chambre ?',a:'Le nom, la chambre, le numéro de réception, les langues et les demandes activées. Évitez les données privées.'},
   {q:'Puis-je imprimer une carte par chambre ?',a:'Oui. Saisissez les numéros ou plages, créez le PDF et vérifiez chaque carte avant son installation.'},
   {q:'Guest Connect confirme-t-il la réception de la demande ?',a:'Non. Il ouvre WhatsApp mais ne suit ni la livraison, ni la lecture, ni le délai de réponse.'}
  ]
 },
 es:{
  title:'Guía de tarjetas multilingües para solicitudes de huéspedes',
  intro:'Guest Connect ayuda a hoteles, riads y alojamientos a preparar una tarjeta distinta para cada habitación y contactar con recepción mediante WhatsApp. El huésped escanea el QR de su habitación, elige una solicitud en su idioma, revisa el mensaje dirigido al número de recepción y decide si abre WhatsApp y lo envía. Está pensado para peticiones habituales, no para emergencias, pagos ni para sustituir una recepción que atienda las solicitudes.',
  useTitle:'Dónde utilizar las tarjetas de solicitud',
  uses:[
   {title:'Riads y hoteles pequeños',body:'Coloca una tarjeta en cada habitación para pedir toallas, limpieza, información del desayuno o ayuda con un problema de la habitación.'},
   {title:'Apartamentos vacacionales',body:'Incluye la tarjeta en la carpeta de bienvenida junto a las instrucciones de llegada. El número de habitación ya aparece en el borrador.'},
   {title:'Alojamientos con huéspedes internacionales',body:'Configura por separado el idioma del huésped y el de recepción. El visitante entiende la solicitud y el equipo recibe el contexto.'},
   {title:'Apartahoteles y hostales',body:'Limita la lista a solicitudes habituales y ofrece otro contacto para averías urgentes o cuestiones de seguridad.'}
  ],
  mistakesTitle:'Errores de configuración que debes evitar',
  mistakes:[
   'Introduce el número de WhatsApp de recepción en formato internacional con el prefijo del país y pruébalo desde un teléfono externo.',
   'Activa solo servicios que el equipo pueda ofrecer. Aclara los horarios y las condiciones de limpieza o desayuno.',
   'Escanear no envía el mensaje automáticamente. El huésped debe abrir WhatsApp y pulsar Enviar; el alojamiento debe supervisar los mensajes.',
   'Genera tarjetas nuevas si cambia el número, el nombre, la habitación o los servicios. Una tarjeta antigua puede dirigir la solicitud al lugar equivocado.',
   'Mantén corto y legible el nombre del alojamiento. Evita símbolos extraños y no coloques un logotipo sobre el patrón QR.'
  ],
  printTitle:'Imprime y prueba cada tarjeta',
  print:'Descarga el PDF e imprime una muestra antes de producir todas las tarjetas. Unos 3 cm por lado son un punto de partida práctico para el QR de una habitación; aumenta el tamaño si el papel tiene textura, hay poca luz o se escanea desde lejos. Deja una zona libre de al menos cuatro módulos QR en cada lado, sin texto, bordes ni pliegues. Utiliza un patrón oscuro sobre fondo claro mate y evita los reflejos del plastificado brillante. Prueba la tarjeta en el lugar real con dos teléfonos y comprueba el nombre, la habitación, el número de recepción, el idioma y el servicio en el borrador de WhatsApp.',
  privacyTitle:'Privacidad y expectativas de los huéspedes',
  privacy:'El enlace de la tarjeta contiene el nombre del alojamiento, la habitación, el número de recepción, los idiomas y las solicitudes activadas. Cualquiera que reciba o fotografíe el enlace puede leer esos datos. No incluyas nombres de huéspedes, referencias de reserva, códigos de acceso ni notas sensibles. La herramienta no sigue la entrega de WhatsApp ni guarda conversaciones. El huésped decide si envía el borrador en WhatsApp, que gestiona después el chat según sus propias normas de privacidad. Sustituye las tarjetas cuando cambien los datos.',
  faqTitle:'Preguntas sobre Guest Connect',
  faqs:[
   {q:'¿Escanear la tarjeta envía un mensaje de WhatsApp automáticamente?',a:'No. El huésped revisa la solicitud, abre WhatsApp y pulsa Enviar.'},
   {q:'¿El huésped y recepción pueden usar idiomas distintos?',a:'Sí. El idioma del huésped y el de recepción se configuran por separado.'},
   {q:'¿Qué datos contiene el enlace de la habitación?',a:'El nombre, la habitación, el número de recepción, los idiomas y las solicitudes activadas. Evita datos privados.'},
   {q:'¿Puedo imprimir una tarjeta para cada habitación?',a:'Sí. Introduce números o rangos, genera el PDF y comprueba cada tarjeta antes de colocarla.'},
   {q:'¿Guest Connect confirma que se recibió la solicitud?',a:'No. Abre WhatsApp, pero no registra la entrega, la lectura ni el tiempo de respuesta.'}
  ]
 }
};
export function GuestSEOContent({lang}:{lang:Lang}) {
 const t=guestSEOContent[lang];
 return <article id="guest-connect-guide" className="guest-seo-guide">
  <h2>{t.title}</h2><p>{t.intro}</p>
  <h3>{t.useTitle}</h3><ul>{t.uses.map(x=><li key={x.title}><strong>{x.title}:</strong> {x.body}</li>)}</ul>
  <h3>{t.mistakesTitle}</h3><ul>{t.mistakes.map(x=><li key={x}>{x}</li>)}</ul>
  <h3>{t.printTitle}</h3><p>{t.print}</p>
  <h3>{t.privacyTitle}</h3><p>{t.privacy}</p>
  <h3>{t.faqTitle}</h3>{t.faqs.map(x=><section key={x.q}><h4>{x.q}</h4><p>{x.a}</p></section>)}
 </article>;
}
