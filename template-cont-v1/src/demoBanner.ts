// ===== TARJA DE DEMONSTRAÇÃO (aparece só nos modelos à venda) =====
export const DEMO_BANNER = {
  enabled: import.meta.env.VITE_DEMO_BANNER === 'true', // só liga se a variável existir (demo); no cliente fica desligada
  text: 'Este modelo de landing page está disponível para o seu negócio. Adaptamos tudo à sua necessidade.', // texto da tarja
  phoneLabel: '(11) 94545-4545',   // telefone que aparece escrito
  ctaLabel: 'Quero a minha',       // texto do botão
  whatsappNumber: '5511945454545', // DDI + DDD + número, só números
  message: 'Olá! Vi o modelo {marca} e quero saber como ter uma landing page igual para o meu negócio.', // mensagem do WhatsApp
  bgColor: '#000000',     // fundo da tarja
  textColor: '#FFFFFF',   // cor do texto
  buttonColor: '#FACC15', // cor do botão
};
