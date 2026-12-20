(function(){
  "use strict";

  var PROCESS_STEPS = [
    {en:"Understand the problem", es:"Comprender el problema"},
    {en:"Collect the data", es:"Recopilar los datos"},
    {en:"Clean & prepare the data", es:"Limpiar y preparar los datos"},
    {en:"Analyze trends & relationships", es:"Analizar tendencias y relaciones"},
    {en:"Create visualizations", es:"Crear visualizaciones"},
    {en:"Communicate findings", es:"Comunicar hallazgos"}
  ];

  var TIMELINE = [
    {dateEn:"May 2026", dateEs:"Mayo 2026", titleEn:"Bachelor of Business Administration — Information Systems", titleEs:"Bachillerato en Administración de Empresas — Sistemas de Información", subEn:"Ana G. Mendez University · GPA 3.91", subEs:"Ana G. Mendez University · GPA 3.91", honors:"Summa Cum Laude", file:"/assets/Certifiaciones/Ana%20G.%20Mendes%20University.pdf", diploma:true, preview:"/assets/Certifiaciones/Screenshot%202026-12-11%20150246.png"},
    {dateEn:"May 29, 2026", dateEs:"29 de mayo de 2026", titleEn:"AI Course: From Zero to Agents", titleEs:"Curso de IA: De 0 a Agentes", subEn:"BIG school & Jon Hernández · Certificate of attendance · 6 hours", subEs:"BIG school y Jon Hernández · Certificado de asistencia · 6 horas", file:"/assets/Certifiaciones/1780078031375.jpg"},
    {dateEn:"September 13, 2025", dateEs:"13 de septiembre de 2025", titleEn:"Legacy Responsive Web Design V8", titleEs:"Legacy Responsive Web Design V8", subEn:"freeCodeCamp · Developer certification · Approximately 300 hours", subEs:"freeCodeCamp · Certificación de desarrollador · Aproximadamente 300 horas", file:"/assets/Certifiaciones/Screenshot%202026-08-22%20135525.png", verify:"https://freecodecamp.org/certification/jhimyhilton/responsive-web-design"},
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

  var currentLang = document.documentElement.lang === "es" ? "es" : "en";

  function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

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

  // header scroll state
  var header = document.getElementById("header");
  window.addEventListener("scroll", function(){
    header.classList.toggle("scrolled", window.scrollY > 30);
  }, {passive:true});

  // Animate only while the pointer is moving; respect reduced motion.
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mx = 50, my = 30, tx = 50, ty = 30, frame = 0;
  function raf(){
    mx += (tx-mx)*0.08; my += (ty-my)*0.08;
    document.documentElement.style.setProperty("--mx", mx+"%");
    document.documentElement.style.setProperty("--my", my+"%");
    frame = Math.abs(tx-mx)+Math.abs(ty-my) > 0.1 ? requestAnimationFrame(raf) : 0;
  }
  if(!reduced && matchMedia("(pointer: fine)").matches){
    window.addEventListener("mousemove", function(e){
      tx = e.clientX/window.innerWidth*100;
      ty = e.clientY/window.innerHeight*100;
      if(!frame) frame = requestAnimationFrame(raf);
    }, {passive:true});
  }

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
    if(reduced) return;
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

  // Mobile navigation, including keyboard and viewport changes.
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("primaryNav");
  var mobileNav = matchMedia("(max-width: 680px)");
  function setNav(open){
    navLinks.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }
  navToggle.addEventListener("click", function(){ setNav(navToggle.getAttribute("aria-expanded") !== "true"); });
  navLinks.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ setNav(false); }); });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true"){
      setNav(false); navToggle.focus();
    }
  });
  mobileNav.addEventListener("change", function(){ setNav(false); });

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
        document.dispatchEvent(new Event("portfolio:contact-success"));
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

  // Static localized pages own their language; enhance secondary sections only.
  renderProcess(); renderTimeline(); renderStrengths(); renderReasons();
  document.documentElement.classList.add("enhanced");
  observeReveals();
})();
