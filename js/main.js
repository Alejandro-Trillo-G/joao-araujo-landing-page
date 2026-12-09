// Configure com o número do João no formato internacional, apenas dígitos. Ex.: 5511999999999
const WHATSAPP_NUMBER = "5531999055545";
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('booking-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    'Olá, João! Gostaria de agendar uma Consultoria.',
    '',
    `Nome: ${form.get('name')}`,
    `Meu WhatsApp: ${form.get('phone')}`,
    `Data preferida: ${String(form.get('date')).split('-').reverse().join('/')}`,
    `Período: ${form.get('time')}`,
    form.get('goal') ? `Objetivo: ${form.get('goal')}` : ''
  ].filter(Boolean).join('\n');
  if (!WHATSAPP_NUMBER) {
    alert('O formulário está pronto. Para ativar o envio, configure o número de WhatsApp do João no arquivo js/main.js.');
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
