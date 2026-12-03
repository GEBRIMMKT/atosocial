/* ============================================================
   CONFIGURAÇÕES DO SITE · Ato Social
   É o único arquivo que precisa ser editado para ligar os formulários
   ou trocar o WhatsApp e a chave PIX.
   ============================================================ */
window.ATO_CONFIG = {
  // URL do Google Apps Script que grava os cadastros na planilha privada.
  // Termina em /exec. Enquanto estiver vazia, os formulários direcionam para o WhatsApp.
  endpointCadastros: 'https://script.google.com/macros/s/AKfycbxrdjq7UWRwsKhEFTr-BfPL0qRExUmUW2rnel30v73xVJRRH14crud7ydRYqf7VdNCP/exec',

  // WhatsApp da creche (somente números, com 55 + DDD)
  whatsapp: '5561982563316',

  // Chave PIX (CNPJ) exibida na área de doação
  pix: '50980453000108',
  pixFormatada: '50.980.453/0001-08',

  instagram: 'https://www.instagram.com/atosocialdaestrutural/'
};
