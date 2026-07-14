# Guía de Seguridad y Mitigación contra Ataques

Este documento detalla las medidas de seguridad implementadas en este proyecto frontend (React + Vite) y proporciona instrucciones para proteger el sitio contra ataques de Denegación de Servicio Distribuido (DDoS) y otras vulnerabilidades web comunes.

---

## 1. Cabeceras de Seguridad HTTP (Security Headers)
Hemos configurado cabeceras HTTP estrictas para proteger a los usuarios de ataques como **Clickjacking**, **Cross-Site Scripting (XSS)** y **MIME-Sniffing**. 

Dado que la aplicación se compila a archivos estáticos (HTML, JS, CSS), estas cabeceras se inyectan a nivel del servidor de hosting. Se han creado archivos de configuración drop-in para los proveedores más comunes:
- **Vercel**: Configurado en [vercel.json](file:///c:/Users/ale_d/Documents/Creapx/2026/VidalRamirez/vercel.json)
- **Netlify**: Configurado en [netlify.toml](file:///c:/Users/ale_d/Documents/Creapx/2026/VidalRamirez/netlify.toml)
- **Cloudflare Pages / Servidores Estáticos**: Configurado en [public/_headers](file:///c:/Users/ale_d/Documents/Creapx/2026/VidalRamirez/public/_headers) (Vite lo copiará automáticamente a la carpeta de salida `dist/`).
- **Respaldo en HTML**: Se ha añadido una etiqueta meta de **Content Security Policy (CSP)** en [index.html](file:///c:/Users/ale_d/Documents/Creapx/2026/VidalRamirez/index.html) para restringir la carga de recursos solo a fuentes de confianza.

### Explicación de las Cabeceras Configuradas:
*   **Content-Security-Policy (CSP):** Controla qué recursos (scripts, estilos, imágenes, fuentes) puede cargar el navegador. Bloquea la inyección de scripts externos maliciosos (anti-XSS). Permite únicamente la carga de recursos de origen local, Google Fonts y las imágenes de Amway (`https://www.amway.com.sv`).
*   **X-Frame-Options: DENY:** Evita que el sitio web sea incrustado dentro de un `<iframe>` de otro sitio malicioso, mitigando ataques de **Clickjacking** (donde se engaña al usuario para hacer clic en elementos invisibles).
*   **X-Content-Type-Options: nosniff:** Obliga al navegador a respetar los tipos MIME declarados en lugar de intentar adivinarlos, previniendo la ejecución involuntaria de scripts disfrazados de imágenes o estilos.
*   **Strict-Transport-Security (HSTS):** Fuerza al navegador a comunicarse únicamente mediante conexiones seguras HTTPS, evitando ataques del tipo Man-in-the-Middle (MitM) en redes comprometidas.
*   **Referrer-Policy: strict-origin-when-cross-origin:** Limita la información del remitente (referral) que se envía a sitios web de terceros cuando el usuario hace clic en enlaces salientes.

---

## 2. Mitigación de Ataques DDoS (Denegación de Servicio)

> [!IMPORTANT]
> Al tratarse de una SPA (Single Page Application) frontend sin un servidor backend propio en Node.js/Python/Go, el código de la aplicación **no puede** bloquear ni filtrar ataques DDoS. Esto se debe a que las peticiones saturan la red o el servidor web antes de que el código JavaScript se descargue y ejecute en el navegador.
>
> Por lo tanto, la mitigación de ataques DDoS **debe gestionarse a nivel de DNS y CDN (red de distribución de contenidos)**.

### Solución Recomendada: Cloudflare (Plan Gratuito)
Cloudflare ofrece una de las redes perimetrales más potentes del mundo y proporciona protección contra DDoS ilimitada y gratuita.

#### Pasos para Proteger `www.vidalramirezamway.com`:
1.  **Crear cuenta y añadir el dominio:**
    *   Regístrate en [Cloudflare](https://www.cloudflare.com/) y añade tu dominio `vidalramirezamway.com`.
2.  **Configurar los Nameservers:**
    *   Cloudflare te dará dos servidores de nombres (por ejemplo, `dana.ns.cloudflare.com` y `tom.ns.cloudflare.com`).
    *   Ve al registrador donde compraste tu dominio y reemplaza los servidores de nombres actuales por los de Cloudflare.
3.  **Activar el Proxy (Nube Naranja):**
    *   En la sección **DNS** de Cloudflare, asegúrate de que los registros `A`, `AAAA` o `CNAME` de tu web tengan el estado de proxy activado (**Proxied** / Nube naranja). Esto oculta la dirección IP real de tu servidor de hosting original (evitando ataques directos) y pasa el tráfico a través del escudo de Cloudflare.
4.  **Habilitar la protección estricta (SSL/TLS):**
    *   Ve a **SSL/TLS** -> **Overview** y configúralo en **Full** o **Full (strict)**.
    *   En **Edge Certificates**, activa **Always Use HTTPS** para forzar el cifrado de todas las conexiones.
5.  **Activar el modo "Under Attack" (Bajo Ataque) si es necesario:**
    *   Si notas que el sitio web se vuelve lento o experimenta un ataque de tráfico masivo coordinado, ve al panel de control de Cloudflare y activa **Under Attack Mode**.
    *   Esto presentará a los visitantes un reto de JavaScript rápido (o un CAPTCHA invisible) de Cloudflare antes de dejarlos entrar, filtrando el 100% de los bots de ataque automáticamente.
6.  **Configurar Reglas del WAF (Web Application Firewall):**
    *   En **Security** -> **WAF**, puedes crear reglas gratuitas para bloquear tráfico de países sospechosos (si tu mercado es solo El Salvador, puedes bloquear o retar con JS a países que no pertenezcan a Centroamérica/América Latina).

---

## 3. Seguridad de Datos Sensibles (Variables de Entorno)
Este proyecto no expone secretos, pero si en el futuro necesitas integrar APIs de pago, bases de datos o servicios de mensajería que requieran claves privadas:

*   **Regla de Oro:** **NUNCA** guardes claves privadas de APIs en el código frontend ni en archivos `.env` que se compilen (como las variables `VITE_` de Vite). Todo lo que llega al navegador puede ser inspeccionado y robado mediante las herramientas de desarrollador.
*   **Archivos `.env` en Git:** Hemos actualizado [.gitignore](file:///c:/Users/ale_d/Documents/Creapx/2026/VidalRamirez/.gitignore) para que ningún archivo `.env` o `.env.local` sea rastreado por Git. Esto evita la exposición de secretos en repositorios públicos.
*   **Uso de Serverless Functions / Proxy Backend:** Si necesitas llamar a una API secreta, crea una función en la nube (Vercel Serverless Functions, Netlify Functions, Cloudflare Workers) que actúe como intermediario seguro. Tu frontend llama a tu función (sin secretos) y la función en la nube llama a la API externa (con el secreto guardado de forma segura en las variables de entorno del servidor de hosting).

---

## 4. Buenas Prácticas del Código y Dependencias
*   **Auditorías de Dependencias:** Ejecuta periódicamente en tu terminal:
    ```bash
    npm audit
    ```
    Si se detectan vulnerabilidades en las librerías instaladas, corrígelas ejecutando:
    ```bash
    npm audit fix
    ```
*   **Sanitización de Datos de Usuario:** React renderiza de forma segura el texto plano en el DOM para evitar inyecciones XSS. No utilices la propiedad `dangerouslySetInnerHTML` de React a menos que sea estrictamente necesario y hayas sanitizado previamente el HTML con librerías como `dompurify`.
