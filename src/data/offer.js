// Conteúdo da seção de orçamento. Mesmos valores do texto `preco` em prospector/templates.yaml: mudou lá, muda aqui.
export const OFFER = {
  badge: 'Orçamento sob medida',
  cardTitle: 'Site profissional completo',
  priceLabel: 'Criação do site',
  priceValue: 'R$ 400',
  priceNote: 'no 1º mês. Ou R$ 950 uma vez só, com a manutenção à parte',
  monthly: 147,
  monthlyNote: 'só a partir do 3º mês, para manter tudo no ar',
  reassurance: 'Orçamento sem compromisso',
  ctaLabel: 'Pedir meu orçamento',
  ctaMessage: 'Olá, Lucas e Felipe! Vi o portfólio e quero um orçamento de site para o meu negócio. Podemos conversar?',
  // Linha do tempo de pagamento: o 2º mês não tem mensalidade.
  steps: [
    { tag: 'Mês 1', title: 'Criação do site', desc: 'R$ 400 no primeiro mês. Você aprova a prévia antes de publicar.' },
    { tag: 'Mês 2', title: 'Sem mensalidade', desc: 'O site já está no ar e você não paga nada neste mês.' },
    { tag: 'Mês 3 em diante', title: 'R$ 147 por mês', desc: 'Hospedagem, manutenção e suporte para manter tudo funcionando.' }
  ],
  siteIncludes: [
    'Site profissional feito sob medida para o seu negócio',
    'Layout que funciona no celular, tablet e computador',
    'Botão de WhatsApp para o cliente falar com você em um toque',
    'Estrutura pronta para aparecer no Google',
    'Domínio próprio e cadeado de segurança (HTTPS)'
  ],
  monthlyIncludes: [
    'Hospedagem rápida e site sempre no ar',
    'Manutenção e atualizações de segurança',
    'Ajustes de texto e fotos quando precisar',
    'Suporte direto com quem fez o site'
  ],
  guarantees: [
    { icon: 'shield', title: 'Você aprova antes', desc: 'Mostramos uma prévia e só publicamos quando você gostar.' },
    { icon: 'people', title: 'Fala com quem faz', desc: 'Sem intermediário: o contato é direto com a dupla.' },
    { icon: 'zap', title: 'Pensado para vender', desc: 'Cada seção leva o visitante até o seu WhatsApp.' }
  ],
  comparison: {
    without: [
      'O cliente procura no Google e encontra o concorrente',
      'Você depende só de rede social para ser achado',
      'Fica difícil passar confiança para quem não te conhece'
    ],
    with: [
      'Seu negócio aparece quando o cliente procura',
      'Um endereço profissional para mandar para qualquer pessoa',
      'Contatos chegando no WhatsApp a qualquer hora'
    ]
  }
};

// Tabela de pacotes: implantação paga uma vez + mensalidade.
export const PACKAGES = [
  { id: 'site', name: 'Site', desc: 'Site profissional com botão de WhatsApp, pronto para o Google.', setup: 'R$ 400', monthly: 'R$ 147' },
  { id: 'bot', name: 'Bot de WhatsApp', desc: 'Atendimento automático com menu e regras: responde, encaminha e agenda.', setup: 'R$ 715', monthly: 'R$ 197' },
  { id: 'bot-ia', name: 'Bot com IA', desc: 'Conversa natural com inteligência artificial, treinada no seu negócio.', setup: 'R$ 1.000', monthly: 'R$ 247', note: 'com limite de conversas por mês' },
  { id: 'site-bot', name: 'Site + bot', desc: 'O site leva o cliente ao WhatsApp e o bot já começa o atendimento.', setup: 'R$ 950 a 1.200', monthly: 'R$ 197 a 247' },
  { id: 'crm', name: 'CRM + agenda', desc: 'Clientes, vendas e horários organizados num lugar só, com lembretes.', setup: 'R$ 497', monthly: 'R$ 97' },
  { id: 'completo', name: 'Completo', desc: 'Site, bot e CRM com agenda funcionando juntos.', setup: 'R$ 1.100', monthly: 'R$ 297', note: 'em 2x de R$ 550; mensalidade só a partir do 4º mês', featured: true }
];
