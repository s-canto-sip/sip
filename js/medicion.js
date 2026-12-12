// SIP · medición con Google Analytics (GA4). Se carga en todas las páginas, también en Consulting.
// Solo manda datos desde sipartners.com.mx: en la vista previa local los eventos se quedan
// en window.dataLayer y no salen a Google.
// Eventos propios:
//   contacto             clic a un botón de WhatsApp o de correo (canal, unidad, seccion)
//   cuestionario_inicio  la primera respuesta de un cuestionario (cuestionario)
//   cuestionario_fin     el cuestionario terminado, con su resultado (cuestionario, resultado)
// Todos llevan idioma (es o en). Nunca se manda a Google un nombre, un mensaje ni un monto.
(function(){
  var ID = 'G-GDNZVKXBGR';
  // Mismos números que js/contacto.js y consulting-app/src/lib/contact.ts
  var UNIDAD = { '525515743461': 'inversiones', '529982140221': 'consulting' };

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
  if (/(^|\.)sipartners\.com\.mx$/.test(location.hostname)){
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  gtag('js', new Date());
  gtag('config', ID);

  window.sipTrack = function(name, params){
    var p = { idioma: document.documentElement.lang.indexOf('en') === 0 ? 'en' : 'es' };
    for (var k in params) p[k] = params[k];
    gtag('event', name, p);
  };

  // Un solo escucha para todos los botones de contacto, también los que se arman después
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var wa = href.match(/wa\.me\/(\d+)/);
    var mail = href.indexOf('mailto:') === 0;
    if (!wa && !mail) return;
    // Dónde estaba el botón: menu, pie, portada, cierre o el id de su sección (contacto, ubica, niveles...)
    var section = a.closest('section');
    var cls = section ? String(section.className) : '';
    var seccion = a.closest('header, .drawer, .topbar') ? 'menu'
      : a.closest('footer, .foot, .footer') ? 'pie'
      : !section ? 'otra'
      : section.id || (/hero/.test(cls) ? 'portada' : /close/.test(cls) ? 'cierre' : 'otra');
    window.sipTrack('contacto', {
      canal: wa ? 'whatsapp' : 'correo',
      unidad: wa ? (UNIDAD[wa[1]] || 'otro') : (href.indexOf('consulting@') > -1 ? 'consulting' : 'inversiones'),
      seccion: seccion
    });
  }, true);
})();
