// VYN landing: el formulario abre WhatsApp con la consulta escrita
(function(){
  var f=document.getElementById('f'),ok=document.getElementById('ok');
  if(!f) return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(id){var el=document.getElementById(id);return el?el.value.trim():''};
    var txt='Hola VYN, quiero pedir el diagnóstico gratis.\nNombre: '+v('nombre')+
      (v('negocio')?'\nNegocio: '+v('negocio'):'')+
      '\nContacto: '+v('contacto-dato')+
      (v('mensaje')?'\nQuiero automatizar: '+v('mensaje'):'');
    window.open('https://wa.me/5491121816161?text='+encodeURIComponent(txt),'_blank','noopener');
    ok.style.display='block'; f.reset();
  });
})();
