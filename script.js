(function(){
  "use strict";

  var I18N = {
    en: {
      "nav.freelance":"Services","freelance.eyebrow":"Freelance Services","freelance.title":"Turn your data into business insights.","freelance.sub":"Practical data analysis and reporting for small businesses, teams and independent professionals.","freelance.excel":"Excel Data Analysis","freelance.excelDesc":"Spreadsheets, formulas, summaries and organized reports.","freelance.clean":"Data Cleaning","freelance.cleanDesc":"Remove duplicates, standardize formats and prepare Excel or CSV data for analysis.","freelance.sql":"SQL Analytics","freelance.sqlDesc":"PostgreSQL queries, joins, aggregations and answers to business questions.","freelance.business":"Business Reporting","freelance.businessDesc":"Sales trends, KPIs, charts and clear Excel reports to support decisions.","freelance.cta":"Request a Free Quote","freelance.note":"Available for remote projects in English and Spanish.",
      "nav.about":"About","nav.skills":"Skills","nav.projects":"Projects","nav.education":"Education","nav.resume":"Résumé","nav.contact":"Contact",
      "hero.kicker":"Open to Data Analyst roles and freelance projects","hero.name":"Jhimy Hilton Castillo","hero.role":"Data Analyst | Information Systems Graduate",
      "hero.tagline":"Turning data into clear insight for better decisions.","hero.location":"San Juan, Puerto Rico","hero.languages":"Spanish & English",
      "hero.cta1":"View Projects","hero.cta2":"Download Résumé","hero.cta3":"Contact Me","hero.scroll":"SCROLL",
      "band.degree":"BBA — Information Systems","band.uni":"Universidad Ana G. Méndez","band.gpaLabel":"Academic performance",
      "band.bilingual":"Bilingual","band.bilingualSub":"Spanish & English","band.based":"Based in San Juan, PR","band.basedSub":"Puerto Rico",
      "band.remote":"Open to Remote","band.remoteSub":"US & PR",
      "about.eyebrow":"About Me","about.title":"From the court to the query.",
      "about.p1":"I'm a graduate in Computerized Information Systems, currently building my career in Data Analytics. My academic and hands on experience includes working with databases, SQL queries, data cleaning, information analysis, and building real technology projects.",
      "about.p2":"I also bring a technical support background — computer setup, troubleshooting, and hands on experience with AI tools — which sharpens the practical, detail oriented way I approach data problems.",
      "about.pivotEyebrow":"The backstory",
      "about.pivot":"Before technology, I was a professional basketball player from 2017 to 2023, competing in Argentina, the Dominican Republic, Puerto Rico, and Spain. That path built the discipline, teamwork, adaptability, communication, and ability to perform under pressure that now shape how I work with data.",
      "about.stat1":"GPA at graduation","about.stat2":"Languages spoken fluently","about.stat3":"Countries of professional experience","about.stat4":"Graduation year",
      "pillars.eyebrow":"What I Do","pillars.title":"Three pillars of my work","pillars.sub":"From raw data to a decision someone can act on.",
      "pillars.p1title":"Data Analysis","pillars.p1desc":"Analyzing, cleaning, and interpreting data to uncover trends and generate insights that are actually useful.",
      "pillars.p2title":"SQL & Databases","pillars.p2desc":"Queries, JOINs, CTEs, subqueries, aggregate functions, window functions, and clean database organization.",
      "pillars.p3title":"Visualization & Reporting","pillars.p3desc":"Presenting results clearly through dashboards, charts, Excel, and Business Intelligence tools.",
      "skills.eyebrow":"Technical Skills","skills.title":"Tools I work with","skills.sub":"A practical, growing toolkit for analysis, databases, and reporting.",
      "projects.eyebrow":"Featured Projects","projects.title":"Real data, real questions",
      "projects.sub":"Completed work built with real data — every query and finding is available on GitHub.",
      "process.eyebrow":"My Approach","process.title":"My analysis process","process.sub":"A consistent method, applied to every dataset.",
      "edu.eyebrow":"Education & Certifications","edu.title":"Timeline",
      "strengths.eyebrow":"Experience & Strengths","strengths.title":"What I bring to a team",
      "currently.eyebrow":"Right Now",
      "currently.text":"I'm currently strengthening my skills in SQL, Excel, Power BI, and Python, while building real data projects for my portfolio and looking for my first professional opportunity as a Data Analyst.",
      "resume.eyebrow":"Résumé","resume.title":"Get the full picture","resume.sub":"A one page summary of my education, skills, and background — ready to download.",
      "resume.download":"Download PDF","resume.previewBadge":"Preview","resume.pendingBadge":"Résumé PDF ready to download",
      "contact.eyebrow":"Contact","contact.title":"Let's talk data","contact.sub":"Open to Data Analyst roles and freelance projects — remote or in Puerto Rico.",
      "contact.name":"Name","contact.email":"Email","contact.company":"Company","contact.reason":"Reason for contact","contact.message":"Message","contact.send":"Send Message","contact.provider":"Send using","contact.defaultMail":"Default email app (Apple Mail, etc.)",
      "contact.linkedinSub":"Professional profile","contact.githubSub":"Code & projects","contact.emailLabel":"Email","contact.emailSub":"Direct contact","contact.phoneLabel":"Phone","contact.phoneSub":"Call or text","contact.copyEmail":"Copy email address","contact.copyPhone":"Copy phone number","contact.call":"Call","contact.sms":"Send text (SMS)",
      "contact.placeholder":"Placeholder","contact.placeholder2":"LinkedIn (placeholder)","contact.placeholder3":"GitHub (placeholder)",
      "footer.tag":"Data Analyst Portfolio"
    },
    es: {
      "nav.freelance":"Servicios","freelance.eyebrow":"Servicios Freelance","freelance.title":"Convierte tus datos en información útil.","freelance.sub":"Análisis de datos y reportes prácticos para pequeños negocios, equipos y profesionales independientes.","freelance.excel":"Análisis de datos en Excel","freelance.excelDesc":"Hojas de cálculo, fórmulas, resúmenes y reportes organizados.","freelance.clean":"Limpieza de datos","freelance.cleanDesc":"Eliminación de duplicados, estandarización de formatos y preparación de datos Excel o CSV.","freelance.sql":"Análisis con SQL","freelance.sqlDesc":"Consultas PostgreSQL, joins, agregaciones y respuestas a preguntas de negocio.","freelance.business":"Reportes de negocios","freelance.businessDesc":"Tendencias de ventas, indicadores, gráficos y reportes claros en Excel.","freelance.cta":"Solicitar cotización gratuita","freelance.note":"Disponible para proyectos remotos en inglés y español.",
      "nav.about":"Sobre mí","nav.skills":"Habilidades","nav.projects":"Proyectos","nav.education":"Educación","nav.resume":"Résumé","nav.contact":"Contacto",
      "hero.kicker":"Disponible para empleos de Data Analyst y proyectos freelance","hero.name":"Jhimy Hilton Castillo","hero.role":"Data Analyst | Graduado en Sistemas de Información",
      "hero.tagline":"Transformando datos en información clara para tomar mejores decisiones.","hero.location":"San Juan, Puerto Rico","hero.languages":"Español e inglés",
      "hero.cta1":"Ver Proyectos","hero.cta2":"Descargar Résumé","hero.cta3":"Contactarme","hero.scroll":"DESLIZA",
      "band.degree":"Bachillerato en Administración de Empresas — Sistemas de Información","band.uni":"Universidad Ana G. Méndez","band.gpaLabel":"Desempeño académico",
      "band.bilingual":"Bilingüe","band.bilingualSub":"Español e inglés","band.based":"Basado en San Juan, PR","band.basedSub":"Puerto Rico",
      "band.remote":"Disponible para remoto","band.remoteSub":"EE. UU. y PR",
      "about.eyebrow":"Sobre mí","about.title":"De la cancha a la consulta SQL.",
      "about.p1":"Soy graduado de Sistemas de Información Computarizada y actualmente estoy construyendo mi carrera en Análisis de Datos. Mi experiencia académica y práctica incluye trabajar con bases de datos, consultas SQL, limpieza de datos, análisis de información y creación de proyectos tecnológicos reales.",
      "about.p2":"También poseo experiencia en soporte técnico — configuración de computadoras, resolución de problemas y uso práctico de herramientas de inteligencia artificial — lo que refuerza mi enfoque analítico y orientado al detalle.",
      "about.pivotEyebrow":"Mi historia",
      "about.pivot":"Antes de la tecnología, fui jugador profesional de baloncesto entre 2017 y 2023, con experiencia en Argentina, República Dominicana, Puerto Rico y España. Esa trayectoria fortaleció la disciplina, el trabajo en equipo, la adaptación, la comunicación y la capacidad de trabajar bajo presión que hoy aplico al análisis de datos.",
      "about.stat1":"GPA al graduarme","about.stat2":"Idiomas que domino","about.stat3":"Países con experiencia profesional","about.stat4":"Año de graduación",
      "pillars.eyebrow":"Lo Que Hago","pillars.title":"Tres pilares de mi trabajo","pillars.sub":"De los datos crudos a una decisión que alguien pueda tomar.",
      "pillars.p1title":"Data Analysis","pillars.p1desc":"Análisis, limpieza e interpretación de datos para descubrir tendencias y generar conclusiones realmente útiles.",
      "pillars.p2title":"SQL y Bases de Datos","pillars.p2desc":"Consultas, JOIN, CTE, subconsultas, funciones agregadas, funciones de ventana y organización clara de bases de datos.",
      "pillars.p3title":"Visualización y Reportes","pillars.p3desc":"Presentación clara de resultados mediante dashboards, gráficos, Excel y herramientas de Business Intelligence.",
      "skills.eyebrow":"Habilidades Técnicas","skills.title":"Herramientas con las que trabajo","skills.sub":"Un set práctico y en crecimiento para análisis, bases de datos y reportes.",
      "projects.eyebrow":"Proyectos Destacados","projects.title":"Datos reales, preguntas reales",
      "projects.sub":"Trabajo completado con datos reales — todas las consultas y hallazgos están disponibles en GitHub.",
      "process.eyebrow":"Mi Enfoque","process.title":"Mi proceso de análisis","process.sub":"Un método consistente, aplicado a cada dataset.",
      "edu.eyebrow":"Educación y Certificaciones","edu.title":"Línea de tiempo",
      "strengths.eyebrow":"Experiencia y Fortalezas","strengths.title":"Lo que aporto a un equipo",
      "currently.eyebrow":"Actualmente",
      "currently.text":"Actualmente estoy fortaleciendo mis conocimientos en SQL, Excel, Power BI y Python, mientras desarrollo proyectos con datos reales para mi portafolio y busco mi primera oportunidad profesional como Data Analyst.",
      "resume.eyebrow":"Résumé","resume.title":"Conoce el panorama completo","resume.sub":"Un resumen de una página con mi educación, habilidades y trayectoria — listo para descargar.",
      "resume.download":"Descargar PDF","resume.previewBadge":"Vista previa","resume.pendingBadge":"Résumé en PDF listo para descargar",
      "contact.eyebrow":"Contacto","contact.title":"Hablemos de datos","contact.sub":"Disponible para empleos de Data Analyst y proyectos freelance — remoto o en Puerto Rico.",
      "contact.name":"Nombre","contact.email":"Correo electrónico","contact.company":"Empresa","contact.reason":"Motivo del contacto","contact.message":"Mensaje","contact.send":"Enviar Mensaje","contact.provider":"Enviar mediante","contact.defaultMail":"Aplicación de correo predeterminada (Apple Mail, etc.)",
      "contact.linkedinSub":"Perfil profesional","contact.githubSub":"Código y proyectos","contact.emailLabel":"Correo","contact.emailSub":"Contacto directo","contact.phoneLabel":"Teléfono","contact.phoneSub":"Llama o envía un mensaje","contact.copyEmail":"Copiar correo electrónico","contact.copyPhone":"Copiar número","contact.call":"Llamar","contact.sms":"Enviar mensaje de texto (SMS)",
      "contact.placeholder":"Provisional","contact.placeholder2":"LinkedIn (provisional)","contact.placeholder3":"GitHub (provisional)",
      "footer.tag":"Portafolio de Data Analyst"
    }
  };

  var SKILL_ICONS = {
    SQL:'<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#fff" d="M12 2C7.58 2 4 3.34 4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5c0-1.66-3.58-3-8-3zm0 2c3.87 0 6 1.01 6 1.5S15.87 7 12 7 6 5.99 6 5.5 8.13 4 12 4zM6 8.24c1.36.67 3.55 1.06 6 1.06s4.64-.39 6-1.06v2.65c-1.36.67-3.55 1.06-6 1.06s-4.64-.39-6-1.06V8.24zm0 5.6c1.36.67 3.55 1.06 6 1.06s4.64-.39 6-1.06v2.65c-1.36.67-3.55 1.06-6 1.06s-4.64-.39-6-1.06v-2.65zM12 20c-3.87 0-6-1.01-6-1.5v-1.75c1.36.67 3.55 1.06 6 1.06s4.64-.39 6-1.06v1.75c0 .49-2.13 1.5-6 1.5z"/></svg>',
    PG:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#fff" d="M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z"/></svg>',
    XLS:'<svg viewBox="0 0 24 24" width="19" height="19"><path fill="#fff" d="M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm1 2v3h5V6H5zm7 0v3h7V6h-7zm-7 5v3h5v-3H5zm7 0v3h7v-3h-7zm-7 5v3h5v-3H5zm7 0v3h7v-3h-7z"/></svg>',
    PBI:'<svg viewBox="0 0 24 24" width="19" height="19"><path fill="#fff" d="M4 10h4v10H4zm6-6h4v16h-4zm6 3h4v13h-4z"/></svg>',
    PY:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#fff" d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"/></svg>',
    CLN:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#fff" d="M3 4h18l-7 9v6l-4 2v-8z"/></svg>',
    VIZ:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#fff" d="M3 17h2v4H3zm4-6h2v10H7zm4 3h2v7h-2zm4-8h2v15h-2zm4 4h2v11h-2z"/></svg>',
    DB:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#fff" stroke-width="1.6"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6M6 9v6M18 9v6M9 18h6"/></svg>',
    GH:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#fff" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
    VSC:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#fff" d="M8.6 4.6 3.4 12l5.2 7.4-1.4 1L1 12l6.2-8.4zm6.8 0 1.4-1L23 12l-6.2 8.4-1.4-1L20.6 12z"/></svg>',
    WEB:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#fff" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/></svg>',
    MS:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#fff" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 6V3.5L19.5 9H15a1 1 0 0 1-1-1z"/></svg>',
    AI:'<svg viewBox="0 0 24 24" width="19" height="19"><path fill="#fff" d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8z"/><path fill="#fff" opacity=".75" d="M19 14l.9 2.6L22.5 17.5l-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9z"/></svg>'
  };
  var LINKEDIN_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"><path d="M9 15l6-6M8 16l-2 2a3 3 0 01-4-4l3-3a3 3 0 014 0M16 8l2-2a3 3 0 014 4l-3 3a3 3 0 01-4 0"/></svg>';

  var SKILLS = [
    {id:"SQL", color:"#f97316", nameEn:"SQL", nameEs:"SQL", descEn:"Querying, joins, and relational logic across datasets.", descEs:"Consultas, joins y lógica relacional entre datasets."},
    {id:"PG", color:"#336791", nameEn:"PostgreSQL", nameEs:"PostgreSQL", descEn:"Relational database management and organization.", descEs:"Gestión y organización de bases de datos relacionales."},
    {id:"XLS", color:"#217346", nameEn:"Excel", nameEs:"Excel", descEn:"Formulas, pivot tables, and quick data modeling.", descEs:"Fórmulas, tablas dinámicas y modelado rápido de datos."},
    {id:"PBI", color:"#f2c811", nameEn:"Power BI", nameEs:"Power BI", descEn:"Interactive dashboards and business reporting.", descEs:"Dashboards interactivos y reportes de negocio."},
    {id:"PY", color:"#3776ab", nameEn:"Python", nameEs:"Python", descEn:"Data analysis with pandas and core scripting.", descEs:"Análisis de datos con pandas y scripting."},
    {id:"CLN", color:"#8b5cf6", nameEn:"Data Cleaning", nameEs:"Data Cleaning", descEn:"Handling nulls, duplicates, and inconsistent formats.", descEs:"Manejo de nulos, duplicados y formatos inconsistentes."},
    {id:"VIZ", color:"#ec4899", nameEn:"Data Visualization", nameEs:"Visualización de Datos", descEn:"Turning numbers into readable visual stories.", descEs:"Convertir números en historias visuales claras."},
    {id:"DB", color:"#06b6d4", nameEn:"Database Design", nameEs:"Diseño de BD", descEn:"Structuring schemas for clarity and performance.", descEs:"Estructurar esquemas claros y eficientes."},
    {id:"GH", color:"#24292e", nameEn:"GitHub", nameEs:"GitHub", descEn:"Version control and project hosting.", descEs:"Control de versiones y alojamiento de proyectos."},
    {id:"VSC", color:"#007acc", nameEn:"VS Code", nameEs:"VS Code", descEn:"Primary editor for scripts and queries.", descEs:"Editor principal para scripts y consultas."},
    {id:"WEB", color:"#e34f26", nameEn:"HTML & CSS", nameEs:"HTML y CSS", descEn:"Complementary front end knowledge.", descEs:"Conocimientos complementarios de front end."},
    {id:"MS", color:"#f25022", nameEn:"Microsoft Office", nameEs:"Microsoft Office", descEn:"Word, PowerPoint, and business documentation.", descEs:"Word, PowerPoint y documentación de negocio."},
    {id:"AI", color:"#10b981", nameEn:"AI Tools", nameEs:"Herramientas de IA", descEn:"Practical use of AI to speed up analysis work.", descEs:"Uso práctico de IA para acelerar el análisis."}
  ];

  var PROJECTS = [
    {
      live:true,
      titleEn:"SQL Data Job Market Analysis", titleEs:"Análisis SQL del Mercado Laboral de Datos",
      descEn:"A PostgreSQL analysis of 2023 Data Analyst job postings, answering five questions: top paying roles, the skills those roles require, the most in demand skills, the highest paying skills, and the optimal skills to learn. SQL came out as the most demanded skill (92,628 postings), followed by Excel and Python.",
      descEs:"Un análisis en PostgreSQL de ofertas de empleo de Data Analyst de 2023 que responde cinco preguntas: los puestos mejor pagados, las habilidades que exigen, las habilidades más demandadas, las mejor pagadas y las óptimas para aprender. SQL resultó ser la habilidad más demandada (92,628 ofertas), seguida de Excel y Python.",
      tools:["SQL","PostgreSQL","CTEs","JOIN","GROUP BY","VS Code","Git & GitHub"],
      problemEn:"Which Data Analyst skills are both in high demand and well paid, and which ones are worth learning first?",
      problemEs:"¿Qué habilidades de Data Analyst tienen alta demanda y buen salario a la vez, y cuáles vale la pena aprender primero?",
      processEn:"Wrote five queries joining job_postings_fact, company_dim, skills_job_dim and skills_dim; used CTEs to combine skill demand with average salary for remote roles, then visualized the results.",
      processEs:"Escribí cinco consultas uniendo job_postings_fact, company_dim, skills_job_dim y skills_dim; usé CTEs para combinar la demanda de cada habilidad con el salario promedio en puestos remotos y luego visualicé los resultados.",
      projectUrl:"https://github.com/jhimyhilton-gif/SQL_Project_Data_Job_Analysis/blob/main/README.md",
      repoUrl:"https://github.com/jhimyhilton-gif/SQL_Project_Data_Job_Analysis",
      queriesUrl:"https://github.com/jhimyhilton-gif/SQL_Project_Data_Job_Analysis/blob/main/project_sql",
      img:"assets/images/project-visualization.webp",
      imgAltEn:"Scatter plot of skill demand versus average yearly salary for Data Analyst roles",
      imgAltEs:"Gráfico de dispersión de la demanda de habilidades frente al salario anual promedio para Data Analysts",
      captionEn:"Optimal skills: demand vs. average salary (remote Data Analyst roles, 2023)",
      captionEs:"Habilidades óptimas: demanda vs. salario promedio (puestos remotos de Data Analyst, 2023)"
    }
  ];

  var PROCESS_STEPS = [
    {en:"Understand the problem", es:"Comprender el problema"},
    {en:"Collect the data", es:"Recopilar los datos"},
    {en:"Clean & prepare the data", es:"Limpiar y preparar los datos"},
    {en:"Analyze trends & relationships", es:"Analizar tendencias y relaciones"},
    {en:"Create visualizations", es:"Crear visualizaciones"},
    {en:"Communicate findings", es:"Comunicar hallazgos"}
  ];

  var TIMELINE = [
    {dateEn:"May 2026", dateEs:"Mayo 2026", titleEn:"Bachelor of Business Administration — Information Systems", titleEs:"Bachillerato en Administración de Empresas — Sistemas de Información", subEn:"Ana G. Mendez University · GPA 3.91", subEs:"Ana G. Mendez University · GPA 3.91", honors:"Summa Cum Laude", file:"assets/Certifiaciones/Ana%20G.%20Mendes%20University.pdf", diploma:true, preview:"assets/Certifiaciones/Screenshot%202026-12-11%20150246.png"},
    {dateEn:"May 29, 2026", dateEs:"29 de mayo de 2026", titleEn:"AI Course: From Zero to Agents", titleEs:"Curso de IA: De 0 a Agentes", subEn:"BIG school & Jon Hernández · Certificate of attendance · 6 hours", subEs:"BIG school y Jon Hernández · Certificado de asistencia · 6 horas", file:"assets/Certifiaciones/1780078031375.jpg"},
    {dateEn:"September 13, 2025", dateEs:"13 de septiembre de 2025", titleEn:"Legacy Responsive Web Design V8", titleEs:"Legacy Responsive Web Design V8", subEn:"freeCodeCamp · Developer certification · Approximately 300 hours", subEs:"freeCodeCamp · Certificación de desarrollador · Aproximadamente 300 horas", file:"assets/Certifiaciones/Screenshot%202026-08-22%20135525.png", verify:"https://freecodecamp.org/certification/jhimyhilton/responsive-web-design"},
    {dateEn:"Training", dateEs:"Formación", titleEn:"Basic Computer Technical Training", titleEs:"Formación técnica básica en computadoras", subEn:"", subEs:""}
  ];

  var STRENGTHS = [
    {en:"Computer setup & basic maintenance", es:"Configuración y mantenimiento básico de computadoras"},
    {en:"Technical troubleshooting", es:"Resolución de problemas técnicos"},
    {en:"Document digitization & customer service", es:"Digitalización de documentos y atención al cliente"},
    {en:"Hardware & software knowledge", es:"Conocimiento de hardware y software"},
    {en:"Experience in multicultural environments", es:"Experiencia en entornos multiculturales"},
    {en:"Bilingual communication", es:"Comunicación bilingüe"},
    {en:"Analytical thinking", es:"Pensamiento analítico"},
    {en:"Attention to detail", es:"Atención a los detalles"},
    {en:"Discipline, adaptability & teamwork", es:"Disciplina, adaptabilidad y trabajo en equipo"}
  ];

  var REASONS = [
    {en:"Freelance project", es:"Proyecto freelance"},
    {en:"Job opportunity", es:"Oportunidad laboral"},
    {en:"Collaboration", es:"Colaboración"},
    {en:"Data analysis project", es:"Proyecto de análisis de datos"},
    {en:"Professional networking", es:"Networking profesional"}
  ];

  var currentLang = "en";
  var RESUME_PDF_URL = "assets/documents/Jhimy_Hilton_Resume.pdf";

  function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

  function renderSkills(){
    var grid = document.getElementById("skillsGrid");
    grid.innerHTML = SKILLS.map(function(s){
      var icon = SKILL_ICONS[s.id] || s.id;
      return '<div class="skill-card reveal">'
        + '<div class="skill-badge" style="background:'+s.color+'">'+icon+'</div>'
        + '<h4>'+ (currentLang==="en"?s.nameEn:s.nameEs) +'</h4>'
        + '<p>'+ (currentLang==="en"?s.descEn:s.descEs) +'</p>'
        + '</div>';
    }).join("");
  }

  function renderProjects(){
    var list = document.getElementById("projectsList");
    list.innerHTML = PROJECTS.map(function(p, i){
      var toolsHtml = p.tools.map(function(t){ return '<span class="tag">'+t+'</span>'; }).join("");
      var placeholderLabel = currentLang==="en" ? "Placeholder — link pending" : "Provisional — enlace pendiente";
      var problemLabel = currentLang==="en" ? "Problem" : "Problema";
      var processLabel = currentLang==="en" ? "Process" : "Proceso";
      var viewProject = currentLang==="en" ? "View Project" : "Ver Proyecto";
      var viewRepo = currentLang==="en" ? "GitHub Repository" : "Repositorio GitHub";
      var viewDash = currentLang==="en" ? "View Dashboard" : "Ver Dashboard";
      var live = !!p.live;
      var liveLabel = currentLang==="en" ? "Live case" : "Caso activo";
      var viewQueries = currentLang==="en" ? "SQL Queries" : "Consultas SQL";
      var badge = live ? '<span class="live-badge">'+liveLabel+'</span>' : '<span class="placeholder-badge">'+placeholderLabel+'</span>';
      var actions = live
        ? '<a class="btn btn-primary" href="'+p.projectUrl+'" target="_blank" rel="noopener">'+viewProject+'</a>'
          + '<a class="btn btn-ghost" href="'+p.repoUrl+'" target="_blank" rel="noopener">'+viewRepo+'</a>'
          + '<a class="btn btn-ghost" href="'+p.queriesUrl+'" target="_blank" rel="noopener">'+viewQueries+'</a>'
        : '<button class="btn btn-ghost" disabled>'+viewProject+'</button>'
          + '<button class="btn btn-ghost" disabled>'+viewRepo+'</button>'
          + '<button class="btn btn-ghost" disabled>'+viewDash+'</button>';
      var viz = p.img
        ? '<figure class="viz-figure"><img src="'+p.img+'" alt="'+(currentLang==="en"?p.imgAltEn:p.imgAltEs)+'" loading="lazy"><figcaption>'+(currentLang==="en"?p.captionEn:p.captionEs)+'</figcaption></figure>'
        : '<div class="viz-frame"><span>'+ (currentLang==="en"?"Dashboard preview — pending":"Vista previa del dashboard — pendiente") +'</span></div>';
      return '<div class="project-card reveal">'
        + '<div>'
          + '<div class="project-head"><span class="project-num">0'+(i+1)+'</span>'+badge+'</div>'
          + '<h3>'+ (currentLang==="en"?p.titleEn:p.titleEs) +'</h3>'
          + '<p class="desc">'+ (currentLang==="en"?p.descEn:p.descEs) +'</p>'
          + '<div class="project-detail-block"><h5>'+problemLabel+'</h5><p>'+(currentLang==="en"?p.problemEn:p.problemEs)+'</p></div>'
          + '<div class="project-detail-block"><h5>'+processLabel+'</h5><p>'+(currentLang==="en"?p.processEn:p.processEs)+'</p></div>'
          + '<div class="project-tools">'+toolsHtml+'</div>'
          + '<div class="project-actions">'+actions+'</div>'
        + '</div>'
        + viz
        + '</div>';
    }).join("");
  }

  function renderProcess(){
    var rail = document.getElementById("processRail");
    rail.innerHTML = PROCESS_STEPS.map(function(s,i){
      return '<div class="process-step reveal">'
        + (i>0 ? '<span class="process-line"></span>' : '')
        + '<span class="step-num">0'+(i+1)+'</span>'
        + '<h4>'+ (currentLang==="en"?s.en:s.es) +'</h4>'
        + '</div>';
    }).join("");
  }

  function renderTimeline(){
    var tl = document.getElementById("timelineList");
    tl.innerHTML = TIMELINE.map(function(t){
      return '<div class="tl-item reveal"><span class="tl-dot"></span>'
        + '<div class="tl-date">'+ (currentLang==="en"?t.dateEn:t.dateEs) +'</div>'
        + '<h4>'+ (currentLang==="en"?t.titleEn:t.titleEs) +'</h4>'
        + (t.subEn ? '<p>'+ esc(currentLang==="en"?t.subEn:t.subEs) +'</p>' : '')
        + (t.honors ? '<div class="credential-honors">'+esc(t.honors)+'</div>' : '')
        + (t.file ? '<div class="credential-actions"><a class="btn" href="'+t.file+'" target="_blank" rel="noopener noreferrer">'+(currentLang==="en"?(t.diploma?"View Diploma":"View Certificate"):(t.diploma?"Ver diploma":"Ver certificado"))+'</a><a class="btn" href="'+t.file+'" download>'+(currentLang==="en"?"Download":"Descargar")+'</a>'+(t.verify?'<a class="btn" href="'+t.verify+'" target="_blank" rel="noopener noreferrer">'+(currentLang==="en"?"Verify Credential":"Verificar credencial")+'</a>':'')+'</div>' : '')
        + (t.preview || (t.file && !t.diploma) ? '<a class="credential-preview" href="'+(t.preview || t.file)+'" target="_blank" rel="noopener noreferrer"><img loading="lazy" src="'+(t.preview || t.file)+'" alt="'+esc(currentLang==="en"?t.titleEn:t.titleEs)+'"></a>' : '')
        + '</div>';
    }).join("");
  }

  function renderStrengths(){
    var grid = document.getElementById("strengthGrid");
    grid.innerHTML = STRENGTHS.map(function(s){
      return '<div class="strength-item reveal"><span class="dot"></span><span>'+ (currentLang==="en"?s.en:s.es) +'</span></div>';
    }).join("");
  }

  function renderReasons(){
    var wrap = document.getElementById("reasonChips");
    var selected = wrap.querySelector("input:checked");
    var selectedReason = selected ? selected.value : "Job opportunity";
    wrap.innerHTML = REASONS.map(function(r,i){
      return '<label class="reason-chip"><input type="radio" name="reason" value="'+esc(r.en)+'" '+(r.en === selectedReason ? 'checked' : '')+'>'+ (currentLang==="en"?r.en:r.es) +'</label>';
    }).join("");
  }

  function applyI18n(){
    var dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var key = el.getAttribute("data-i18n");
      if(dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.documentElement.setAttribute("lang", currentLang);
    renderSkills(); renderProjects(); renderProcess(); renderTimeline(); renderStrengths(); renderReasons();
    observeReveals();
  }

  function setLang(lang){
    currentLang = lang;
    document.querySelectorAll(".lang-toggle button").forEach(function(b){
      b.classList.toggle("active", b.getAttribute("data-lang")===lang);
    });
    try{ localStorage.setItem("jhc_lang", lang); }catch(e){}
    applyI18n();
  }

  document.querySelectorAll(".lang-toggle button").forEach(function(b){
    b.addEventListener("click", function(){ setLang(b.getAttribute("data-lang")); });
  });

  // header scroll state
  var header = document.getElementById("header");
  window.addEventListener("scroll", function(){
    header.classList.toggle("scrolled", window.scrollY > 30);
  }, {passive:true});

  // mouse-reactive background (functional micro-interaction — not gated)
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mx = 50, my = 30, tx = 50, ty = 30;
  function raf(){
    mx += (tx-mx)*0.08; my += (ty-my)*0.08;
    document.documentElement.style.setProperty("--mx", mx+"%");
    document.documentElement.style.setProperty("--my", my+"%");
    requestAnimationFrame(raf);
  }
  window.addEventListener("mousemove", function(e){
    tx = (e.clientX/window.innerWidth)*100;
    ty = (e.clientY/window.innerHeight)*100;
  }, {passive:true});
  requestAnimationFrame(raf);

  // hero portrait parallax (intrusive-scale shift -> gated by reduced motion)
  var heroPortrait = document.getElementById("heroPortrait");
  if(heroPortrait && !reduced){
    var heroEl = document.getElementById("top");
    window.addEventListener("scroll", function(){
      var rect = heroEl.getBoundingClientRect();
      if(rect.bottom < 0 || rect.top > window.innerHeight) return;
      var shift = Math.max(-60, Math.min(60, window.scrollY * 0.18));
      heroPortrait.style.transform = "translate3d(0," + shift + "px,0)";
    }, {passive:true});
  }

  // reveal on scroll
  function observeReveals(){
    var els = document.querySelectorAll(".reveal:not(.is-visible)");
    if(!("IntersectionObserver" in window)){ els.forEach(function(el){ el.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){ entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, {threshold:0.05});
    els.forEach(function(el){ io.observe(el); });
    setTimeout(function(){ document.querySelectorAll(".reveal:not(.is-visible)").forEach(function(el){ el.classList.add("is-visible"); }); }, 2500);
  }

  // mobile nav toggle
  document.getElementById("navToggle").addEventListener("click", function(){
    var links = document.querySelector(".nav-links");
    var isOpen = links.style.display === "flex";
    links.style.display = isOpen ? "none" : "flex";
    links.style.cssText += isOpen ? "" : "position:fixed; top:64px; left:0; right:0; background:rgba(8,8,12,.96); backdrop-filter:blur(16px); flex-direction:column; padding:22px 24px; gap:18px; border-bottom:1px solid var(--border);";
  });
  document.querySelectorAll(".nav-links a").forEach(function(a){
    a.addEventListener("click", function(){
      if(window.innerWidth <= 680){ document.querySelector(".nav-links").style.display = "none"; }
    });
  });

  // resume download — PDF stored in assets/documents
  function triggerResumeDownload(){
    var a = document.createElement("a");
    a.href = RESUME_PDF_URL;
    a.download = "Jhimy_Hilton_Resume.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  document.getElementById("resumeBtn").addEventListener("click", triggerResumeDownload);
  var resumePreviewBox = document.getElementById("resumePreviewBox");
  if(resumePreviewBox){ resumePreviewBox.addEventListener("click", triggerResumeDownload); }

  // Send contact form directly through Formspree.
  var contactForm = document.getElementById("contactForm");
  var contactState = "";
  var contactMessages = {
    en: {sending:"Sending message…",success:"Message sent successfully! Thank you for reaching out.",error:"Unable to send your message. Please try again.",limit:"Too many requests. Please wait and try again."},
    es: {sending:"Enviando mensaje…",success:"¡Mensaje enviado correctamente! Gracias por contactarme.",error:"No se pudo enviar el mensaje. Inténtalo nuevamente.",limit:"Demasiadas solicitudes. Espera e inténtalo nuevamente."}
  };
  function renderContactStatus(){
    var status = document.getElementById("contactStatus");
    if(status) status.textContent = contactMessages[currentLang][contactState] || "";
  }
  contactForm.addEventListener("submit", async function(e){
    e.preventDefault();
    var button = contactForm.querySelector('button[type="submit"]');
    if(button.disabled) return;
    button.disabled = true;
    contactState = "sending";
    renderContactStatus();
    try {
      var response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {Accept: "application/json"}
      });
      if(response.ok){
        contactForm.reset();
        contactState = "success";
      } else {
        contactState = response.status === 429 ? "limit" : "error";
      }
    } catch(error){
      contactState = "error";
    } finally {
      button.disabled = false;
      renderContactStatus();
    }
  });
  document.querySelectorAll(".lang-toggle button").forEach(function(button){
    button.addEventListener("click", renderContactStatus);
  });

  // Contact shortcuts: copy details and manage expandable menus.
  document.querySelectorAll("[data-copy-contact]").forEach(function(button){
    button.addEventListener("click", async function(){
      var value = button.getAttribute("data-copy-contact");
      var status = button.parentElement.querySelector(".contact-copy-status");
      try {
        await navigator.clipboard.writeText(value);
        status.textContent = currentLang === "es" ? "¡Copiado!" : "Copied!";
      } catch(error) {
        status.textContent = (currentLang === "es" ? "Copia manualmente: " : "Copy manually: ") + value;
      }
    });
  });
  document.querySelectorAll(".contact-options").forEach(function(menu){
    menu.addEventListener("toggle", function(){
      if(menu.open) document.querySelectorAll(".contact-options[open]").forEach(function(other){ if(other !== menu) other.open = false; });
    });
    menu.addEventListener("keydown", function(event){
      if(event.key === "Escape"){ menu.open = false; menu.querySelector("summary").focus(); }
    });
  });

  var quote = document.getElementById("freelanceQuote");
  if(quote) quote.addEventListener("click", function(){
    var reason = document.querySelector('#reasonChips input[value="Freelance project"]');
    if(reason) reason.checked = true;
  });

  // init: restore language preference
  try{
    var saved = localStorage.getItem("jhc_lang");
    if(saved === "es") currentLang = "es";
  }catch(e){}
  document.querySelectorAll(".lang-toggle button").forEach(function(b){
    b.classList.toggle("active", b.getAttribute("data-lang")===currentLang);
  });
  applyI18n();
})();
