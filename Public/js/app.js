// VYN landing: el formulario manda la consulta a n8n; si falla, ofrece WhatsApp
(function(){
  var f=document.getElementById('f'),ok=document.getElementById('ok');
  if(!f) return;
  var URL_N8N='https://n8n-n8n.wjkj1v.easypanel.host/webhook/vyn-web-consulta';
  var WA='https://wa.me/5491121816161';
  var v=function(id){var el=document.getElementById(id);return el?el.value.trim():''};
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var btn=f.querySelector('button[type=submit],button:not([type])');
    var datos={nombre:v('nombre'),negocio:v('negocio'),contacto:v('contacto-dato'),mensaje:v('mensaje'),web:v('web')};
    var txt='Hola VYN, quiero pedir el diagnóstico gratis.\nNombre: '+datos.nombre+
      (datos.negocio?'\nNegocio: '+datos.negocio:'')+'\nContacto: '+datos.contacto+
      (datos.mensaje?'\nQuiero automatizar: '+datos.mensaje:'');
    if(btn){btn.disabled=true;}
    var ctrl=('AbortController' in window)?new AbortController():null;
    var t=ctrl?setTimeout(function(){ctrl.abort()},10000):null;
    fetch(URL_N8N,{method:'POST',body:new URLSearchParams(datos),signal:ctrl?ctrl.signal:undefined})
      .then(function(r){if(!r.ok) throw new Error('http '+r.status);
        ok.textContent='¡Gracias! Recibimos tu consulta y te respondemos dentro de las 24 horas hábiles.';
        ok.style.display='block'; f.reset();})
      .catch(function(){
        ok.innerHTML='No pudimos enviar el formulario. <a target="_blank" rel="noopener">Escribinos por WhatsApp</a> y te respondemos enseguida.';
        ok.querySelector('a').href=WA+'?text='+encodeURIComponent(txt);
        ok.style.display='block';})
      .then(function(){if(t)clearTimeout(t); if(btn)btn.disabled=false;});
  });
})();
