# Activación del portafolio de JustAura

## Rendimiento e imágenes

El hero precarga el WebP que corresponde al ancho de pantalla. Las portadas, el logo y las imágenes de proyectos se sirven en WebP. La imagen social conserva el JPEG. Las imágenes de detalle usan carga diferida y los reproductores solicitan la descarga al reproducir. Comprueba móvil y escritorio en https://pagespeed.web.dev/ después de publicar. Lighthouse mide una ejecución sintética. Los datos de campo de Core Web Vitals dependen del tráfico disponible.

## GA4 y conversiones

1. En Google Analytics, crea o selecciona la propiedad del estudio y su flujo web. Copia el ID de medición, con formato G-XXXXXXXXXX.
2. El ID de medición G-3KS51271YP está configurado en integraciones.js. El script de Google carga de forma asíncrona después de que el visitante activa la analítica.
3. Comprueba page_view, showreel_start y contact_click en Tiempo real o DebugView. Marca generate_lead como evento clave después de probar el formulario. contact_click mide intención. generate_lead mide un envío aceptado por el proveedor.
4. Informa del uso de analítica en el aviso de privacidad del sitio. Conserva los datos de contacto del formulario fuera de GA4.

## Formulario

1. Crea en Formspree un formulario para JustAura y verifica justaura.studio@gmail.com como destino.
2. El endpoint https://formspree.io/f/mnpvjezn está configurado en el atributo action del formulario en index.html.
3. Activa el filtro antispam en el proveedor. El formulario web ya incluye un honeypot y límites de longitud.
4. Envía una consulta de prueba, verifica el registro en Formspree y comprueba la entrega en Gmail. El correo directo permanece visible como vía de contacto.

## SEO e indexación

El título, la descripción, la URL canónica, el sitemap y los datos de JustAura y Jordy ya están declarados. Verifica la propiedad de https://justaurastudio.github.io/ en Search Console, envía sitemap.xml e inspecciona la portada. Repite la verificación e inspección al migrar el dominio. La inclusión en el sitemap facilita el descubrimiento. La indexación se comprueba en Search Console.

## Dominio y correo corporativo

1. Cuando justaura.studio esté registrado, verifica la propiedad del dominio en GitHub con el TXT que GitHub genere. Configura justaura.studio en el repositorio, en Settings → Pages → Custom domain.
2. En el DNS del registrador, configura cuatro registros A en @ con 185.199.108.153, 185.199.109.153, 185.199.110.153 y 185.199.111.153. Configura CNAME en www con destino justaurastudio.github.io. Confirma los valores con la guía de GitHub Pages antes de guardarlos.
3. Cuando Pages valide el DNS y emita el certificado, activa Enforce HTTPS. Actualiza canónica, Open Graph, JSON-LD, robots.txt y sitemap.xml a https://justaura.studio/.
4. Elige el proveedor de correo. Configura los MX y sus prioridades según el proveedor, publica un solo SPF en @ y añade el DKIM con el selector y valor que emita el servicio. En _dmarc publica inicialmente un TXT con v=DMARC1; p=none y revisa la autenticación antes de endurecer la política.
5. Verifica HTTPS en el dominio y en www. Envía y recibe correo de prueba. Confirma SPF, DKIM y DMARC en los encabezados del mensaje recibido.
