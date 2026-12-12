// SIP · "Ubica tu nivel": siete preguntas, una a la vez. Al final sugiere un nivel,
// lo marca en la escalera y arma el mensaje de WhatsApp con las respuestas.
// No se guarda nada en el sitio: las respuestas solo viajan en ese mensaje.
(function(){
  var form = document.getElementById('nivelQuiz');
  if (!form) return;
  var steps = Array.prototype.slice.call(form.querySelectorAll('.s-q'));
  var bar = document.getElementById('quizBar');
  var count = document.getElementById('quizCount');
  var back = document.getElementById('quizBack');
  var reset = document.getElementById('quizReset');
  var next = document.getElementById('quizNext');
  var result = document.getElementById('quizResult');
  var go = document.getElementById('quizGo');
  var current = 0;

  var ROMAN = ['', 'I', 'II', 'III', 'IV'];
  // Textos en español y en inglés (/en/sip.html usa el mismo cuestionario).
  var EN = document.documentElement.lang.indexOf('en') === 0;
  var T = EN ? {
    levels: ['', 'emergency fund', 'retirement fund', 'real assets', 'wealth in US dollars'],
    count: function(i, n){ return 'Question ' + i + ' of ' + n; },
    done: 'Done',
    start: function(r, l){ return "You'd start at level " + r + ': ' + l + '.'; },
    why1meta: function(you){ return 'You want to ' + you + '. Before that, we build your emergency fund, so whatever you invest later can stay invested.'; },
    why1: 'We start by saving 6 to 12 months of your expenses, at your own pace, so a surprise never forces you to borrow.',
    why2: 'With your fund in place, the next step is your retirement: a plan that also comes with a tax benefit.',
    why3: 'With your fund in place, you can get into real estate with amounts that fit you.',
    why4long: 'With your fund in place and a long time horizon, you can hold part of your money in US dollars.',
    why4: "With your fund in place, you can hold part of your money in US dollars. This level is for money you won't need for 5 years or more; we'll see on our call if that's your case.",
    hello: function(name){ return 'Hi' + (name ? ", I'm " + name : '') + '. I took the quiz on sipartners.com.mx (SIP).'; },
    result: 'Result: level ',
    rows: ['Emergency fund: ', 'Monthly income: ', 'Monthly expenses: ', 'Goal: ', 'Time horizon: ', 'Invested before: '],
    none: 'no answer'
  } : {
    levels: ['', 'fondo de emergencia', 'fondo para el retiro', 'activos reales', 'patrimonio en dólares'],
    count: function(i, n){ return 'Pregunta ' + i + ' de ' + n; },
    done: 'Listo',
    start: function(r, l){ return 'Empezarías en el nivel ' + r + ': ' + l + '.'; },
    why1meta: function(you){ return 'Quieres ' + you + '. Antes de eso armamos tu fondo de emergencia: así lo que inviertas después se puede quedar invertido.'; },
    why1: 'Empezamos por juntar de 6 a 12 meses de tus gastos, a tu ritmo, para que un imprevisto no te obligue a pedir prestado.',
    why2: 'Con tu fondo listo, el siguiente paso es tu retiro: un plan que además tiene beneficio fiscal.',
    why3: 'Con tu fondo listo, puedes entrar a bienes raíces con montos que se ajustan a ti.',
    why4long: 'Con tu fondo listo y un plazo largo, puedes tener una parte de tu dinero en dólares.',
    why4: 'Con tu fondo listo, puedes tener una parte de tu dinero en dólares. Este nivel es para dinero que no vas a necesitar en 5 años o más; en la plática vemos si es tu caso.',
    hello: function(name){ return 'Hola' + (name ? ', soy ' + name : '') + '. Hice el cuestionario de sipartners.com.mx (SIP).'; },
    result: 'Resultado: nivel ',
    rows: ['Fondo de emergencia: ', 'Ingresos al mes: ', 'Gastos al mes: ', 'Meta: ', 'Plazo: ', 'He invertido antes: '],
    none: 'sin respuesta'
  };
  var LEVELS = T.levels;

  var picked = function(name){ return form.querySelector('input[name="' + name + '"]:checked'); };
  var label = function(input){ return input ? input.parentNode.textContent.trim() : ''; };

  var show = function(i, focus){
    current = i;
    steps.forEach(function(s, j){ s.hidden = j !== i; });
    result.hidden = true;
    bar.style.width = ((i + 1) / steps.length * 100) + '%';
    count.textContent = T.count(i + 1, steps.length);
    back.hidden = i === 0;
    reset.hidden = true;
    // la última pregunta (nombre) se manda con su propio botón
    next.hidden = i === steps.length - 1;
    next.disabled = !steps[i].querySelector('input:checked');
    if (focus){
      var first = steps[i].querySelector('input:checked, input');
      if (first) first.focus({ preventScroll: true });
    }
  };

  // con fondo de emergencia, el nivel sale de la meta; sin él, siempre se empieza por el I
  var levelFor = function(){
    var meta = Number(picked('meta') ? picked('meta').value : 0);
    if (!picked('fondo') || picked('fondo').value !== 'si') return 1;
    return meta >= 2 ? meta : 2;
  };

  var why = function(level){
    var meta = picked('meta');
    var largo = picked('plazo') && picked('plazo').value === 'largo';
    if (level === 1){
      if (meta && Number(meta.value) >= 2) return T.why1meta(meta.dataset.you);
      return T.why1;
    }
    if (level === 2) return T.why2;
    if (level === 3) return T.why3;
    return largo ? T.why4long : T.why4;
  };

  var finish = function(){
    var level = levelFor();
    var name = form.nombre.value.trim();
    steps.forEach(function(s){ s.hidden = true; });
    bar.style.width = '100%';
    count.textContent = T.done;
    back.hidden = true;
    next.hidden = true;
    reset.hidden = false;

    document.getElementById('quizLevel').textContent = T.start(ROMAN[level], LEVELS[level]);
    document.getElementById('quizWhy').textContent = why(level);
    document.getElementById('quizWealth').hidden = !(picked('fondo') && picked('fondo').value === 'si' && picked('ingresos') && picked('ingresos').value === 'Más de $100,000');

    var R = T.rows, none = T.none;
    var lines = [
      T.hello(name),
      T.result + ROMAN[level] + ' (' + LEVELS[level] + ').',
      '',
      R[0] + (label(picked('fondo')) || none),
      R[1] + (label(picked('ingresos')) || none),
      R[2] + (label(picked('gastos')) || none),
      R[3] + (picked('meta') ? picked('meta').dataset.text : none),
      R[4] + (picked('plazo') ? picked('plazo').dataset.text : none),
      R[5] + (picked('antes') ? picked('antes').value : none)
    ];
    go.dataset.wa = lines.join('\n');
    if (window.sipContact) window.sipContact(go);

    document.getElementById('quizSee').onclick = function(){ if (window.sipShowLevel) window.sipShowLevel(level); };
    if (window.sipShowLevel) window.sipShowLevel(level);
    result.hidden = false;
    result.focus({ preventScroll: true });
    if (window.sipTrack) window.sipTrack('cuestionario_fin', { cuestionario: 'nivel_sip', resultado: 'nivel_' + level });
  };

  // con el dedo o el mouse, elegir una opción avanza sola; con teclado las flechas solo
  // cambian la opción y se avanza con "Siguiente" o Enter, para no saltarse preguntas
  var byPointer = false;
  var started = false; // para medir solo la primera respuesta
  form.addEventListener('pointerdown', function(){ byPointer = true; });
  form.addEventListener('keydown', function(e){
    byPointer = false;
    if (e.key === 'Enter' && e.target.type === 'radio'){ e.preventDefault(); next.click(); }
  });
  form.addEventListener('change', function(e){
    if (e.target.type !== 'radio') return;
    if (!started && window.sipTrack){ started = true; window.sipTrack('cuestionario_inicio', { cuestionario: 'nivel_sip' }); }
    var i = steps.indexOf(e.target.closest('.s-q'));
    next.disabled = false;
    if (!byPointer) return;
    setTimeout(function(){ if (current === i && i < steps.length - 1) show(i + 1, true); }, 220);
  });
  form.addEventListener('submit', function(e){ e.preventDefault(); finish(); });
  back.addEventListener('click', function(){ if (current > 0) show(current - 1, true); });
  next.addEventListener('click', function(){ if (current < steps.length - 1) show(current + 1, true); });
  reset.addEventListener('click', function(){ form.reset(); show(0, true); });

  show(0);
})();
