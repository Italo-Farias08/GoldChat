const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const sites = {};

app.post('/gerar', (req, res) => {
  const { descricao } = req.body;
  if (!descricao) return res.status(400).json({ erro: 'Descrição obrigatória' });
  const resultado = gerarSite(descricao);
  if (resultado.erro) return res.json({ erro: resultado.erro });
  const id = Math.random().toString(36).substr(2, 8);
  sites[id] = resultado.html;
  res.json({ html: resultado.html, id });
});

app.get('/site/:id', (req, res) => {
  const html = sites[req.params.id];
  if (!html) return res.status(404).send('Site não encontrado');
  res.send(html);
});

// ── Utilitários ──────────────────────────────────────────────

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

// Cores por tipo com múltiplas paletas
const paletas = {
  cafeteria: [
    { bg: '#faf6f1', texto: '#2c1a0e', primaria: '#7c4a1e', secundaria: '#f0e6d8' },
    { bg: '#1a0f08', texto: '#f5ede0', primaria: '#d4853a', secundaria: '#2a1a0e' },
    { bg: '#f5f0eb', texto: '#1a1208', primaria: '#5c3310', secundaria: '#e8ddd0' },
    { bg: '#fff8f0', texto: '#2c1810', primaria: '#c0622a', secundaria: '#fde8d5' },
  ],
  lanchonete: [
    { bg: '#fff9f0', texto: '#1a0a00', primaria: '#e05c00', secundaria: '#ffeedd' },
    { bg: '#0f0f0f', texto: '#ffffff', primaria: '#ff6b00', secundaria: '#1a1a1a' },
    { bg: '#fff0f0', texto: '#1a0000', primaria: '#cc2200', secundaria: '#ffe0d5' },
    { bg: '#f5fff0', texto: '#0a1a00', primaria: '#2d8c00', secundaria: '#deffcc' },
  ],
  barbearia: [
    { bg: '#111111', texto: '#f0f0f0', primaria: '#c9a84c', secundaria: '#1e1e1e' },
    { bg: '#0a0a0a', texto: '#e8e8e8', primaria: '#e8e8e8', secundaria: '#161616' },
    { bg: '#f8f5f0', texto: '#111111', primaria: '#111111', secundaria: '#ede9e3' },
    { bg: '#0d0d1a', texto: '#e0e0ff', primaria: '#6655cc', secundaria: '#16162a' },
  ],
  academia: [
    { bg: '#0a0a0a', texto: '#ffffff', primaria: '#e63946', secundaria: '#1a1a1a' },
    { bg: '#0a0a0a', texto: '#ffffff', primaria: '#00d4aa', secundaria: '#0f1f1c' },
    { bg: '#0a0a14', texto: '#ffffff', primaria: '#6c63ff', secundaria: '#12121e' },
    { bg: '#fff', texto: '#111', primaria: '#e63946', secundaria: '#fff0f0' },
  ],
  cassino: [
    { bg: '#0d1f0d', texto: '#f5f0e0', primaria: '#c9a84c', secundaria: '#162616' },
    { bg: '#0d0d0d', texto: '#f0f0f0', primaria: '#c9a84c', secundaria: '#1a1a1a' },
    { bg: '#1a0000', texto: '#f5e0e0', primaria: '#cc3333', secundaria: '#2a0808' },
    { bg: '#0a0a1f', texto: '#e0e0ff', primaria: '#8855ff', secundaria: '#12122a' },
  ],
  portfolio: [
    { bg: '#f9fafb', texto: '#111827', primaria: '#4f46e5', secundaria: '#eef2ff' },
    { bg: '#0f0f0f', texto: '#f5f5f5', primaria: '#6c63ff', secundaria: '#1a1a1a' },
    { bg: '#fff', texto: '#111', primaria: '#059669', secundaria: '#ecfdf5' },
    { bg: '#fafafa', texto: '#111', primaria: '#e11d48', secundaria: '#fff0f3' },
  ],
  loja: [
    { bg: '#f9fafb', texto: '#111827', primaria: '#059669', secundaria: '#ecfdf5' },
    { bg: '#fff', texto: '#111', primaria: '#7c3aed', secundaria: '#f5f3ff' },
    { bg: '#0f0f0f', texto: '#fff', primaria: '#f59e0b', secundaria: '#1a1500' },
    { bg: '#fff5f5', texto: '#1a0000', primaria: '#e11d48', secundaria: '#ffe4e6' },
  ],
  blog: [
    { bg: '#fffdf7', texto: '#1a1a1a', primaria: '#d97706', secundaria: '#fef3c7' },
    { bg: '#f8faff', texto: '#111', primaria: '#2563eb', secundaria: '#eff6ff' },
    { bg: '#0f0f0f', texto: '#f5f5f5', primaria: '#f59e0b', secundaria: '#1a1500' },
    { bg: '#fff', texto: '#111', primaria: '#7c3aed', secundaria: '#f5f3ff' },
  ],
  evento: [
    { bg: '#0f0f1a', texto: '#f0f0ff', primaria: '#7c3aed', secundaria: '#1e1535' },
    { bg: '#0f0f0f', texto: '#fff', primaria: '#e11d48', secundaria: '#1a0008' },
    { bg: '#0a1f0a', texto: '#e0ffe0', primaria: '#16a34a', secundaria: '#0f2a0f' },
    { bg: '#1a0f00', texto: '#fff5e0', primaria: '#f59e0b', secundaria: '#2a1a00' },
  ],
  landing: [
    { bg: '#f9fafb', texto: '#111827', primaria: '#4f46e5', secundaria: '#eef2ff' },
    { bg: '#fff', texto: '#111', primaria: '#059669', secundaria: '#ecfdf5' },
    { bg: '#0f0f0f', texto: '#fff', primaria: '#6c63ff', secundaria: '#1a1a1a' },
    { bg: '#fffbf0', texto: '#1a1000', primaria: '#d97706', secundaria: '#fef3c7' },
  ],
  estudos: [
    { bg: '#f0f7ff', texto: '#0f1e3c', primaria: '#2563eb', secundaria: '#dbeafe' },
    { bg: '#f5f0ff', texto: '#1a0f3c', primaria: '#7c3aed', secundaria: '#ede9fe' },
    { bg: '#0f0f0f', texto: '#fff', primaria: '#2563eb', secundaria: '#0f1f3c' },
    { bg: '#f0fff5', texto: '#0f2a1a', primaria: '#059669', secundaria: '#dcfce7' },
  ],
};

// Textos variáveis por tipo
const copys = {
  cafeteria: {
    taglines: ['O café perfeito para o seu momento', 'Cada xícara conta uma história', 'O sabor que aquece a alma', 'Grãos raros, momentos únicos'],
    subtextos: [
      'Grãos selecionados, ambiente aconchegante e um atendimento feito com carinho.',
      'Do campo à xícara, cada etapa é tratada com amor e técnica apurada.',
      'Um lugar onde o tempo desacelera e o café faz tudo ficar bem.',
      'Torrefação artesanal, baristas apaixonados e um ambiente que convida a ficar.',
    ],
    ctas: ['Ver cardápio completo', 'Explorar o menu', 'Conhecer nosso café', 'Ver o que preparamos'],
    itens: [
      [['Espresso Clássico','Encorpado e intenso, com crema perfeita.','R$ 7,00'],['Cappuccino Artesanal','Espuma aveludada e leite vaporizado na medida certa.','R$ 12,00'],['Pão de Queijo','Fresquinho, saído do forno a toda hora.','R$ 6,00'],['Bolo de Canela','Receita da casa com especiarias selecionadas.','R$ 10,00']],
      [['Cold Brew','18 horas de extração a frio. Suave e refrescante.','R$ 14,00'],['Flat White','Espresso duplo com microespuma sedosa.','R$ 13,00'],['Croissant de Manteiga','Importado, folhado e recheado com manteiga francesa.','R$ 11,00'],['Cheesecake de Frutas','Cremoso, com calda de frutas vermelhas.','R$ 16,00']],
    ],
  },
  lanchonete: {
    taglines: ['Sabor de verdade em cada mordida', 'Feito com fogo, servido com orgulho', 'O melhor burger da região', 'Comida boa, ponto final'],
    subtextos: [
      'Ingredientes frescos, porções generosas e aquele gostinho que você não esquece.',
      'Burguer artesanal, batata crocante e muito sabor. Simples assim.',
      'Cada lanche é preparado na hora, sem pressa e sem economizar nos ingredientes.',
      'Do pão artesanal ao molho secreto — tudo feito aqui, com amor.',
    ],
    ctas: ['Ver cardápio completo', 'Pedir agora', 'Montar meu lanche', 'Ver os combos'],
  },
  barbearia: {
    taglines: ['Arte e precisão em cada corte', 'O corte que define quem você é', 'Tradição e estilo num só lugar', 'Cada detalhe importa'],
    subtextos: [
      'Mais do que uma barbearia — um ritual. Atenção exclusiva, técnica apurada.',
      'Profissionais certificados que entendem que cabelo e barba são expressão de identidade.',
      'Ambiente masculino, atendimento premium e resultados que falam por si.',
      'Navalha afiada, mãos experientes e um café enquanto você espera.',
    ],
    ctas: ['Agendar horário', 'Reservar meu horário', 'Quero agendar', 'Marcar agora'],
  },
  academia: {
    taglines: ['Seu corpo. Sua evolução.', 'Sem desculpas, só resultados', 'Onde limites são superados', 'Sua melhor versão começa aqui'],
    subtextos: [
      'Equipamentos de ponta, instrutores certificados e um ambiente feito para resultados.',
      'Treino sério, comunidade incrível e estrutura completa pra você ir além.',
      'Cada treino é um passo. Cada passo é uma conquista. Vem com a gente.',
      'Do iniciante ao atleta — temos o plano certo pra cada fase da sua jornada.',
    ],
    ctas: ['Quero começar', 'Conhecer planos', 'Começar agora', 'Ver estrutura'],
  },
  cassino: {
    taglines: ['Jogue com estilo. Ganhe com sorte.', 'A sorte favorece os ousados', 'Entretenimento de alto nível', 'Onde a emoção nunca para'],
    subtextos: [
      'Centenas de jogos, bônus exclusivos e a melhor experiência de apostas online.',
      'Plataforma segura, pagamentos rápidos e suporte 24 horas pra você jogar sem preocupação.',
      'Do poker clássico às slots modernas — diversão garantida pra todos os estilos.',
      'Bônus de boas-vindas, torneios semanais e jackpots que mudam vidas.',
    ],
    ctas: ['Criar conta grátis', 'Jogar agora', 'Quero meu bônus', 'Começar a jogar'],
  },
  portfolio: {
    taglines: ['Desenvolvedor que transforma ideias em código', 'Design + código + resultado', 'Criando o digital do futuro', 'Interfaces que as pessoas amam usar'],
    subtextos: [
      'Crio interfaces modernas, APIs robustas e experiências digitais que encantam.',
      'Full-stack apaixonado por performance, acessibilidade e código limpo.',
      'Do wireframe ao deploy — entrego projetos completos com qualidade e prazo.',
      'Cada projeto é uma oportunidade de resolver um problema real com tecnologia.',
    ],
    ctas: ['Ver projetos', 'Baixar CV', 'Ver meu trabalho', 'Entrar em contato'],
  },
  loja: {
    taglines: ['Qualidade que você pode sentir', 'Produtos que fazem a diferença', 'Selecionado com cuidado pra você', 'O melhor, direto pra sua casa'],
    subtextos: [
      'Produtos selecionados com cuidado para quem valoriza o melhor.',
      'Qualidade garantida, entrega rápida e preço justo em cada produto.',
      'Uma curadoria especial de itens que combinam estilo e funcionalidade.',
      'Do básico ao especial — temos tudo que você precisa em um só lugar.',
    ],
    ctas: ['Comprar agora', 'Ver coleção', 'Explorar produtos', 'Ver novidades'],
  },
  blog: {
    taglines: ['Ideias que inspiram', 'Conteúdo que faz você pensar', 'Escrita honesta sobre o que importa', 'Reflexões do cotidiano'],
    subtextos: [
      'Artigos sobre produtividade, tecnologia e o que aprendo no caminho.',
      'Um espaço de reflexão sobre carreira, vida e as coisas que realmente importam.',
      'Textos curtos e diretos sobre temas que merecem mais atenção.',
      'Compartilhando aprendizados, erros e descobertas da minha jornada.',
    ],
    ctas: ['Ler artigo', 'Continuar lendo', 'Ver mais', 'Ler completo'],
  },
  evento: {
    taglines: ['Uma noite inesquecível', 'O evento do ano chegou', 'Viva essa experiência', 'Momentos que ficam pra sempre'],
    subtextos: [
      'Uma noite com os melhores artistas, palcos incríveis e energia única.',
      'Prepare-se para uma experiência que vai muito além do esperado.',
      'Música, arte e conexão — tudo no mesmo lugar, na mesma noite.',
      'O show que a cidade estava esperando. Garanta seu lugar.',
    ],
    ctas: ['Garantir ingresso', 'Comprar ingresso', 'Quero participar', 'Ver lineup'],
  },
  landing: {
    taglines: ['A solução mais inteligente para o seu negócio', 'Simples. Poderoso. Resultado.', 'Tecnologia que trabalha por você', 'O próximo nível começa aqui'],
    subtextos: [
      'Simples de usar, poderoso nos resultados. Comece hoje.',
      'Automatize, escale e cresça sem complicação.',
      'A ferramenta que faltava pra você parar de perder tempo e começar a lucrar.',
      'Empresas que crescem usam soluções inteligentes. Seja uma delas.',
    ],
    ctas: ['Começar grátis', 'Criar conta', 'Quero testar', 'Ver demonstração'],
  },
  estudos: {
    taglines: ['Aprenda no seu ritmo', 'Conhecimento que transforma', 'Do zero ao avançado', 'Estude com propósito'],
    subtextos: [
      'Conteúdo organizado, exercícios práticos e uma comunidade que cresce junto.',
      'Método validado, instrutores experientes e certificado reconhecido pelo mercado.',
      'Aprenda fazendo — nossos projetos práticos te preparam pra vida real.',
      'Sem enrolação, sem teoria vazia. Só o que você realmente precisa aprender.',
    ],
    ctas: ['Começar agora', 'Ver módulos', 'Quero aprender', 'Começar grátis'],
  },
};

// ── CSS responsivo injetado em TODOS os sites gerados ───────
// Cada template foi desenhado pra desktop (grids de 2/3/4 colunas,
// títulos de 4-5.5rem, paddings de 4-8rem). Sem isso, no celular
// as colunas ficam espremidas, o texto vaza da tela e o layout
// "quebra". Esse bloco é anexado no final do <style> de cada
// página gerada e sobrescreve (com !important, quando preciso)
// as regras originais só abaixo de 640px de largura.
const RESPONSIVE_CSS = `
@media (max-width: 640px) {
  html, body { overflow-x: hidden !important; max-width: 100vw; }

  /* Qualquer grid de várias colunas (hero dividido, planos, features,
     stats, cards, menu...) vira coluna única no celular */
  * { grid-template-columns: 1fr !important; }

  /* Containers flex que normalmente ficam em linha (nav, botões em
     grupo) passam a quebrar linha em vez de espremer ou vazar */
  nav, nav ul, .btns, [class*="btns"], [class*="nav-r"] {
    flex-wrap: wrap !important;
  }
  nav {
    padding: 1rem 1.25rem !important;
    gap: 0.75rem !important;
  }
  nav ul {
    gap: 1rem !important;
    width: 100%;
  }

  /* Estrutura principal: nav/section/footer são os blocos usados
     em TODOS os templates pra hero, cardápio, planos, features etc.
     Reduzimos o padding lateral gigante (4rem/8rem) pra caber na tela */
  section, footer {
    padding: 2.5rem 1.25rem !important;
  }
  /* Sub-blocos internos do hero (hero-text, hero-side, hero-lado,
     hero-img, hero-emoji, topo, sobre...) também tem padding grande */
  [class*="hero"], .topo, .sobre, .topo-direita {
    padding: 2rem 1.25rem !important;
    text-align: left !important;
    min-height: auto !important;
  }

  /* Títulos gigantes (até 5.5rem) ficam ilegíveis e vazam da tela */
  h1 { font-size: clamp(1.9rem, 9vw, 2.6rem) !important; line-height: 1.2 !important; }
  h2 { font-size: clamp(1.4rem, 7vw, 1.9rem) !important; line-height: 1.25 !important; }
  p  { font-size: 0.95rem !important; }

  /* Blocos decorativos só com emoji gigante (8-12rem) ocupam a tela
     inteira no celular — reduzimos e tiram o protagonismo visual */
  [class*="emoji"], [class*="hero-img"], [class*="hero-side"],
  [class*="hero-lado"] {
    font-size: 3.5rem !important;
    padding: 1.5rem !important;
    min-height: auto !important;
  }

  /* Qualquer mídia respeita a largura da tela */
  img, iframe, svg, video { max-width: 100% !important; }

  /* Botões e badges ocupam a largura total em vez de ficar
     espremidos um do lado do outro */
  a[class*="btn"], button[class*="btn"] {
    width: 100%;
    text-align: center;
  }
}
`;

function gerarSite(descricao) {
  const d = descricao.toLowerCase();
  const tipo = detectarTipo(d);
  if (!tipo) return { erro: 'não reconhecido' };
  const cores = pick(paletas[tipo]);
  const nome = extrairNome(descricao, tipo);
  const copy = copys[tipo];
  const variante = Math.floor(Math.random() * 3); // 0, 1 ou 2
  const htmlGerado = templates[tipo](nome, cores, copy, variante);
  return { html: injetarResponsivo(htmlGerado) };
}

// Insere o CSS responsivo bem antes do </style> de cada página gerada,
// sem precisar editar cada um dos +30 templates individualmente.
function injetarResponsivo(html) {
  return html.replace('</style>', RESPONSIVE_CSS + '</style>');
}

function detectarTipo(d) {
  if (d.includes('café') || d.includes('cafe') || d.includes('cafeteria') || d.includes('coffee')) return 'cafeteria';
  if (d.includes('pizza') || d.includes('lanche') || d.includes('lanchonete') || d.includes('hamburger') || d.includes('hamburguer') || d.includes('burger') || d.includes('comida') || d.includes('restaurante')) return 'lanchonete';
  if (d.includes('barbearia') || d.includes('barbeiro') || d.includes('barber')) return 'barbearia';
  if (d.includes('academia') || d.includes('gym') || d.includes('fitness') || d.includes('musculação') || d.includes('treino')) return 'academia';
  if (d.includes('cassino') || d.includes('casino') || d.includes('aposta') || d.includes('bet') || d.includes('jogo') || d.includes('roleta') || d.includes('poker')) return 'cassino';
  if (d.includes('portfólio') || d.includes('portfolio') || d.includes('desenvolvedor') || d.includes('designer') || d.includes('freelancer') || d.includes('sobre mim')) return 'portfolio';
  if (d.includes('estudo') || d.includes('guia') || d.includes('aprender') || d.includes('curso') || d.includes('educação') || d.includes('escola')) return 'estudos';
  if (d.includes('loja') || d.includes('produto') || d.includes('venda') || d.includes('shop') || d.includes('ecommerce') || d.includes('e-commerce') || d.includes('roupa') || d.includes('moda')) return 'loja';
  if (d.includes('blog') || d.includes('artigo') || d.includes('post') || d.includes('notícia')) return 'blog';
  if (d.includes('evento') || d.includes('festa') || d.includes('show') || d.includes('conferência') || d.includes('festival')) return 'evento';
  if (d.includes('landing') || d.includes('startup') || d.includes('empresa') || d.includes('negócio') || d.includes('serviço')) return 'landing';
  return null;
}

function extrairNome(descricao, tipo) {
  const match = descricao.match(/(?:para|de|do|da|chamad[oa]|chama|nome[: ]+|chamo)\s+([A-ZÀ-úa-z][a-zA-ZÀ-ú\s]{1,30})/i);
  if (match) return match[1].trim();
  const nomes = {
    cafeteria: ['Café Aroma','Grão & Alma','Café do Sítio','Casa do Espresso'],
    lanchonete: ['Sabor & Cia','Burguer Bros','Gordo & Feliz','Casa do Lanche'],
    barbearia: ['Barbearia Clássica','Corte & Arte','The Barber Shop','Studio Barber'],
    academia: ['FitZone Academia','Iron Body','Power Gym','Evolve Fitness'],
    cassino: ['Royal Bet','Golden Club','Luck Casino','Ace Bet'],
    portfolio: ['Meu Portfólio','Dev Studio','Creative Dev','Code & Design'],
    estudos: ['Guia de Estudos','LearnPath','EduFlow','Aprenda Já'],
    loja: ['Minha Loja','Shop Premium','Style Store','Nova Coleção'],
    blog: ['Meu Blog','Diário Digital','Reflexões','Palavras Soltas'],
    evento: ['Meu Evento','Festival Lives','The Show','Grande Festa'],
    landing: ['Meu Negócio','StartUp Co','Nova Empresa','Solução Pro'],
  };
  return pick(nomes[tipo] || ['Meu Site']);
}

// ── TEMPLATES com variantes ──────────────────────────────────

const templates = {

cafeteria: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  const itens = pick(copy.itens);

  if (v === 0) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Georgia',serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 3rem;border-bottom:1px solid ${c.secundaria}}.logo{font-size:1.4rem;font-weight:700;color:${c.primaria};letter-spacing:.05em}nav ul{list-style:none;display:flex;gap:2rem;font-family:'Segoe UI',sans-serif}nav a{text-decoration:none;color:${c.texto};font-size:.95rem}.hero{display:grid;grid-template-columns:1fr 1fr;min-height:85vh;align-items:center}.hero-text{padding:5rem 4rem}.eyebrow{font-family:'Segoe UI',sans-serif;font-size:.85rem;text-transform:uppercase;letter-spacing:.15em;color:${c.primaria};margin-bottom:1.5rem}.hero h1{font-size:3.5rem;line-height:1.15;margin-bottom:1.5rem;font-weight:400}.hero p{font-family:'Segoe UI',sans-serif;color:${c.primaria}99;line-height:1.8;margin-bottom:2.5rem}.btn{display:inline-block;background:${c.primaria};color:#fff;padding:.9rem 2.5rem;border-radius:2px;text-decoration:none;font-family:'Segoe UI',sans-serif;font-weight:600}.hero-img{background:${c.secundaria};height:100%;display:flex;align-items:center;justify-content:center;font-size:8rem}.menu{padding:5rem 3rem;background:${c.secundaria}}.menu h2{font-size:2.2rem;font-weight:400;text-align:center;margin-bottom:3rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.5rem}.item{background:${c.bg};padding:2rem;border-left:3px solid ${c.primaria}}.item h3{font-size:1.1rem;margin-bottom:.5rem}.item p{font-family:'Segoe UI',sans-serif;font-size:.9rem;line-height:1.6;opacity:.7}.preco{font-family:'Segoe UI',sans-serif;font-weight:700;color:${c.primaria};margin-top:1rem}footer{text-align:center;padding:2.5rem;font-family:'Segoe UI',sans-serif;opacity:.5;border-top:1px solid ${c.secundaria};font-size:.9rem}</style></head><body><nav><div class="logo">${nome}</div><ul><li><a href="#">Menu</a></li><li><a href="#">Sobre</a></li><li><a href="#">Contato</a></li></ul></nav><section class="hero"><div class="hero-text"><div class="eyebrow">Bem-vindo ao ${nome}</div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn">${cta}</a></div><div class="hero-img">☕</div></section><section class="menu"><h2>Cardápio</h2><div class="grid">${itens.map(([n,d,p])=>`<div class="item"><h3>${n}</h3><p>${d}</p><div class="preco">${p}</div></div>`).join('')}</div></section><footer>${nome} © 2025 — Feito com amor e muito café</footer></body></html>`;

  if (v === 1) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 2.5rem;background:${c.primaria};color:#fff}.logo{font-size:1.3rem;font-weight:800}nav ul{list-style:none;display:flex;gap:1.5rem}nav a{text-decoration:none;color:#fff;opacity:.85;font-size:.9rem}.hero{text-align:center;padding:7rem 2rem 5rem;background:${c.primaria};color:#fff}.tag{display:inline-block;background:#ffffff22;padding:.3rem 1rem;border-radius:999px;font-size:.8rem;margin-bottom:1.5rem;letter-spacing:.1em}.hero h1{font-size:4rem;font-weight:900;line-height:1.05;margin-bottom:1rem}.hero p{opacity:.85;font-size:1.1rem;max-width:500px;margin:0 auto 2.5rem;line-height:1.7}.btn{display:inline-block;background:#fff;color:${c.primaria};padding:.9rem 2.5rem;border-radius:8px;text-decoration:none;font-weight:800}.menu{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0;background:${c.secundaria}}.item{padding:2.5rem;border-bottom:1px solid ${c.primaria}22;border-right:1px solid ${c.primaria}22}.item h3{font-size:1.1rem;font-weight:700;margin-bottom:.4rem}.item p{font-size:.9rem;line-height:1.6;opacity:.7}.preco{font-weight:800;color:${c.primaria};margin-top:.8rem}footer{text-align:center;padding:2rem;background:${c.primaria};color:#fff;opacity:.7;font-size:.85rem}</style></head><body><nav><div class="logo">☕ ${nome}</div><ul><li><a href="#">Menu</a></li><li><a href="#">Sobre</a></li><li><a href="#">Contato</a></li></ul></nav><section class="hero"><div class="tag">✦ ${nome}</div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn">${cta}</a></section><section class="menu">${itens.map(([n,d,p])=>`<div class="item"><h3>${n}</h3><p>${d}</p><div class="preco">${p}</div></div>`).join('')}</section><footer>${nome} © 2025</footer></body></html>`;

  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 3rem;border-bottom:1px solid ${c.secundaria}}.logo{font-size:1.3rem;font-weight:800;color:${c.primaria}}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:${c.texto};font-size:.9rem;opacity:.7}.hero{padding:8rem 3rem;max-width:700px}.label{font-size:.8rem;text-transform:uppercase;letter-spacing:.15em;color:${c.primaria};margin-bottom:1.5rem}.hero h1{font-size:4.5rem;font-weight:900;line-height:1;letter-spacing:-.03em;margin-bottom:1.5rem}.hero p{font-size:1.1rem;line-height:1.8;opacity:.7;margin-bottom:2.5rem;max-width:480px}.btn{display:inline-block;background:${c.primaria};color:#fff;padding:.9rem 2.5rem;border-radius:4px;text-decoration:none;font-weight:700}.cardapio{padding:5rem 3rem;background:${c.secundaria}}.row{display:grid;grid-template-columns:1fr 1fr;gap:2px;background:${c.primaria}22}.item{background:${c.bg};padding:2rem}.item h3{font-weight:700;margin-bottom:.4rem}.item p{font-size:.9rem;opacity:.6;line-height:1.5}.preco{font-weight:800;color:${c.primaria};margin-top:.8rem;font-size:1.1rem}footer{text-align:center;padding:2rem;font-size:.85rem;opacity:.4;border-top:1px solid ${c.secundaria}}</style></head><body><nav><div class="logo">${nome}</div><ul><li><a href="#">Menu</a></li><li><a href="#">Sobre</a></li><li><a href="#">Contato</a></li></ul></nav><section class="hero"><div class="label">☕ ${nome} — Desde 2018</div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn">${cta}</a></section><section class="cardapio"><div class="row">${itens.map(([n,d,p])=>`<div class="item"><h3>${n}</h3><p>${d}</p><div class="preco">${p}</div></div>`).join('')}</div></section><footer>${nome} © 2025 — Feito com muito café</footer></body></html>`;
},

barbearia: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  const servicos = [
    ['Corte Clássico','Acabamento impecável e finalização profissional.','R$ 45,00'],
    ['Barba Completa','Modelagem, navalha quente e hidratação premium.','R$ 35,00'],
    ['Combo Completo','Corte + barba + lavagem + finalização.','R$ 70,00'],
    ['Hidratação','Tratamento profundo para cabelo e barba.','R$ 30,00'],
  ];

  if (v === 0) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 3rem;border-bottom:1px solid ${c.primaria}22}.logo{font-size:1.3rem;font-weight:800;color:${c.primaria};letter-spacing:.1em;text-transform:uppercase}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:${c.texto};opacity:.6;font-size:.85rem;text-transform:uppercase;letter-spacing:.08em}.hero{display:grid;grid-template-columns:1fr 1fr;min-height:90vh;align-items:center}.hero-text{padding:5rem 4rem}.eyebrow{font-size:.8rem;text-transform:uppercase;letter-spacing:.2em;color:${c.primaria};margin-bottom:1.5rem}.hero h1{font-size:4rem;font-weight:900;line-height:1.05;margin-bottom:1.5rem}.hero p{opacity:.6;line-height:1.8;margin-bottom:2.5rem}.btn{display:inline-block;background:${c.primaria};color:${c.bg};padding:.9rem 2.5rem;border-radius:2px;text-decoration:none;font-weight:800;letter-spacing:.05em;text-transform:uppercase;font-size:.9rem}.hero-side{background:${c.secundaria};height:100%;display:flex;align-items:center;justify-content:center;font-size:9rem}.servicos{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:${c.primaria}22}.servico{padding:2.5rem 2rem;background:${c.bg}}.num{font-size:2rem;font-weight:900;color:${c.primaria};opacity:.4;margin-bottom:1rem}.servico h3{font-weight:700;text-transform:uppercase;font-size:.95rem;margin-bottom:.5rem;letter-spacing:.05em}.servico p{opacity:.5;font-size:.85rem;line-height:1.6}.preco{margin-top:1.5rem;font-weight:700;color:${c.primaria}}.cta{padding:5rem 3rem;text-align:center;border-top:1px solid ${c.primaria}22}.cta h2{font-size:2.5rem;font-weight:900;margin-bottom:1rem;text-transform:uppercase}.cta p{opacity:.6;margin-bottom:2rem}footer{text-align:center;padding:2rem;opacity:.3;border-top:1px solid ${c.primaria}22;font-size:.8rem;text-transform:uppercase;letter-spacing:.05em}</style></head><body><nav><div class="logo">✂ ${nome}</div><ul><li><a href="#">Serviços</a></li><li><a href="#">Galeria</a></li><li><a href="#">Agendamento</a></li></ul></nav><section class="hero"><div class="hero-text"><div class="eyebrow">Desde 2015 · ${nome}</div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn">${cta}</a></div><div class="hero-side">💈</div></section><section class="servicos">${servicos.map(([n,d,p],i)=>`<div class="servico"><div class="num">0${i+1}</div><h3>${n}</h3><p>${d}</p><div class="preco">${p}</div></div>`).join('')}</section><section class="cta"><h2>Reserve seu horário</h2><p>Segunda a sábado, das 9h às 20h.</p><a href="#" class="btn">${cta}</a></section><footer>${nome} © 2025 — O melhor corte da cidade</footer></body></html>`;

  if (v === 1) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 3rem;background:${c.primaria}}.logo{font-size:1.2rem;font-weight:900;color:${c.bg};letter-spacing:.1em;text-transform:uppercase}nav ul{list-style:none;display:flex;gap:1.5rem}nav a{text-decoration:none;color:${c.bg};opacity:.7;font-size:.85rem}.hero{min-height:88vh;display:flex;align-items:center;padding:0 4rem;background:${c.secundaria}}.badge{display:inline-block;background:${c.primaria};color:${c.bg};font-size:.75rem;padding:.3rem .8rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;margin-bottom:1.5rem}.hero h1{font-size:5rem;font-weight:900;line-height:.9;letter-spacing:-.04em;margin-bottom:1.5rem;max-width:600px}.hero p{opacity:.6;line-height:1.8;max-width:460px;margin-bottom:2.5rem}.btn{display:inline-block;background:${c.primaria};color:${c.bg};padding:.9rem 2.5rem;border-radius:0;text-decoration:none;font-weight:900;text-transform:uppercase;font-size:.9rem}.lista{padding:4rem 3rem}.lista h2{font-size:1.5rem;font-weight:900;text-transform:uppercase;letter-spacing:.05em;margin-bottom:2rem;border-bottom:2px solid ${c.primaria};padding-bottom:1rem}.servico{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 0;border-bottom:1px solid ${c.primaria}22}.servico h3{font-weight:700}.servico p{font-size:.85rem;opacity:.5;margin-top:.2rem}.preco{font-weight:900;color:${c.primaria};font-size:1.1rem;flex-shrink:0;margin-left:2rem}footer{text-align:center;padding:2rem;font-size:.8rem;opacity:.3;border-top:2px solid ${c.primaria}}</style></head><body><nav><div class="logo">✂ ${nome}</div><ul><li><a href="#">Serviços</a></li><li><a href="#">Agendar</a></li></ul></nav><section class="hero"><div><div class="badge">✦ Barbearia Premium</div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn">${cta}</a></div></section><section class="lista"><h2>Serviços & Preços</h2>${servicos.map(([n,d,p])=>`<div class="servico"><div><h3>${n}</h3><p>${d}</p></div><div class="preco">${p}</div></div>`).join('')}</section><footer>${nome} © 2025</footer></body></html>`;

  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 3rem;border-bottom:1px solid ${c.primaria}33}.logo{font-size:1.2rem;font-weight:900;color:${c.primaria};text-transform:uppercase;letter-spacing:.15em}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:${c.texto};opacity:.5;font-size:.85rem}.hero{text-align:center;padding:8rem 2rem 5rem}.hero h1{font-size:5rem;font-weight:900;letter-spacing:-.04em;line-height:.9;margin-bottom:1.5rem}.destaque{color:${c.primaria}}.hero p{opacity:.55;max-width:480px;margin:0 auto 2.5rem;line-height:1.8}.btn{display:inline-block;border:2px solid ${c.primaria};color:${c.primaria};padding:.9rem 2.5rem;text-decoration:none;font-weight:800;text-transform:uppercase;letter-spacing:.05em;font-size:.9rem;transition:all .2s}.btn:hover{background:${c.primaria};color:${c.bg}}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;padding:5rem 3rem;background:${c.secundaria}}.card{background:${c.bg};padding:2rem;border-top:3px solid ${c.primaria}}.card h3{font-weight:700;text-transform:uppercase;font-size:.95rem;letter-spacing:.05em;margin-bottom:.5rem}.card p{opacity:.5;font-size:.85rem;line-height:1.6}.preco{font-weight:900;color:${c.primaria};margin-top:1.5rem}footer{text-align:center;padding:2rem;opacity:.3;font-size:.8rem;border-top:1px solid ${c.primaria}22;text-transform:uppercase;letter-spacing:.1em}</style></head><body><nav><div class="logo">✂ ${nome}</div><ul><li><a href="#">Serviços</a></li><li><a href="#">Agendar</a></li><li><a href="#">Contato</a></li></ul></nav><section class="hero"><h1>${tagline.split(' ').slice(0,2).join(' ')}<br><span class="destaque">${tagline.split(' ').slice(2).join(' ')}</span></h1><p>${sub}</p><a href="#" class="btn">${cta}</a></section><section class="cards">${servicos.map(([n,d,p])=>`<div class="card"><h3>${n}</h3><p>${d}</p><div class="preco">${p}</div></div>`).join('')}</section><footer>${nome} © 2025</footer></body></html>`;
},

academia: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  const planos = [
    ['Mensal','R$ 89','/mês',['Acesso ilimitado','Vestiário completo','Avaliação física']],
    ['Trimestral','R$ 69','/mês',['Tudo do Mensal','Aula experimental grátis','Personal 1x/semana']],
    ['Anual','R$ 49','/mês',['Tudo do Trimestral','Personal ilimitado','Suplemento incluso']],
  ];

  if (v === 0) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 3rem;background:#111}.logo{font-size:1.3rem;font-weight:900;color:${c.primaria};text-transform:uppercase;letter-spacing:.05em}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:#aaa;font-size:.85rem;text-transform:uppercase;letter-spacing:.05em}.btn-nav{background:${c.primaria};color:#fff;padding:.6rem 1.5rem;border-radius:4px;text-decoration:none;font-weight:700;font-size:.85rem}.hero{min-height:90vh;display:flex;align-items:center;padding:0 4rem}.tag{display:inline-block;background:${c.primaria};color:#fff;font-size:.75rem;padding:.3rem .8rem;border-radius:2px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;margin-bottom:1.5rem}.hero h1{font-size:5.5rem;font-weight:900;line-height:.9;letter-spacing:-.04em;margin-bottom:1.5rem;text-transform:uppercase;max-width:700px}.destaque{color:${c.primaria}}.hero p{color:#888;line-height:1.8;margin-bottom:2.5rem;font-size:1.05rem;max-width:480px}.btns{display:flex;gap:1rem}.btn-p{background:${c.primaria};color:#fff;padding:.9rem 2.2rem;border-radius:4px;text-decoration:none;font-weight:800;text-transform:uppercase;font-size:.9rem}.btn-s{background:transparent;color:#fff;padding:.9rem 2.2rem;border-radius:4px;text-decoration:none;font-weight:600;border:1px solid #333}.planos{padding:5rem 3rem;background:${c.secundaria}}.planos h2{font-size:2rem;font-weight:900;text-align:center;text-transform:uppercase;margin-bottom:3rem}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem}.plano{background:${c.bg};border-radius:8px;padding:2.5rem;border:1px solid #2a2a2a}.plano.hot{border-color:${c.primaria}}.plano h3{font-size:.9rem;text-transform:uppercase;letter-spacing:.1em;color:#888;margin-bottom:1rem}.valor{font-size:3rem;font-weight:900;line-height:1}.periodo{color:#666;font-size:.85rem;margin-bottom:1.5rem}.plano ul{list-style:none;display:flex;flex-direction:column;gap:.5rem}.plano li{color:#aaa;font-size:.85rem;padding-left:1rem;position:relative}.plano li::before{content:'✓';position:absolute;left:0;color:${c.primaria};font-weight:700}.btn-plano{display:block;text-align:center;margin-top:2rem;background:${c.primaria};color:#fff;padding:.8rem;border-radius:4px;text-decoration:none;font-weight:700;text-transform:uppercase;font-size:.85rem}footer{text-align:center;padding:2rem;color:#444;font-size:.8rem;border-top:1px solid #1a1a1a;text-transform:uppercase;letter-spacing:.05em}</style></head><body><nav><div class="logo">⚡ ${nome}</div><ul><li><a href="#">Planos</a></li><li><a href="#">Modalidades</a></li><li><a href="#">Estrutura</a></li></ul><a href="#" class="btn-nav">Começar</a></nav><section class="hero"><div><div class="tag">💪 Transformação real</div><h1>${tagline.split('.')[0]}.<br><span class="destaque">${tagline.split('.')[1]||''}</span></h1><p>${sub}</p><div class="btns"><a href="#" class="btn-p">${cta}</a><a href="#" class="btn-s">Conhecer estrutura</a></div></div></section><section class="planos"><h2>Planos</h2><div class="grid">${planos.map(([n,v,p,its],i)=>`<div class="plano${i===1?' hot':''}"><h3>${n}</h3><div class="valor">${v}</div><div class="periodo">${p}</div><ul>${its.map(it=>`<li>${it}</li>`).join('')}</ul><a href="#" class="btn-plano">Assinar</a></div>`).join('')}</div></section><footer>${nome} © 2025 — Sem desculpas, só resultados</footer></body></html>`;

  if (v === 1) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 2.5rem;background:${c.primaria}}.logo{font-size:1.2rem;font-weight:900;color:#fff;text-transform:uppercase;letter-spacing:.05em}nav ul{list-style:none;display:flex;gap:1.5rem}nav a{text-decoration:none;color:#fff;opacity:.8;font-size:.85rem}.hero{text-align:center;padding:8rem 2rem 5rem;background:${c.bg}}.hero h1{font-size:4.5rem;font-weight:900;line-height:.95;letter-spacing:-.04em;margin-bottom:1.5rem;text-transform:uppercase}.num{color:${c.primaria}}.hero p{color:#888;max-width:500px;margin:0 auto 2.5rem;line-height:1.8}.btn-p{display:inline-block;background:${c.primaria};color:#fff;padding:1rem 3rem;border-radius:4px;text-decoration:none;font-weight:900;text-transform:uppercase;font-size:1rem;letter-spacing:.05em}.planos{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:${c.primaria}22;margin-top:4rem}.plano{background:${c.bg};padding:3rem 2rem;text-align:center}.plano h3{font-size:.85rem;text-transform:uppercase;letter-spacing:.15em;color:#888;margin-bottom:1.5rem}.valor{font-size:3.5rem;font-weight:900;color:${c.primaria}}.periodo{color:#888;font-size:.85rem;margin-bottom:2rem}.plano ul{list-style:none;display:flex;flex-direction:column;gap:.5rem;text-align:left}.plano li{font-size:.85rem;color:#aaa;padding-left:1.2rem;position:relative}.plano li::before{content:'→';position:absolute;left:0;color:${c.primaria}}.btn-plano{display:block;margin-top:2rem;background:${c.primaria};color:#fff;padding:.8rem;border-radius:4px;text-decoration:none;font-weight:700;text-transform:uppercase;font-size:.85rem}footer{text-align:center;padding:2rem;color:#444;font-size:.8rem;border-top:1px solid ${c.primaria}22}</style></head><body><nav><div class="logo">⚡ ${nome}</div><ul><li><a href="#">Planos</a></li><li><a href="#">Aulas</a></li><li><a href="#">Contato</a></li></ul></nav><section class="hero"><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn-p">${cta}</a><div class="planos">${planos.map(([n,v,p,its])=>`<div class="plano"><h3>${n}</h3><div class="valor">${v}</div><div class="periodo">${p}</div><ul>${its.map(it=>`<li>${it}</li>`).join('')}</ul><a href="#" class="btn-plano">Assinar</a></div>`).join('')}</div></section><footer>${nome} © 2025</footer></body></html>`;

  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 3rem;border-bottom:1px solid ${c.primaria}33}.logo{font-size:1.2rem;font-weight:900;color:${c.primaria};text-transform:uppercase}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:${c.texto};opacity:.6;font-size:.85rem}.hero{display:grid;grid-template-columns:1fr 1fr;min-height:88vh;align-items:center}.hero-text{padding:5rem 4rem}.tag{display:inline-block;background:${c.primaria}22;color:${c.primaria};font-size:.8rem;padding:.3rem .8rem;border-radius:4px;font-weight:700;text-transform:uppercase;margin-bottom:1.5rem}.hero h1{font-size:4rem;font-weight:900;line-height:1;text-transform:uppercase;margin-bottom:1.5rem}.hero p{opacity:.65;line-height:1.8;margin-bottom:2.5rem;max-width:440px}.btn-p{display:inline-block;background:${c.primaria};color:#fff;padding:.9rem 2.5rem;border-radius:4px;text-decoration:none;font-weight:800;text-transform:uppercase}.hero-lado{background:${c.primaria};height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:2rem;padding:4rem}.stat{text-align:center;color:#fff}.stat .n{font-size:3.5rem;font-weight:900;line-height:1}.stat p{opacity:.7;font-size:.85rem;text-transform:uppercase;letter-spacing:.1em;margin-top:.3rem}.planos{padding:5rem 3rem;background:${c.secundaria}}.planos h2{font-size:2rem;font-weight:900;text-transform:uppercase;margin-bottom:3rem;text-align:center}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem}.plano{background:${c.bg};padding:2.5rem;border-radius:8px;border:1px solid ${c.primaria}22}.plano h3{font-size:.85rem;text-transform:uppercase;letter-spacing:.1em;opacity:.5;margin-bottom:1rem}.valor{font-size:2.8rem;font-weight:900;color:${c.primaria}}.periodo{opacity:.5;font-size:.8rem;margin-bottom:1.5rem}.plano ul{list-style:none;display:flex;flex-direction:column;gap:.5rem}.plano li{font-size:.85rem;opacity:.7;padding-left:1rem;position:relative}.plano li::before{content:'✓';position:absolute;left:0;color:${c.primaria};font-weight:700}.btn-plano{display:block;text-align:center;margin-top:2rem;background:${c.primaria};color:#fff;padding:.8rem;border-radius:4px;text-decoration:none;font-weight:700;text-transform:uppercase;font-size:.85rem}footer{text-align:center;padding:2rem;opacity:.4;font-size:.8rem;border-top:1px solid ${c.primaria}22}</style></head><body><nav><div class="logo">⚡ ${nome}</div><ul><li><a href="#">Planos</a></li><li><a href="#">Modalidades</a></li><li><a href="#">Estrutura</a></li></ul></nav><section class="hero"><div class="hero-text"><div class="tag">💪 Transformação real</div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn-p">${cta}</a></div><div class="hero-lado"><div class="stat"><div class="n">500+</div><p>Alunos ativos</p></div><div class="stat"><div class="n">8</div><p>Anos de história</p></div><div class="stat"><div class="n">24h</div><p>Funcionamento</p></div></div></section><section class="planos"><h2>Planos</h2><div class="grid">${planos.map(([n,v,p,its])=>`<div class="plano"><h3>${n}</h3><div class="valor">${v}</div><div class="periodo">${p}</div><ul>${its.map(it=>`<li>${it}</li>`).join('')}</ul><a href="#" class="btn-plano">Assinar</a></div>`).join('')}</div></section><footer>${nome} © 2025</footer></body></html>`;
},

portfolio: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const ctas = copy.ctas;
  const skills = shuffle(['JavaScript','Node.js','React','PostgreSQL','HTML & CSS','Git','Express','REST APIs','TypeScript','Docker','AWS','MongoDB']);
  const projetos = [
    ['Plataforma SaaS','Dashboard com autenticação, pagamentos e relatórios em tempo real.','🚀',['React','Node.js','PostgreSQL']],
    ['App Mobile','Gestão financeira pessoal com gráficos e metas automáticas.','📱',['React Native','Firebase']],
    ['E-commerce','Loja completa com carrinho, pagamento e painel admin.','🛍️',['Next.js','Stripe']],
  ];

  if (v === 0) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 4rem;border-bottom:1px solid #e5e7eb}.logo{font-weight:800;color:${c.primaria};font-size:1.1rem}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:${c.texto};font-size:.9rem;opacity:.7}.hero{padding:8rem 4rem 5rem;max-width:750px}.eyebrow{font-size:.85rem;color:${c.primaria};font-weight:600;text-transform:uppercase;letter-spacing:.1em;margin-bottom:1rem}.hero h1{font-size:3.8rem;font-weight:800;line-height:1.08;letter-spacing:-.03em;margin-bottom:1.5rem}.hero p{font-size:1.1rem;opacity:.6;line-height:1.8;margin-bottom:2.5rem;max-width:540px}.btns{display:flex;gap:1rem}.btn-p{background:${c.primaria};color:#fff;padding:.85rem 2rem;border-radius:8px;text-decoration:none;font-weight:700}.btn-s{background:transparent;color:${c.texto};padding:.85rem 2rem;border-radius:8px;text-decoration:none;font-weight:600;border:1.5px solid #d1d5db}.skills{padding:4rem;background:${c.secundaria}}.skills h2{font-size:1.2rem;font-weight:700;margin-bottom:1.5rem;opacity:.5;text-transform:uppercase;letter-spacing:.1em}.tags{display:flex;flex-wrap:wrap;gap:.6rem}.tag{background:${c.bg};border:1px solid #d1d5db;border-radius:999px;padding:.4rem 1.1rem;font-size:.85rem;font-weight:500}.projetos{padding:4rem}.projetos h2{font-size:1.6rem;font-weight:800;margin-bottom:2rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem}.proj{background:${c.secundaria};border-radius:12px;overflow:hidden}.proj-img{height:140px;display:flex;align-items:center;justify-content:center;font-size:3rem;background:${c.primaria}22}.proj-body{padding:1.5rem}.proj-body h3{font-weight:700;margin-bottom:.4rem}.proj-body p{opacity:.6;font-size:.9rem;line-height:1.6}.proj-tags{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:1rem}.proj-tag{background:${c.bg};color:${c.primaria};font-size:.75rem;padding:.2rem .6rem;border-radius:4px;font-weight:600}.cta{padding:5rem 4rem;text-align:center;background:${c.primaria};color:#fff}.cta h2{font-size:2.5rem;font-weight:800;margin-bottom:1rem}.cta p{opacity:.85;margin-bottom:2rem}.btn-w{background:#fff;color:${c.primaria};padding:.9rem 2.5rem;border-radius:8px;text-decoration:none;font-weight:800}footer{text-align:center;padding:2rem;opacity:.4;font-size:.85rem}</style></head><body><nav><div class="logo">${nome.split(' ')[0].toLowerCase()}.dev</div><ul><li><a href="#">Sobre</a></li><li><a href="#">Projetos</a></li><li><a href="#">Contato</a></li></ul></nav><section class="hero"><div class="eyebrow">👋 Disponível para projetos</div><h1>${tagline}</h1><p>${sub}</p><div class="btns"><a href="#" class="btn-p">${ctas[0]}</a><a href="#" class="btn-s">${ctas[1]}</a></div></section><section class="skills"><h2>Tecnologias</h2><div class="tags">${skills.slice(0,9).map(s=>`<span class="tag">${s}</span>`).join('')}</div></section><section class="projetos"><h2>Projetos recentes</h2><div class="grid">${projetos.map(([n,d,em,ts])=>`<div class="proj"><div class="proj-img">${em}</div><div class="proj-body"><h3>${n}</h3><p>${d}</p><div class="proj-tags">${ts.map(t=>`<span class="proj-tag">${t}</span>`).join('')}</div></div></div>`).join('')}</div></section><section class="cta"><h2>Vamos trabalhar juntos?</h2><p>Sempre aberto a novos projetos e oportunidades.</p><a href="#" class="btn-w">Entrar em contato</a></section><footer>${nome} © 2025</footer></body></html>`;

  if (v === 1) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 3rem;border-bottom:1px solid ${c.primaria}22}.logo{font-weight:900;color:${c.primaria}}nav ul{list-style:none;display:flex;gap:1.5rem}nav a{text-decoration:none;color:${c.texto};font-size:.85rem;opacity:.6}.hero{display:grid;grid-template-columns:1fr 1fr;min-height:88vh;align-items:center}.hero-text{padding:5rem 4rem}.tag{display:inline-block;background:${c.primaria};color:#fff;font-size:.75rem;padding:.3rem .8rem;border-radius:4px;font-weight:700;text-transform:uppercase;margin-bottom:1.5rem}.hero h1{font-size:3.5rem;font-weight:900;line-height:1.05;letter-spacing:-.03em;margin-bottom:1.5rem}.hero p{opacity:.6;line-height:1.8;margin-bottom:2.5rem}.btn-p{display:inline-block;background:${c.primaria};color:#fff;padding:.9rem 2.2rem;border-radius:8px;text-decoration:none;font-weight:700}.hero-lado{background:${c.secundaria};height:100%;padding:4rem;display:flex;flex-direction:column;justify-content:center;gap:1.5rem}.skill-item{display:flex;align-items:center;gap:1rem}.skill-bar-bg{flex:1;height:6px;background:${c.bg};border-radius:999px;overflow:hidden}.skill-bar{height:100%;background:${c.primaria};border-radius:999px}.skill-nome{font-size:.85rem;font-weight:600;min-width:100px}.skill-pct{font-size:.8rem;opacity:.5;min-width:35px;text-align:right}.projetos{padding:4rem}.projetos h2{font-size:1.6rem;font-weight:800;margin-bottom:2rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem}.proj{border:1px solid ${c.primaria}22;border-radius:12px;padding:1.5rem}.proj h3{font-weight:700;margin-bottom:.4rem}.proj p{opacity:.6;font-size:.9rem;line-height:1.6}.proj-tags{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:1rem}.proj-tag{background:${c.secundaria};color:${c.primaria};font-size:.75rem;padding:.2rem .6rem;border-radius:4px;font-weight:600}footer{text-align:center;padding:2rem;opacity:.4;font-size:.85rem;border-top:1px solid ${c.primaria}22}</style></head><body><nav><div class="logo">&lt;${nome.split(' ')[0]} /&gt;</div><ul><li><a href="#">Skills</a></li><li><a href="#">Projetos</a></li><li><a href="#">Contato</a></li></ul></nav><section class="hero"><div class="hero-text"><div class="tag">💻 Dev disponível</div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn-p">${ctas[0]}</a></div><div class="hero-lado">${[['JavaScript',92],['React',88],['Node.js',85],['PostgreSQL',78],['TypeScript',75]].map(([n,p])=>`<div class="skill-item"><span class="skill-nome">${n}</span><div class="skill-bar-bg"><div class="skill-bar" style="width:${p}%"></div></div><span class="skill-pct">${p}%</span></div>`).join('')}</div></section><section class="projetos"><h2>Projetos</h2><div class="grid">${projetos.map(([n,d,em,ts])=>`<div class="proj"><h3>${em} ${n}</h3><p>${d}</p><div class="proj-tags">${ts.map(t=>`<span class="proj-tag">${t}</span>`).join('')}</div></div>`).join('')}</div></section><footer>${nome} © 2025 — Feito com ☕ e código</footer></body></html>`;

  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}.topo{padding:8rem 4rem 5rem;border-bottom:1px solid ${c.primaria}22;display:grid;grid-template-columns:1fr auto;align-items:end;gap:4rem}.topo h1{font-size:4.5rem;font-weight:900;line-height:.95;letter-spacing:-.04em}.destaque{color:${c.primaria}}.topo-direita{text-align:right}.topo p{opacity:.6;line-height:1.8;max-width:300px;margin-bottom:1.5rem;text-align:left}.btn-p{display:inline-block;background:${c.primaria};color:#fff;padding:.9rem 2rem;border-radius:8px;text-decoration:none;font-weight:700}.sobre{display:grid;grid-template-columns:1fr 2fr;gap:4rem;padding:5rem 4rem;border-bottom:1px solid ${c.primaria}22}.sobre h2{font-size:1rem;text-transform:uppercase;letter-spacing:.1em;opacity:.4}.sobre p{opacity:.65;line-height:1.9;font-size:1.05rem}.projetos{padding:5rem 4rem}.projetos h2{font-size:1rem;text-transform:uppercase;letter-spacing:.1em;opacity:.4;margin-bottom:3rem}.proj{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:2rem;padding:2rem 0;border-bottom:1px solid ${c.primaria}22}.proj-num{font-size:3rem;font-weight:900;opacity:.15;line-height:1}.proj h3{font-weight:700;font-size:1.2rem;margin-bottom:.3rem}.proj p{opacity:.55;font-size:.9rem}.proj-tags{display:flex;gap:.4rem;flex-wrap:wrap}.proj-tag{background:${c.secundaria};color:${c.primaria};font-size:.75rem;padding:.2rem .6rem;border-radius:4px;font-weight:600}footer{text-align:center;padding:2rem;opacity:.3;font-size:.85rem;border-top:1px solid ${c.primaria}22}</style></head><body><div class="topo"><h1>${tagline.split(' ').slice(0,3).join('<br>')}<br><span class="destaque">${tagline.split(' ').slice(3).join(' ')}</span></h1><div class="topo-direita"><p>${sub}</p><a href="#" class="btn-p">${ctas[0]}</a></div></div><div class="sobre"><h2>Sobre</h2><p>${sub} Trabalho com ${skills.slice(0,5).join(', ')} e sempre buscando entregar o melhor resultado possível.</p></div><div class="projetos"><h2>Projetos selecionados</h2>${projetos.map(([n,d,em,ts],i)=>`<div class="proj"><div class="proj-num">0${i+1}</div><div><h3>${n}</h3><p>${d}</p><div class="proj-tags" style="margin-top:.8rem">${ts.map(t=>`<span class="proj-tag">${t}</span>`).join('')}</div></div></div>`).join('')}</div><footer>${nome} © 2025</footer></body></html>`;
},

loja: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  const produtos = [
    ['Produto Premium','Alta qualidade, design moderno e durabilidade garantida.','⌚','R$ 189,90','NOVO'],
    ['Edição Especial','Peça exclusiva em quantidade limitada. Não perca.','👜','R$ 249,90',''],
    ['Kit Completo','Tudo que você precisa em um único pacote especial.','🎒','R$ 129,90','-20%'],
    ['Lançamento','O mais novo da nossa coleção. Chegou pra ficar.','✨','R$ 219,90','HOT'],
  ];

  if (v === 0) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1rem 3rem;background:#fff;border-bottom:1px solid #e5e7eb}.logo{font-weight:800;font-size:1.2rem;color:${c.primaria}}.nav-r{display:flex;gap:1.5rem;align-items:center}.nav-r a{text-decoration:none;color:#374151;font-size:.9rem}.carrinho{background:${c.primaria};color:#fff;padding:.5rem 1rem;border-radius:8px;font-weight:600;text-decoration:none;font-size:.85rem}.hero{display:grid;grid-template-columns:1fr 1fr;min-height:70vh;align-items:center}.hero-text{padding:5rem 4rem}.label{font-size:.85rem;color:${c.primaria};font-weight:600;text-transform:uppercase;letter-spacing:.1em;margin-bottom:1rem}.hero h1{font-size:3.5rem;font-weight:800;line-height:1.1;margin:1rem 0 1.5rem;letter-spacing:-.02em}.hero p{opacity:.6;line-height:1.8;margin-bottom:2.5rem}.btns{display:flex;gap:1rem}.btn-p{background:${c.primaria};color:#fff;padding:.9rem 2rem;border-radius:8px;text-decoration:none;font-weight:700}.btn-s{background:transparent;color:${c.texto};padding:.9rem 2rem;border-radius:8px;border:1.5px solid #d1d5db;text-decoration:none;font-weight:600}.hero-img{background:${c.secundaria};height:100%;display:flex;align-items:center;justify-content:center;font-size:9rem}.produtos{padding:4rem 3rem}.produtos h2{font-size:1.8rem;font-weight:800;margin-bottom:.4rem}.produtos p{opacity:.5;margin-bottom:2.5rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem}.produto{background:#fff;border-radius:12px;overflow:hidden;border:1px solid #f3f4f6}.prod-img{height:200px;background:${c.secundaria};display:flex;align-items:center;justify-content:center;font-size:4rem;position:relative}.badge{position:absolute;top:12px;left:12px;background:${c.primaria};color:#fff;font-size:.7rem;padding:.2rem .6rem;border-radius:4px;font-weight:700}.prod-body{padding:1.25rem}.prod-body h3{font-weight:700;margin-bottom:.3rem}.prod-body p{opacity:.5;font-size:.85rem;margin-bottom:1rem}.prod-footer{display:flex;justify-content:space-between;align-items:center}.preco{font-weight:800;font-size:1.2rem;color:${c.primaria}}.add{background:${c.primaria};color:#fff;border:none;padding:.5rem 1rem;border-radius:6px;cursor:pointer;font-weight:700;font-size:.85rem}footer{text-align:center;padding:2rem;opacity:.4;font-size:.85rem;border-top:1px solid #e5e7eb}</style></head><body><nav><div class="logo">${nome}</div><div class="nav-r"><a href="#">Produtos</a><a href="#">Sobre</a><a href="#" class="carrinho">🛒 Carrinho</a></div></nav><section class="hero"><div class="hero-text"><div class="label">Nova coleção</div><h1>${tagline}</h1><p>${sub}</p><div class="btns"><a href="#" class="btn-p">${cta}</a><a href="#" class="btn-s">Ver coleção</a></div></div><div class="hero-img">🛍️</div></section><section class="produtos"><h2>Destaques</h2><p>Os mais vendidos da semana</p><div class="grid">${produtos.map(([n,d,em,p,b])=>`<div class="produto"><div class="prod-img">${em}${b?`<div class="badge">${b}</div>`:''}</div><div class="prod-body"><h3>${n}</h3><p>${d}</p><div class="prod-footer"><span class="preco">${p}</span><button class="add">+ Carrinho</button></div></div></div>`).join('')}</div></section><footer>${nome} © 2025 — Qualidade garantida</footer></body></html>`;

  if (v === 1) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 2.5rem;background:${c.primaria}}.logo{font-size:1.2rem;font-weight:900;color:#fff}nav ul{list-style:none;display:flex;gap:1.5rem}nav a{text-decoration:none;color:#fff;opacity:.8;font-size:.9rem}.hero{text-align:center;padding:7rem 2rem 4rem;background:${c.primaria};color:#fff}.hero h1{font-size:4.5rem;font-weight:900;line-height:1;letter-spacing:-.03em;margin-bottom:1rem}.hero p{opacity:.85;font-size:1.1rem;max-width:480px;margin:0 auto 2.5rem;line-height:1.7}.btn{display:inline-block;background:#fff;color:${c.primaria};padding:1rem 2.5rem;border-radius:8px;text-decoration:none;font-weight:900;font-size:1rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.5rem;padding:3rem}.produto{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 2px 20px rgba(0,0,0,.06)}.prod-img{height:200px;background:${c.secundaria};display:flex;align-items:center;justify-content:center;font-size:4rem;position:relative}.badge{position:absolute;top:12px;right:12px;background:${c.primaria};color:#fff;font-size:.7rem;padding:.2rem .6rem;border-radius:4px;font-weight:700}.prod-body{padding:1.5rem}.prod-body h3{font-weight:700;margin-bottom:.3rem}.prod-body p{opacity:.5;font-size:.85rem;margin-bottom:1rem}.prod-footer{display:flex;justify-content:space-between;align-items:center}.preco{font-weight:800;font-size:1.2rem;color:${c.primaria}}.add{background:${c.primaria};color:#fff;border:none;padding:.5rem 1.2rem;border-radius:8px;cursor:pointer;font-weight:700}footer{text-align:center;padding:2rem;opacity:.4;font-size:.85rem;border-top:1px solid #eee}</style></head><body><nav><div class="logo">${nome}</div><ul><li><a href="#">Produtos</a></li><li><a href="#">Sobre</a></li><li><a href="#">🛒</a></li></ul></nav><section class="hero"><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn">${cta}</a></section><div class="grid">${produtos.map(([n,d,em,p,b])=>`<div class="produto"><div class="prod-img">${em}${b?`<div class="badge">${b}</div>`:''}</div><div class="prod-body"><h3>${n}</h3><p>${d}</p><div class="prod-footer"><span class="preco">${p}</span><button class="add">Comprar</button></div></div></div>`).join('')}</div><footer>${nome} © 2025</footer></body></html>`;

  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 3rem;border-bottom:1px solid ${c.primaria}22}.logo{font-weight:900;font-size:1.2rem;color:${c.primaria}}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:${c.texto};font-size:.9rem;opacity:.6}.hero{padding:7rem 3rem;display:grid;grid-template-columns:3fr 2fr;align-items:center;gap:4rem;border-bottom:1px solid ${c.primaria}22}.hero h1{font-size:4rem;font-weight:900;line-height:1;letter-spacing:-.03em;margin-bottom:1.5rem}.hero p{opacity:.6;line-height:1.8;margin-bottom:2.5rem}.btn-p{display:inline-block;background:${c.primaria};color:#fff;padding:.9rem 2.2rem;border-radius:8px;text-decoration:none;font-weight:700}.hero-emoji{font-size:10rem;text-align:center}.lista{padding:3rem}.lista h2{font-size:1rem;text-transform:uppercase;letter-spacing:.1em;opacity:.4;margin-bottom:2rem}.item{display:grid;grid-template-columns:auto 1fr auto auto;align-items:center;gap:1.5rem;padding:1.2rem 0;border-bottom:1px solid ${c.primaria}11}.item-em{font-size:2rem;width:50px;text-align:center}.item h3{font-weight:700}.item p{font-size:.85rem;opacity:.5}.preco{font-weight:800;color:${c.primaria};white-space:nowrap}.add{background:${c.primaria};color:#fff;border:none;padding:.5rem 1rem;border-radius:6px;cursor:pointer;font-weight:700;font-size:.85rem}footer{text-align:center;padding:2rem;opacity:.3;font-size:.85rem;border-top:1px solid ${c.primaria}22}</style></head><body><nav><div class="logo">${nome}</div><ul><li><a href="#">Produtos</a></li><li><a href="#">Novidades</a></li><li><a href="#">🛒 Carrinho</a></li></ul></nav><section class="hero"><div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn-p">${cta}</a></div><div class="hero-emoji">🛍️</div></section><div class="lista"><h2>Produtos em destaque</h2>${produtos.map(([n,d,em,p,b])=>`<div class="item"><div class="item-em">${em}</div><div><h3>${n}${b?` <span style="background:${c.primaria};color:#fff;font-size:.7rem;padding:.1rem .4rem;border-radius:4px;font-weight:700;margin-left:.4rem">${b}</span>`:''}</h3><p>${d}</p></div><span class="preco">${p}</span><button class="add">+ Carrinho</button></div>`).join('')}</div><footer>${nome} © 2025</footer></body></html>`;
},

landing: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  const features = shuffle([
    ['⚡','Rápido e eficiente','Performance otimizada para que você foque no que realmente importa.'],
    ['🔒','Seguro e confiável','Seus dados protegidos com a mais alta tecnologia disponível.'],
    ['🎯','Fácil de usar','Interface pensada para qualquer pessoa, sem complicação nenhuma.'],
    ['📊','Relatórios em tempo real','Acompanhe tudo que acontece no seu negócio ao vivo.'],
    ['🤝','Suporte dedicado','Time disponível 24h pra te ajudar quando precisar.'],
    ['🚀','Escale sem limites','Cresça sem se preocupar com infraestrutura.'],
  ]).slice(0,3);

  if (v === 0) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 4rem;background:#fff;border-bottom:1px solid #e5e7eb}.logo{font-weight:800;color:${c.primaria}}.btn-nav{background:${c.primaria};color:#fff;padding:.6rem 1.5rem;border-radius:8px;text-decoration:none;font-weight:600;font-size:.9rem}.hero{text-align:center;padding:8rem 2rem 5rem;max-width:800px;margin:0 auto}.badge{display:inline-block;background:${c.secundaria};color:${c.primaria};padding:.4rem 1rem;border-radius:999px;font-size:.85rem;font-weight:600;margin-bottom:1.5rem}.hero h1{font-size:4rem;font-weight:800;line-height:1.1;letter-spacing:-.03em;margin-bottom:1.5rem}.hero p{opacity:.65;font-size:1.15rem;line-height:1.7;max-width:550px;margin:0 auto 2.5rem}.btns{display:flex;gap:1rem;justify-content:center}.btn-p{background:${c.primaria};color:#fff;padding:.9rem 2.2rem;border-radius:8px;text-decoration:none;font-weight:700}.btn-s{background:transparent;color:${c.texto};padding:.9rem 2.2rem;border-radius:8px;border:1.5px solid #d1d5db;text-decoration:none;font-weight:600}.features{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;padding:5rem 4rem;background:${c.secundaria}}.feature{background:${c.bg};border-radius:12px;padding:2rem;border:1px solid #e5e7eb}.icon{font-size:2.2rem;margin-bottom:1rem}.feature h3{font-weight:700;margin-bottom:.5rem}.feature p{opacity:.6;font-size:.95rem;line-height:1.6}.cta{text-align:center;padding:6rem 2rem;background:${c.primaria};color:#fff}.cta h2{font-size:2.5rem;font-weight:800;margin-bottom:1rem}.cta p{opacity:.85;margin-bottom:2rem}.btn-w{background:#fff;color:${c.primaria};padding:.9rem 2.5rem;border-radius:8px;text-decoration:none;font-weight:800}footer{text-align:center;padding:2rem;opacity:.4;font-size:.85rem;border-top:1px solid #e5e7eb}</style></head><body><nav><div class="logo">${nome}</div><a href="#" class="btn-nav">${cta}</a></nav><section class="hero"><div class="badge">✨ Novidade</div><h1>${tagline}</h1><p>${sub}</p><div class="btns"><a href="#" class="btn-p">${cta}</a><a href="#" class="btn-s">Saiba mais</a></div></section><section class="features">${features.map(([ic,n,d])=>`<div class="feature"><div class="icon">${ic}</div><h3>${n}</h3><p>${d}</p></div>`).join('')}</section><section class="cta"><h2>Pronto para começar?</h2><p>Junte-se a quem já está crescendo com ${nome}.</p><a href="#" class="btn-w">${cta}</a></section><footer>${nome} © 2025</footer></body></html>`;

  if (v === 1) return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 3rem;background:${c.primaria}}.logo{font-weight:900;color:#fff;font-size:1.1rem}nav ul{list-style:none;display:flex;gap:1.5rem}nav a{text-decoration:none;color:#fff;opacity:.8;font-size:.9rem}.btn-nav{background:#fff;color:${c.primaria};padding:.6rem 1.5rem;border-radius:8px;text-decoration:none;font-weight:700;font-size:.9rem}.hero{display:grid;grid-template-columns:1fr 1fr;min-height:88vh;align-items:center}.hero-text{padding:5rem 4rem}.tag{display:inline-block;background:${c.primaria}22;color:${c.primaria};font-size:.8rem;padding:.3rem .8rem;border-radius:4px;font-weight:700;text-transform:uppercase;margin-bottom:1.5rem}.hero h1{font-size:3.8rem;font-weight:800;line-height:1.1;letter-spacing:-.03em;margin-bottom:1.5rem}.hero p{opacity:.6;line-height:1.8;margin-bottom:2.5rem}.btn-p{display:inline-block;background:${c.primaria};color:#fff;padding:.9rem 2.2rem;border-radius:8px;text-decoration:none;font-weight:700}.hero-lado{background:${c.primaria};height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1.5rem;padding:4rem}.stat{text-align:center;color:#fff}.stat .n{font-size:3rem;font-weight:900;line-height:1}.stat p{opacity:.75;font-size:.85rem;margin-top:.3rem}.features{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:${c.primaria}22;border-top:1px solid ${c.primaria}22}.feature{padding:3rem 2rem;background:${c.bg}}.icon{font-size:2rem;margin-bottom:1rem}.feature h3{font-weight:700;margin-bottom:.5rem}.feature p{opacity:.6;font-size:.9rem;line-height:1.6}footer{text-align:center;padding:2rem;opacity:.4;font-size:.85rem;border-top:1px solid ${c.primaria}22}</style></head><body><nav><div class="logo">${nome}</div><ul><li><a href="#">Features</a></li><li><a href="#">Preços</a></li></ul><a href="#" class="btn-nav">${cta}</a></nav><section class="hero"><div class="hero-text"><div class="tag">✨ Novidade 2025</div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn-p">${cta}</a></div><div class="hero-lado"><div class="stat"><div class="n">10K+</div><p>Clientes ativos</p></div><div class="stat"><div class="n">99%</div><p>Satisfação</p></div><div class="stat"><div class="n">24/7</div><p>Suporte</p></div></div></section><section class="features">${features.map(([ic,n,d])=>`<div class="feature"><div class="icon">${ic}</div><h3>${n}</h3><p>${d}</p></div>`).join('')}</section><footer>${nome} © 2025</footer></body></html>`;

  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 3rem;border-bottom:1px solid ${c.primaria}22}.logo{font-weight:900;color:${c.primaria}}nav ul{list-style:none;display:flex;gap:1.5rem}nav a{text-decoration:none;color:${c.texto};font-size:.9rem;opacity:.6}.hero{padding:9rem 3rem 6rem;max-width:820px}.label{font-size:.8rem;text-transform:uppercase;letter-spacing:.15em;color:${c.primaria};margin-bottom:1.5rem}.hero h1{font-size:5rem;font-weight:900;line-height:.92;letter-spacing:-.04em;margin-bottom:2rem}.hero p{opacity:.6;font-size:1.1rem;line-height:1.8;max-width:500px;margin-bottom:2.5rem}.btns{display:flex;gap:1rem}.btn-p{background:${c.primaria};color:#fff;padding:1rem 2.5rem;border-radius:8px;text-decoration:none;font-weight:700}.btn-s{background:transparent;color:${c.texto};padding:1rem 2.5rem;border-radius:8px;border:1.5px solid ${c.primaria}44;text-decoration:none;font-weight:600}.features{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:1px solid ${c.primaria}22}.feature{padding:3rem;border-right:1px solid ${c.primaria}22}.feature:last-child{border-right:none}.icon{font-size:1.8rem;margin-bottom:1.5rem}.feature h3{font-weight:700;margin-bottom:.5rem}.feature p{opacity:.55;font-size:.9rem;line-height:1.7}.cta{padding:7rem 3rem;text-align:center;background:${c.primaria};color:#fff}.cta h2{font-size:3rem;font-weight:900;letter-spacing:-.03em;margin-bottom:1rem}.cta p{opacity:.8;margin-bottom:2.5rem}.btn-w{background:#fff;color:${c.primaria};padding:1rem 3rem;border-radius:8px;text-decoration:none;font-weight:900;font-size:1.05rem}footer{text-align:center;padding:2rem;opacity:.3;font-size:.85rem;border-top:1px solid ${c.primaria}22}</style></head><body><nav><div class="logo">${nome}</div><ul><li><a href="#">Features</a></li><li><a href="#">Preços</a></li><li><a href="#">Blog</a></li></ul></nav><section class="hero"><div class="label">✦ ${nome} — 2025</div><h1>${tagline}</h1><p>${sub}</p><div class="btns"><a href="#" class="btn-p">${cta}</a><a href="#" class="btn-s">Ver demo</a></div></section><section class="features">${features.map(([ic,n,d])=>`<div class="feature"><div class="icon">${ic}</div><h3>${n}</h3><p>${d}</p></div>`).join('')}</section><section class="cta"><h2>Pronto pra começar?</h2><p>Junte-se a quem já está crescendo com ${nome}.</p><a href="#" class="btn-w">${cta} →</a></section><footer>${nome} © 2025</footer></body></html>`;
},

// Templates mais simples com variação básica pra manter o arquivo gerenciável
lanchonete: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  const layout = v === 0 ? 'grid-template-columns:1fr 1fr' : v === 1 ? 'grid-template-columns:1fr' : 'grid-template-columns:2fr 1fr';
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1rem 3rem;background:${c.primaria};color:#fff}.logo{font-size:1.5rem;font-weight:800}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:#fff;font-weight:500}.hero{background:${c.primaria};color:#fff;padding:6rem 3rem;display:grid;${layout};align-items:center;gap:3rem}.hero h1{font-size:${v===1?'5rem':'3.8rem'};font-weight:900;line-height:1.05;letter-spacing:-.03em}.hero p{font-size:1.1rem;opacity:.9;margin:1.5rem 0 2.5rem;line-height:1.7}.btn{display:inline-block;background:#fff;color:${c.primaria};padding:.9rem 2.2rem;border-radius:8px;text-decoration:none;font-weight:800}.emoji{font-size:${v===1?'12rem':'9rem'};text-align:center}.destaques{padding:4rem 3rem}.destaques h2{font-size:2rem;font-weight:800;margin-bottom:2.5rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.5rem}.card{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.07)}.card-img{height:140px;background:${c.secundaria};display:flex;align-items:center;justify-content:center;font-size:3.5rem}.card-body{padding:1.25rem}.card-body h3{font-weight:700;margin-bottom:.3rem}.card-body p{opacity:.6;font-size:.85rem;line-height:1.5}.card-footer{display:flex;justify-content:space-between;align-items:center;margin-top:1rem}.preco{font-weight:800;color:${c.primaria};font-size:1.1rem}.pedir{background:${c.primaria};color:#fff;border:none;padding:.5rem 1rem;border-radius:8px;cursor:pointer;font-weight:700;font-size:.85rem}.cta-section{background:${c.primaria};color:#fff;padding:4rem 3rem;text-align:center}.cta-section h2{font-size:2.5rem;font-weight:900;margin-bottom:1rem}.cta-section p{opacity:.9;margin-bottom:2rem}.btn-w{display:inline-block;background:#fff;color:${c.primaria};padding:.9rem 2.5rem;border-radius:8px;text-decoration:none;font-weight:800}footer{text-align:center;padding:2rem;opacity:.4;border-top:1px solid #eee}</style></head><body><nav><div class="logo">🍔 ${nome}</div><ul><li><a href="#">Cardápio</a></li><li><a href="#">Combos</a></li><li><a href="#">Pedidos</a></li></ul></nav><section class="hero"><div><h1>${tagline}</h1><p>${sub}</p><a href="#" class="btn">${cta}</a></div>${v!==1?`<div class="emoji">🍔</div>`:''}</section><section class="destaques"><h2>Mais pedidos</h2><div class="grid"><div class="card"><div class="card-img">🍔</div><div class="card-body"><h3>X-Burgão Especial</h3><p>Dois hambúrgueres artesanais, queijo derretido e molho da casa.</p><div class="card-footer"><span class="preco">R$ 28,90</span><button class="pedir">Pedir</button></div></div></div><div class="card"><div class="card-img">🍟</div><div class="card-body"><h3>Batata Crocante</h3><p>Frita na hora, crocante por fora e macia por dentro.</p><div class="card-footer"><span class="preco">R$ 14,90</span><button class="pedir">Pedir</button></div></div></div><div class="card"><div class="card-img">🥤</div><div class="card-body"><h3>Combo Família</h3><p>2 burgers + 2 batatas + 2 bebidas. Perfeito pra dividir.</p><div class="card-footer"><span class="preco">R$ 59,90</span><button class="pedir">Pedir</button></div></div></div></div></section><section class="cta-section"><h2>Peça pelo WhatsApp 🚀</h2><p>Entrega em até 30 minutos. Taxa fixa de R$ 5,00.</p><a href="#" class="btn-w">Fazer pedido agora</a></section><footer>${nome} © 2025</footer></body></html>`;
},

cassino: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 3rem;background:${c.bg};border-bottom:1px solid ${c.primaria}33}.logo{font-size:1.4rem;font-weight:900;color:${c.primaria}}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:${c.texto};opacity:.6;font-size:.9rem}.btn-entrar{background:${c.primaria};color:${c.bg};padding:.6rem 1.5rem;border-radius:4px;text-decoration:none;font-weight:800;font-size:.9rem}.hero{text-align:center;padding:${v===0?'6rem':'8rem'} 2rem;background:${c.secundaria}}.hero .tag{display:inline-block;background:${c.primaria}22;color:${c.primaria};border:1px solid ${c.primaria}44;font-size:.8rem;padding:.3rem 1rem;border-radius:999px;margin-bottom:1.5rem;text-transform:uppercase;letter-spacing:.1em}.hero h1{font-size:${v===2?'5rem':'4rem'};font-weight:900;line-height:1.1;margin-bottom:1rem}.destaque{color:${c.primaria}}.hero p{opacity:.7;font-size:1.1rem;max-width:500px;margin:0 auto 2.5rem;line-height:1.7}.btns{display:flex;gap:1rem;justify-content:center}.btn-p{background:${c.primaria};color:${c.bg};padding:1rem 2.5rem;border-radius:4px;text-decoration:none;font-weight:900}.btn-s{background:transparent;color:${c.primaria};padding:1rem 2.5rem;border-radius:4px;text-decoration:none;font-weight:700;border:1px solid ${c.primaria}55}.aviso{display:inline-block;margin-top:2rem;opacity:.4;font-size:.75rem}.jogos{padding:4rem 3rem;background:${c.bg}}.jogos h2{font-size:1.8rem;font-weight:900;text-align:center;margin-bottom:3rem}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem}.jogo{background:${c.secundaria};border-radius:12px;padding:2rem;text-align:center;border:1px solid ${c.primaria}22;cursor:pointer}.jogo .icon{font-size:2.5rem;margin-bottom:.8rem}.jogo h3{font-weight:700;margin-bottom:.3rem;font-size:.95rem}.jogo p{opacity:.5;font-size:.8rem}.badge{display:inline-block;background:${c.primaria}22;color:${c.primaria};font-size:.7rem;padding:.2rem .5rem;border-radius:999px;margin-top:.6rem;font-weight:700}.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;padding:3rem;background:${c.secundaria}}.stat{text-align:center;padding:1.5rem}.stat .num{font-size:2.5rem;font-weight:900;color:${c.primaria}}.stat p{opacity:.5;font-size:.8rem;margin-top:.3rem}footer{text-align:center;padding:2rem;opacity:.3;border-top:1px solid ${c.primaria}22;font-size:.8rem}</style></head><body><nav><div class="logo">♠ ${nome}</div><ul><li><a href="#">Jogos</a></li><li><a href="#">Promoções</a></li><li><a href="#">Suporte</a></li></ul><a href="#" class="btn-entrar">Entrar</a></nav><section class="hero"><div class="tag">🎰 Plataforma de entretenimento</div><h1>${tagline.split(' ').slice(0,3).join(' ')}<br><span class="destaque">${tagline.split(' ').slice(3).join(' ')}</span></h1><p>${sub}</p><div class="btns"><a href="#" class="btn-p">${cta}</a><a href="#" class="btn-s">Ver jogos</a></div><div class="aviso">⚠ Apenas para maiores de 18 anos · Jogue com responsabilidade</div></section><section class="jogos"><h2>Jogos em destaque</h2><div class="grid"><div class="jogo"><div class="icon">🎰</div><h3>Caça-níqueis</h3><p>Slots com jackpots progressivos</p><div class="badge">HOT</div></div><div class="jogo"><div class="icon">♠</div><h3>Poker</h3><p>Texas Hold'em ao vivo</p><div class="badge">AO VIVO</div></div><div class="jogo"><div class="icon">🎡</div><h3>Roleta</h3><p>Europeia, americana e francesa</p><div class="badge">POPULAR</div></div><div class="jogo"><div class="icon">🃏</div><h3>Blackjack</h3><p>21 com dealers ao vivo</p><div class="badge">AO VIVO</div></div></div></section><section class="stats"><div class="stat"><div class="num">50K+</div><p>Jogadores ativos</p></div><div class="stat"><div class="num">200+</div><p>Jogos disponíveis</p></div><div class="stat"><div class="num">R$2M+</div><p>Em prêmios pagos</p></div><div class="stat"><div class="num">24/7</div><p>Suporte online</p></div></section><footer>${nome} © 2025 · Proibido para menores de 18 anos</footer></body></html>`;
},

blog: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  const posts = [
    ['Produtividade','Como pequenas mudanças criam grandes resultados','Uma exploração sobre hábitos que moldam quem somos.','8 min'],
    ['Tecnologia','Por que aprendi a programar aos 30 anos','Nunca é tarde pra aprender algo novo. Minha jornada.','6 min'],
    ['Carreira','Lições de quem errou muito antes de acertar','Os erros que me ensinaram mais do que qualquer livro.','5 min'],
  ];
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:Georgia,serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.5rem 4rem;border-bottom:${v===0?'2px':'1px'} solid ${c.texto};font-family:'Segoe UI',sans-serif}.logo{font-weight:900;font-size:1.5rem;letter-spacing:-.02em}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:${c.texto};font-size:.9rem;opacity:.6}.hero{padding:5rem 4rem;border-bottom:1px solid ${c.primaria}22}.tag{font-family:'Segoe UI',sans-serif;font-size:.8rem;text-transform:uppercase;letter-spacing:.1em;color:${c.primaria};font-weight:700;margin-bottom:1rem}.hero h1{font-size:${v===2?'4.5rem':'3rem'};line-height:1.2;margin-bottom:1rem;max-width:700px}.hero p{font-family:'Segoe UI',sans-serif;opacity:.6;line-height:1.7;margin-bottom:1.5rem;max-width:500px}.meta{font-family:'Segoe UI',sans-serif;font-size:.85rem;opacity:.4}.ler{font-family:'Segoe UI',sans-serif;color:${c.primaria};font-weight:700;text-decoration:none;font-size:.9rem;display:inline-block;margin-top:1.2rem}.posts{padding:4rem;display:grid;grid-template-columns:${v===1?'1fr':'2fr 1fr'};gap:3rem}.post{border-bottom:1px solid ${c.primaria}11;padding-bottom:2rem;margin-bottom:2rem}.post-tag{display:inline-block;background:${c.secundaria};color:${c.primaria};font-family:'Segoe UI',sans-serif;font-size:.75rem;padding:.2rem .6rem;border-radius:4px;font-weight:700;margin-bottom:.8rem}.post h2{font-size:1.5rem;margin-bottom:.5rem;line-height:1.3}.post p{font-family:'Segoe UI',sans-serif;opacity:.6;font-size:.9rem;line-height:1.6}.post .meta{font-family:'Segoe UI',sans-serif;font-size:.8rem;opacity:.4;margin-top:.8rem}.sidebar h3{font-family:'Segoe UI',sans-serif;font-size:.8rem;text-transform:uppercase;letter-spacing:.1em;opacity:.4;margin-bottom:1rem}.side-item{padding:.8rem 0;border-bottom:1px solid ${c.primaria}11}.side-item h4{font-size:.95rem;margin-bottom:.2rem}.side-item p{font-family:'Segoe UI',sans-serif;font-size:.8rem;opacity:.4}footer{text-align:center;padding:2rem;font-family:'Segoe UI',sans-serif;opacity:.4;border-top:1px solid ${c.texto};font-size:.85rem}</style></head><body><nav><div class="logo">${nome}</div><ul><li><a href="#">Início</a></li><li><a href="#">Categorias</a></li><li><a href="#">Sobre</a></li></ul></nav><section class="hero"><div class="tag">✦ Artigo em destaque</div><h1>${posts[0][1]}</h1><p>${posts[0][2]}</p><div class="meta">Por ${nome} · ${posts[0][3]} de leitura</div><a href="#" class="ler">${cta} →</a></section><section class="posts"><div>${posts.slice(1).map(([tag,h,d,m])=>`<div class="post"><span class="post-tag">${tag}</span><h2>${h}</h2><p>${d}</p><div class="meta">${m} de leitura</div></div>`).join('')}</div>${v!==1?`<div class="sidebar"><h3>Mais lidos</h3>${posts.map(([,h,,m])=>`<div class="side-item"><h4>${h}</h4><p>${m}</p></div>`).join('')}</div>`:''}</section><footer>${nome} © 2025</footer></body></html>`;
},

evento: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  const artistas = [
    ['🎤','Artista Principal','Headliner da noite','22:00 · Palco Principal'],
    ['🎸','Banda Convidada','Rock alternativo','20:00 · Palco 2'],
    ['🎧','DJ Set Especial','Eletrônica e house','18:00 · Arena'],
  ];
  const cores_hero = v===0 ? `background:${c.secundaria}` : v===1 ? `background:${c.primaria}` : `background:radial-gradient(ellipse at center,${c.secundaria},${c.bg})`;
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 3rem;border-bottom:1px solid ${c.primaria}33}.logo{font-weight:900;color:${c.primaria};font-size:1.2rem}nav ul{list-style:none;display:flex;gap:2rem}nav a{text-decoration:none;color:${c.texto};opacity:.6;font-size:.9rem}.btn-nav{background:${c.primaria};color:${c.bg};padding:.6rem 1.5rem;border-radius:8px;text-decoration:none;font-weight:700}.hero{text-align:center;padding:7rem 2rem 5rem;${cores_hero};${v===1?'color:#fff':''}} .data{display:inline-block;background:${c.primaria}22;color:${c.primaria};border:1px solid ${c.primaria}44;padding:.4rem 1.2rem;border-radius:999px;font-size:.85rem;font-weight:700;margin-bottom:2rem}.hero h1{font-size:4rem;font-weight:900;line-height:1.1;margin-bottom:1rem}.hero p{${v===1?'color:#fff;opacity:.85':'opacity:.7'};font-size:1.1rem;max-width:500px;margin:0 auto 3rem;line-height:1.7}.btns{display:flex;gap:1rem;justify-content:center}.btn-p{background:${c.primaria};color:${c.bg};padding:1rem 2.5rem;border-radius:8px;text-decoration:none;font-weight:800}.btn-s{background:transparent;color:${v===1?'#fff':c.texto};padding:1rem 2.5rem;border-radius:8px;text-decoration:none;font-weight:600;border:1px solid ${v===1?'rgba(255,255,255,.3)':c.primaria+'44'}}.lineup{padding:5rem 3rem;border-top:1px solid ${c.primaria}22}.lineup h2{font-size:2rem;font-weight:900;margin-bottom:3rem;text-align:center}.artistas{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1.5rem}.artista{background:${c.secundaria};border-radius:16px;padding:2rem;text-align:center;border:1px solid ${c.primaria}22}.av{width:64px;height:64px;background:${c.primaria}33;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2rem;margin:0 auto 1rem}.artista h3{font-weight:700;margin-bottom:.3rem}.artista p{opacity:.5;font-size:.85rem}.horario{color:${c.primaria};font-size:.8rem;font-weight:700;margin-top:.8rem}.ingressos{padding:5rem 3rem;text-align:center;background:${c.primaria};color:${c.bg}}.ingressos h2{font-size:2.5rem;font-weight:900;margin-bottom:1rem}.ingressos p{opacity:.85;margin-bottom:2.5rem}.btn-w{background:${c.bg};color:${c.primaria};padding:1rem 3rem;border-radius:8px;text-decoration:none;font-weight:900}footer{text-align:center;padding:2rem;opacity:.3;border-top:1px solid ${c.primaria}22;font-size:.85rem}</style></head><body><nav><div class="logo">✦ ${nome}</div><ul><li><a href="#">Lineup</a></li><li><a href="#">Local</a></li><li><a href="#">FAQ</a></li></ul><a href="#" class="btn-nav">Ingressos</a></nav><section class="hero"><div class="data">📅 15 de Agosto, 2025 · São Paulo</div><h1>${tagline}</h1><p>${sub}</p><div class="btns"><a href="#" class="btn-p">${cta}</a><a href="#" class="btn-s">Ver lineup</a></div></section><section class="lineup"><h2>Lineup confirmado</h2><div class="artistas">${artistas.map(([em,n,d,h])=>`<div class="artista"><div class="av">${em}</div><h3>${n}</h3><p>${d}</p><div class="horario">${h}</div></div>`).join('')}</div></section><section class="ingressos"><h2>Garanta seu lugar</h2><p>Ingressos limitados. Não deixe pra última hora!</p><a href="#" class="btn-w">${cta} →</a></section><footer>${nome} © 2025 — Experiências que ficam</footer></body></html>`;
},

estudos: (nome, c, copy, v) => {
  const tagline = pick(copy.taglines);
  const sub = pick(copy.subtextos);
  const cta = pick(copy.ctas);
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${nome}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:${c.bg};color:${c.texto}}nav{display:flex;justify-content:space-between;align-items:center;padding:1.2rem 3rem;background:#fff;border-bottom:1px solid #e5e7eb}.logo{font-weight:800;color:${c.primaria}}nav ul{list-style:none;display:flex;gap:1.5rem}nav a{text-decoration:none;color:#374151;font-size:.9rem;opacity:.7}.btn-nav{background:${c.primaria};color:#fff;padding:.5rem 1.2rem;border-radius:8px;text-decoration:none;font-weight:600;font-size:.9rem}.hero{padding:${v===0?'5rem 3rem':v===1?'7rem 3rem':'5rem 4rem'};text-align:${v===2?'left':'center'};background:${c.bg}}.hero .badge{display:inline-block;background:${c.secundaria};color:${c.primaria};padding:.4rem 1rem;border-radius:999px;font-size:.85rem;font-weight:600;margin-bottom:1.5rem}.hero h1{font-size:${v===1?'4rem':'3.2rem'};font-weight:800;line-height:1.15;max-width:700px;${v===2?'':'margin:0 auto 1.5rem'};margin-bottom:1.5rem;letter-spacing:-.02em}.hero p{opacity:.6;font-size:1.05rem;max-width:520px;${v===2?'':'margin:0 auto 2.5rem'};margin-bottom:2.5rem;line-height:1.7}.btn{background:${c.primaria};color:#fff;display:inline-block;padding:.9rem 2.5rem;border-radius:8px;text-decoration:none;font-weight:700}.modulos{padding:4rem 3rem;background:#fff}.modulos h2{font-size:1.8rem;font-weight:800;margin-bottom:3rem;text-align:center}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.2rem}.modulo{border:1px solid #e5e7eb;border-radius:12px;padding:1.5rem;display:flex;gap:1rem}.icon{width:44px;height:44px;background:${c.secundaria};border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0}.info h3{font-weight:700;margin-bottom:.3rem}.info p{opacity:.6;font-size:.85rem;line-height:1.5}.dur{font-size:.8rem;color:${c.primaria};font-weight:600;margin-top:.5rem}.stats{padding:4rem 3rem;background:${c.secundaria};display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem}.stat{background:#fff;border-radius:12px;padding:1.5rem;text-align:center}.stat .num{font-size:2.5rem;font-weight:900;color:${c.primaria}}.stat p{opacity:.6;font-size:.85rem;margin-top:.3rem}footer{text-align:center;padding:2rem;opacity:.4;font-size:.85rem;border-top:1px solid #e5e7eb}</style></head><body><nav><div class="logo">📚 ${nome}</div><ul><li><a href="#">Módulos</a></li><li><a href="#">Progresso</a></li><li><a href="#">Comunidade</a></li></ul><a href="#" class="btn-nav">${cta}</a></nav><section class="hero"><div class="badge">🎓 ${tagline}</div><h1>O guia que vai transformar seu aprendizado</h1><p>${sub}</p><a href="#" class="btn">${cta} — é grátis</a></section><section class="modulos"><h2>Módulos do curso</h2><div class="grid"><div class="modulo"><div class="icon">🎯</div><div class="info"><h3>Fundamentos</h3><p>Base sólida. Conceitos essenciais do zero.</p><div class="dur">⏱ 4 horas</div></div></div><div class="modulo"><div class="icon">⚙️</div><div class="info"><h3>Prática guiada</h3><p>Exercícios progressivos com feedback imediato.</p><div class="dur">⏱ 8 horas</div></div></div><div class="modulo"><div class="icon">🚀</div><div class="info"><h3>Projeto final</h3><p>Construa um projeto completo do zero.</p><div class="dur">⏱ 6 horas</div></div></div><div class="modulo"><div class="icon">🏆</div><div class="info"><h3>Certificado</h3><p>Comprove seu conhecimento no mercado.</p><div class="dur">⏱ 1 hora</div></div></div></div></section><section class="stats"><div class="stat"><div class="num">12K+</div><p>Alunos ativos</p></div><div class="stat"><div class="num">4.9★</div><p>Avaliação média</p></div><div class="stat"><div class="num">95%</div><p>Taxa de conclusão</p></div><div class="stat"><div class="num">18h</div><p>De conteúdo</p></div></div></section><footer>${nome} © 2025 — Conhecimento que transforma</footer></body></html>`;
},

};

app.listen(PORT, '0.0.0.0', () => console.log(`✅ Servidor rodando na porta ${PORT}`));