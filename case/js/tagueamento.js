// Preencha este arquivo com qualquer código que você necessite para realizar a
// coleta, desde a biblioteca analytics.js, gtag.js ou o snippet do Google Tag 
// Manager. No último caso, não é necessário implementar a tag <noscript>.
// O ambiente dispõe da jQuery 3.5.1, então caso deseje, poderá utilizá-la
// para fazer a sua coleta.
// Caso tenha alguma dúvida sobre o case, não hesite em entrar em contato.

(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TDKZTMLD');

// Inicialização do dataLayer
window.dataLayer = window.dataLayer || [];


document.addEventListener("DOMContentLoaded", function() {

  // ==========================================
  // EVENTOS DO MENU (Todas as Páginas)
  // ==========================================

  // Clique no link "Entre em Contato"
  var linkContato = document.querySelector('.menu-lista-contato');
  if (linkContato) {
    linkContato.addEventListener('click', function() {
      window.dataLayer.push({ 
        'event': 'click',
        'page_location': window.location.href, 
        'element_name': 'entre_em_contato', 
        'element_group': 'menu' 
      });
    });
  }

  // Clique no link "Download PDF"
  var linkDownload = document.querySelector('.menu-lista-download');
  if (linkDownload) {
    linkDownload.addEventListener('click', function() {
      window.dataLayer.push({ 
        'event': 'file_download',
        'page_location': window.location.href, 
        'element_name': 'download_pdf', 
        'element_group': 'menu' 
      });
    });
  }

  // ==========================================
  // EVENTOS DA PÁGINA: Análise
  // ==========================================

  // Clique nos botões/cards "Ver Mais"
  var cardsMontadoras = document.querySelectorAll('.card-montadoras');
  if (cardsMontadoras.length > 0) {
    cardsMontadoras.forEach(function(card) {
      card.addEventListener('click', function() {
        // Captura o valor do atributo data-name do HTML (Lorem, Ipsum, Dolor)
        var nomeConteudo = card.getAttribute('data-name') || 'indefinido';
        
        window.dataLayer.push({
          'event': 'click',
          'page_location': window.location.href,
          'element_name': nomeConteudo.toLowerCase(), 
          'element_group': 'ver_mais'
        });
      });
    });
  }

  // ==========================================
  // EVENTOS DA PÁGINA: Sobre (Formulário)
  // ==========================================

  var formContato = document.querySelector('form.contato');
  if (formContato) {
    var formStarted = false;
    var formInputs = formContato.querySelectorAll('input');

    // Evento: form_start (quando o primeiro campo é preenchido/alterado)
    formInputs.forEach(function(input) {
      input.addEventListener('change', function() {
        if (!formStarted) {
          formStarted = true;
          window.dataLayer.push({
            'event': 'form_start',
            'page_location': window.location.href,
            'form_id': formContato.id || '',
            'form_name': formContato.name || '',
            'form_destination': formContato.action || ''
          });
        }
      });
    });

    // Evento: form_submit e view_form_success (quando o formulário é enviado)
    formContato.addEventListener('submit', function() {
      var botaoSubmit = formContato.querySelector('button[type="submit"]');
      var textoBotao = botaoSubmit ? botaoSubmit.innerText.toLowerCase() : 'enviar';

      // Dispara o evento de submissão
      window.dataLayer.push({
        'event': 'form_submit',
        'page_location': window.location.href,
        'form_id': formContato.id || '',
        'form_name': formContato.name || '',
        'form_destination': formContato.action || '',
        'form_submit_text': textoBotao
      });

      // Dispara o evento de sucesso do popup logo em seguida
      // (Assumindo que o main.js da DP6 exibe a lightbox de sucesso automaticamente no submit)
      window.dataLayer.push({
        'event': 'view_form_success',
        'page_location': window.location.href,
        'form_id': formContato.id || '',
        'form_name': formContato.name || ''
      });
    });
  }

});