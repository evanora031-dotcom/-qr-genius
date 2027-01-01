// A leading # marks a subheading, @ a CSV example, and numbered lines form a list.
export const guideCopy = {
  "scanner": {
    "en": {
      "action": "Scan a screenshot",
      "description": "Read a QR code saved on your phone without a second device. Crop a busy screenshot, check the destination and troubleshoot a blurry image.",
      "sections": [
        "Your train ticket, a restaurant flyer or a PDF might show a QR code on the very screen you would normally use to scan it. Save the image or take a screenshot. The image picker can read those pixels directly, so you can leave the camera off.",
        "#Start with the original image\nIf a friend sent a photo, download the original attachment instead of taking a screenshot of the chat thumbnail. If the code is in a PDF, zoom in until it fills most of the screen, then capture it. Keep the white margin on all four sides. Cropping right up to the black squares can make a clear code harder to read.",
        "#Pick one code and check the result\n1 Open the scanner on this phone and select Choose image.\n2 Choose a PNG, JPEG or WebP file up to 10 MB. If two codes appear on the page, crop a separate copy for each one.\n3 Read the result before tapping Open link. For a web address, look at the host shown above the full text. If it differs from the destination you expected, check with the sender.",
        "A contact card may start with BEGIN:VCARD. A network code may start with WIFI. These are data, so the scanner can show text without offering a website button. Avoid sharing a screenshot of a result that contains a password or a personal contact.",
        "#When the scanner finds nothing\nTry the original PDF at a larger zoom. Enlarging a tiny screenshot only magnifies its existing pixels. If you are checking a card you designed, scan the exported image and the final print separately. A successful file scan checks the encoding. The paper test also catches glare, shadows and poor print contrast."
      ]
    },
    "es": {
      "action": "Leer una captura",
      "description": "Lee un código QR guardado en el móvil sin usar otro dispositivo. Aprende a recortar la captura, interpretar el resultado y corregir una imagen borrosa.",
      "sections": [
        "Te llega por correo un cartel con el QR para reservar mesa. Al abrir la cámara solo ves lo que tienes delante. Para leer el código que ya está en tu pantalla, guarda el cartel o haz una captura y selecciona la imagen desde el lector.",
        "#Prepara una copia que se pueda leer\nSi el cartel está en un PDF, amplía la página antes de hacer la captura. Si te lo enviaron por mensajería, descarga la imagen original. Una miniatura ampliada sigue teniendo pocos detalles. Deja un margen blanco alrededor de los cuatro lados del código y evita recortar las esquinas.",
        "#Lee el código en el mismo móvil\n1 Abre el lector y pulsa Elegir imagen. Puedes dejar la cámara apagada.\n2 Selecciona un archivo PNG, JPEG o WebP de hasta 10 MB. Si hay un QR para reservas y otro para la carta, haz dos recortes separados.\n3 Comprueba el dominio que se muestra encima del enlace. Si no coincide con el que esperabas, consulta al remitente antes de abrirlo.",
        "#¿Por qué aparece texto en vez de un enlace?\nUn resultado que empieza por BEGIN:VCARD suele contener datos de contacto. Si empieza por WIFI, puede incluir el nombre de una red y su contraseña. En esos casos es normal que no aparezca el botón para abrir una web. Evita compartir una captura con esos datos.",
        "#Si aún no se reconoce\nVuelve al documento original y amplíalo antes de capturar la pantalla. Si estás preparando una tarjeta para imprimir, prueba primero el archivo final y después una copia en papel. Esta segunda prueba permite detectar reflejos y problemas de contraste que no aparecen en la pantalla."
      ]
    }
  },
  "bulk": {
    "en": {
      "action": "Generate a batch",
      "description": "Turn a spreadsheet into up to 100 numbered QR images. Use a two-column CSV, preserve commas in names and check the ZIP before distributing files.",
      "sections": [
        "Suppose a café needs a different link for each of three tables. The easiest mistake is to print three readable codes and put the wrong one on each table. Give each row a visible name before generating the images.",
        "#Build a two-column sheet\nPut name in the first column and url in the second. Use the full destination in each cell, including the table number if your ordering system uses it. Export as UTF-8 CSV. Here is a sample you can replace with your own addresses.",
        "@name,url\n@Terrace 01,https://example.org/menu?table=1\n@\"Terrace, east\",https://example.org/menu?table=2\n@Counter,https://example.org/menu?table=3",
        "The quotes keep the comma in the second name inside one cell. A comma in a URL needs the same treatment. If you only need numbered images, omit the name column or paste one link per line in list mode.",
        "#Match each destination to a file\n1 Choose the CSV in the bulk generator. Check the preview, especially the table parameter after the question mark.\n2 Correct any flagged rows in the editor. If a batch exceeds 100 links, split the sheet and keep the header in each file.\n3 Select Create ZIP, wait for the count to finish and download the archive. Extract it before moving individual PNG files into your print layout.",
        "#Keep repeated names separate\nThe first file in this example is 001-Terrace-01.png. Each row gets its own number, even when labels repeat. A new batch starts at 001 again. Extract each ZIP to a separate folder and keep its spreadsheet there.",
        "Scan a sample from the beginning, middle and end of the batch. For table-specific orders, check every installed card against its physical table before customers use it."
      ]
    },
    "es": {
      "action": "Crear un lote",
      "description": "Convierte una hoja de cálculo en hasta 100 imágenes QR numeradas. Prepara el CSV, conserva los nombres con comas y comprueba el ZIP antes de imprimir.",
      "sections": [
        "Imagina que la terraza tiene tres mesas y que cada pedido debe llegar con su número de mesa. Los tres códigos pueden leerse perfectamente y aun así enviar el pedido a la mesa equivocada. El nombre de archivo te ayudará a comprobar la colocación.",
        "#Prepara la hoja de cálculo\nEscribe name y url en la primera fila. Mantén estos encabezados en inglés aunque los nombres estén en español. En la primera columna identifica cada mesa. En la segunda pega el enlace completo que te proporciona el sistema de pedidos. Guarda la hoja como CSV en UTF-8.",
        "@name,url\n@Terraza 01,https://example.org/carta?mesa=1\n@\"Terraza, este\",https://example.org/carta?mesa=2\n@Barra,https://example.org/carta?mesa=3",
        "Las comillas conservan la coma dentro del nombre. Haz lo mismo si una dirección contiene una coma. Si tu programa usa punto y coma como separador, conserva los encabezados name;url. También puedes pegar un enlace por línea si no necesitas nombres personalizados.",
        "#Revisa el lote antes de descargar\n1 Pulsa Elegir CSV y comprueba que el número de enlaces coincide con tu hoja. Revisa el valor de mesa en cada destino.\n2 Corrige las filas señaladas en el editor. Para más de 100 enlaces, divide la hoja en varios archivos y repite los encabezados.\n3 Pulsa Crear ZIP y descarga el archivo cuando termine el proceso. Descomprímelo antes de insertar los PNG en el diseño.",
        "#Evita mezclar los archivos\nEl primer archivo del ejemplo se llama 001-Terraza-01.png. La numeración distingue incluso dos filas con el mismo nombre. Como cada lote vuelve a empezar en 001, usa una carpeta distinta por lote. Una vez colocadas las tarjetas, lee cada código en su mesa y verifica el destino antes de aceptar pedidos."
      ]
    }
  },
  "menu": {
    "en": {
      "action": "Design a menu card",
      "description": "Make a printable restaurant or hotel menu QR card. Pick a stable address, choose the right PDF layout and test the menu from a guest’s phone.",
      "sections": [
        "A price change should take a few minutes. If your printed code points to a file called menu-january.pdf and next month’s menu lives at menu-february.pdf, the old cards still lead to January. Decide where the menu will live before choosing a design.",
        "#Give the menu a permanent address\nA page such as example.org/menu works well when your team can update the content at that address. A public PDF also works if you can replace the document without changing its link. Open the link in a signed-out browser. If it asks for permission, customers may see the same prompt.",
        "#Choose what each guest should see\n1 Select Restaurant for a table card or Hotel for an in-room dining card. Enter the venue name and paste the public menu link.\n2 Add an optional table or room label. This prints text on the card. It does not add a table number to an ordering link.\n3 Pick a color and add a PNG or JPEG logo up to 2 MB. Keep the instruction specific, such as “Scan for lunch and allergens”.",
        "If every table opens the same menu, leave the table field blank and print identical copies. If a booking system supplies different URLs, make a separate card for each or generate a batch of codes from a spreadsheet.",
        "#Print a proof at the right size\nChoose one 91 × 130 mm PDF for a print shop or four identical cards on A4 for an office printer. Print at actual size and cut one sample. Place it in the holder under the dining room lights. Scan it from a seated position using mobile data to check that guests outside the staff network can open the menu.",
        "After a price update, scan a card already on a table. Check one changed price and one item at the bottom of the menu to catch an old file or a missing page."
      ]
    },
    "es": {
      "action": "Diseñar una tarjeta",
      "description": "Crea una tarjeta QR para la carta del restaurante o el servicio de habitaciones. Elige una dirección estable y prueba la impresión antes de repartir las tarjetas.",
      "sections": [
        "Si el QR de las mesas apunta a carta-enero.pdf y en febrero subes carta-febrero.pdf, las tarjetas seguirán abriendo el archivo de enero. Antes de encargar la impresión, acuerda con quien actualiza la carta qué dirección se va a conservar.",
        "#Elige un enlace que puedas mantener\nUna página como example.org/carta permite cambiar platos y precios sin modificar el enlace. También puedes usar un PDF público si al sustituirlo se conserva la dirección. Ábrelo en una ventana sin sesión iniciada. Si te pide permiso para ver el archivo, revisa cómo lo has publicado.",
        "#Prepara la tarjeta\n1 Elige Restaurante para las mesas u Hotel para el servicio de habitaciones. Escribe el nombre del local y pega el enlace de la carta.\n2 Añade el número de mesa o habitación si quieres que se vea impreso. Ese texto no modifica el enlace ni identifica la mesa en el sistema de pedidos.\n3 Elige un color y añade el logo en PNG o JPEG de hasta 2 MB. Una frase como «Escanea para ver el menú del día» explica qué encontrará el cliente.",
        "Si todas las mesas comparten la misma carta, deja el número en blanco. Si cada mesa necesita un enlace distinto, prepara una tarjeta por destino o utiliza un CSV para generar los códigos en lote.",
        "#Haz una prueba en el comedor\nPuedes descargar una tarjeta de 91 × 130 mm o cuatro copias iguales en A4. Imprime a tamaño real y coloca una muestra en el soporte. Comprueba desde la silla si el plástico refleja la luz. Abre la carta con datos móviles y sin iniciar sesión.",
        "Cuando cambies los precios, escanea una tarjeta que ya esté en la mesa. Revisa un plato actualizado y el último de la carta para detectar archivos antiguos o páginas incompletas."
      ]
    }
  },
  "business": {
    "en": {
      "action": "Design a business card",
      "description": "Choose between a VCF attachment, a vCard QR image and a two-sided business card PDF. Test what your recipient will actually save.",
      "sections": [
        "You meet someone at a trade show and promise to send your details. At the stand, they can scan your card. Later, when they read your email on their phone, a contact file may save them the trouble of scanning a code on the same screen.",
        "#Pick a format for the handoff\n1 For email, download the VCF. The recipient can open it with a compatible contacts app and review the fields before saving.\n2 For a slide or poster, use the QR image. Leave a clear margin around it and keep it visible long enough for someone to scan.\n3 For a paper card, choose the PDF in the card designer. Page one is the front and page two is the back. The logo goes on the front and the QR code goes on the back.",
        "#Decide what belongs in the contact\nStart with a first or last name, a business email and a phone number including the country code. Add a company and role if they help people remember you. Check the preview and remove anything you would not publish. A note or work address can be encoded even if it does not appear as visible text on the printed card.",
        "#Run a two-part proof\nOpen the VCF and check how your phone separates first name, family name and organization. Then scan the printed back and compare those fields. If a name contains accents or Arabic characters, check the spelling in the contact preview as well.",
        "The PDF uses 90 × 50 mm pages. Ask the printer to keep both sides at the same size and print one sample to check orientation. If a number changes later, export a fresh VCF and replace printed codes that contain the old number."
      ]
    },
    "es": {
      "action": "Diseñar una tarjeta de visita",
      "description": "Elige entre un archivo VCF, una imagen QR y un PDF de dos caras. Comprueba cómo se guardan el nombre, la empresa y el teléfono en la agenda.",
      "sections": [
        "En una feria, una persona puede escanear tu tarjeta en el momento. Si después le envías tus datos por correo, probablemente abra el mensaje en el mismo móvil donde quiere guardar tu contacto. En ese caso resulta práctico adjuntar un VCF.",
        "#Elige según cómo vas a compartir los datos\n1 Por correo, descarga el VCF. Quien lo reciba podrá abrirlo con una aplicación de contactos compatible y revisar la ficha antes de guardarla.\n2 En una presentación, usa la imagen QR. Deja un margen libre alrededor del código y mantén la diapositiva visible mientras lo escanean.\n3 Para una tarjeta impresa, descarga el PDF del diseñador. La primera página corresponde al anverso con el logo y la segunda al reverso con el QR.",
        "#Revisa también los datos que no se ven\nAñade el nombre o los apellidos, el correo profesional y el teléfono con prefijo internacional. Incluye la empresa y el cargo si ayudan a identificarte. Revisa todos los campos antes de exportar. Una nota o una dirección puede quedar dentro del código aunque no aparezca escrita en la tarjeta.",
        "#Comprueba la ficha antes de imprimir\nAbre el archivo VCF en el móvil. Si utilizas dos apellidos, comprueba que ambos se guardan en el campo correcto. Revisa también las tildes y la ñ. Escanea el reverso de una prueba impresa y compara los datos con la ficha del archivo.",
        "Cada página del PDF mide 90 × 50 mm. Pide una muestra para comprobar la orientación de las dos caras. Si cambia tu teléfono, genera otro VCF y sustituye las tarjetas que todavía contengan el número anterior."
      ]
    }
  },
  "whatsapp": {
    "en": {
      "action": "Create a WhatsApp QR code",
      "description": "Create a WhatsApp QR code with a message customers can edit. Try three practical opening lines for reservations, stock checks and support.",
      "sections": [
        "A customer scans the sign in your window. The chat opens, but all it says is “Hello”. Your team still needs to ask which product or service prompted the message. Give the customer a useful first line with a clear place to add the missing detail.",
        "#Three messages to adapt\n1 Restaurant window — “Hi, do you have a table for two tonight at 7?” The customer can change the party size and time before sending.\n2 Product display — “Is the blue travel bag in the window still available?” Include a product code if several items look alike.\n3 Repair desk — “I’m checking on a repair. My ticket number is …” Leave the number for the customer to enter.",
        "Keep personal details out of the template. Anyone who sees the printed code can read the suggested text and the destination number.",
        "#Enter the number once\nPaste a complete international number starting with +, or enter the country calling code and local phone number in their separate fields. Review the resulting wa.me address. For a Moroccan mobile number starting with 06, the international form begins with 2126. The local zero drops out. Dialing rules vary by country.",
        "The generator checks the format and possible length. Only a real chat test can confirm that the number reaches the intended WhatsApp account.",
        "#Check the conversation before printing\nScan the code on another phone. Confirm the recipient, punctuation and any accented characters. The message should appear as a draft. The customer still decides whether to send it. If you need to change the suggested wording later, generate a new code and replace the signs containing the previous text."
      ]
    },
    "es": {
      "action": "Crear un QR de WhatsApp",
      "description": "Crea gratis un QR de WhatsApp con un mensaje predeterminado que el cliente pueda editar. Incluye ejemplos para reservas, productos y reparaciones.",
      "sections": [
        "Un cliente escanea el cartel del escaparate y escribe «Hola». Para atenderle, todavía tienes que averiguar qué artículo le interesa. Con un mensaje predeterminado puedes darle una primera frase que identifique el producto o el servicio y que pueda modificar antes de enviarla.",
        "#Tres mensajes para copiar y adaptar\n1 Reservas — «Hola, ¿tenéis mesa para dos hoy a las 21:00?». El cliente puede cambiar la hora y el número de personas.\n2 Escaparate — «¿Sigue disponible la mochila azul del escaparate?». Si hay varios modelos parecidos, añade la referencia del producto.\n3 Reparaciones — «Quería consultar el estado de una reparación. Mi número de resguardo es…». Deja que el cliente escriba el número.",
        "Evita incluir datos personales en el texto inicial. Cualquiera que vea el código impreso puede leer el mensaje y el número de destino.",
        "#Introduce el prefijo una sola vez\nPega el número internacional completo con el signo + o introduce el prefijo y el número nacional en campos separados. Para un número español, el enlace de WhatsApp debe empezar por wa.me/34 seguido del número nacional. Si ya escribiste 34 en el campo del prefijo, no lo repitas en el número nacional.",
        "La herramienta comprueba el formato y la longitud posible. Para saber si el chat llega a la cuenta correcta, abre el enlace en otro móvil.",
        "#Comprueba el borrador\nRevisa el destinatario, las tildes y los signos de interrogación. El texto debe aparecer como borrador. El cliente decide si lo envía. Si cambias la frase de bienvenida, crea otro código y sustituye los carteles que contengan el mensaje anterior."
      ]
    }
  },
  "wifi": {
    "en": {
      "action": "Create a guest Wi-Fi code",
      "description": "Find out why a guest Wi-Fi QR code fails. Separate a printing problem from a network problem and check what to replace after a password change.",
      "sections": [
        "A guest points a phone at the sign. Does the camera ignore the square, show the wrong network or offer the right network and then fail to connect? The answer tells you where to start.",
        "#The camera sees nothing\nRead the original PNG with the image scanner. If the file works, check the sign in its usual spot. A glossy frame can reflect a ceiling light over one corner. Try moving it out of the frame and scanning again. Check that the white border survived trimming and that the print is sharp.",
        "#The phone offers the wrong network\nCompare the displayed network name with the guest network in the phone’s Wi-Fi settings. Look for extra spaces, different capitalization and similar endings such as Guest and Guest-5G. If the code names a different network, regenerate it from the correct guest details.",
        "#The right network appears but the connection fails\n1 On a device that has not saved this network, try joining manually with the current guest password. If that also fails, resolve the network or password issue before printing another sign.\n2 If manual entry works, compare the security type and hidden network setting with the details used to create the code. Enter the password exactly as supplied, including punctuation.\n3 Create a fresh code and test it on a second device. A phone that already knows the network may reconnect automatically and hide a mistake.",
        "#After changing the guest password\nReplace old copies at the front desk, in guest rooms and in welcome documents. A static Wi-Fi code retains the original credentials. Treat the printed image as you would the password itself and share it only where appropriate."
      ]
    },
    "es": {
      "action": "Crear un QR de wifi para invitados",
      "description": "Descubre por qué un QR de wifi se lee pero no conecta. Comprueba la impresión, el nombre de la red y la contraseña antes de sustituir los carteles.",
      "sections": [
        "Un huésped intenta usar el cartel de recepción. ¿La cámara no reconoce el código, aparece otra red o el móvil ofrece la red correcta pero no consigue conectarse? Cada situación requiere una comprobación distinta.",
        "#La cámara no reconoce el código\nAbre el PNG original con el lector de imágenes. Si se lee bien, prueba el cartel donde está colocado. Un reflejo del techo puede ocultar una esquina. Saca el papel del soporte y vuelve a escanearlo. Revisa también que el corte haya respetado el borde blanco.",
        "#El móvil muestra otra red\nCompara el nombre que ofrece el teléfono con el de la red de invitados en los ajustes de wifi. Fíjate en los espacios, las mayúsculas y las terminaciones parecidas, como Invitados e Invitados-5G. Si el cartel apunta a otra red, vuelve a generar el QR con los datos correctos.",
        "#La red es correcta pero falla la conexión\n1 En un móvil que no tenga guardada la red, intenta conectarte manualmente con la contraseña actual. Si tampoco funciona, revisa primero la red y la clave.\n2 Si funciona al escribir la clave, comprueba el tipo de seguridad y la opción de red oculta que usaste al crear el código. Introduce la contraseña con sus signos de puntuación.\n3 Genera otro QR y pruébalo en un segundo dispositivo. Un móvil que ya conoce la red puede conectarse automáticamente y ocultar el error.",
        "#Cuando cambie la contraseña\nSustituye los carteles de recepción, las tarjetas de las habitaciones y las copias de la guía de bienvenida. El QR impreso sigue conteniendo los datos anteriores. Comparte la imagen con el mismo cuidado que la propia clave."
      ]
    }
  }
};
