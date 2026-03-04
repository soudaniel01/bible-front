import { Devotional, Sermon, BibleStudy } from '@/types/bible';
import { allBibleBooks } from './allBooks';
import { readingPlans } from './readingPlans';

// Re-exporta todos os 66 livros da Bíblia
export const chronologicalBooks = allBibleBooks;

// Re-exporta os planos de leitura com dados reais
export const samplePlans = readingPlans;

const baseDevotionals: Devotional[] = [
  {
    id: 'dev-1', title: 'A Paz que Excede o Entendimento', date: '2026-02-26',
    category: 'Ansiedade', verseReference: 'Filipenses 4:6-7',
    verseText: 'Não andeis ansiosos de coisa alguma; antes, as vossas petições sejam em tudo conhecidas diante de Deus...',
    content: 'Em meio às tempestades da vida, Deus nos convida a depositar nossas ansiedades diante Dele. Não como quem ignora os problemas, mas como quem confia no Deus que está acima de todas as circunstâncias. A paz de Deus não é a ausência de problemas — é a presença de Deus em meio a eles.',
    practicalApplication: ['Reserve 5 minutos pela manhã para entregar suas preocupações a Deus em oração', 'Quando a ansiedade surgir, repita Filipenses 4:6-7 em voz alta', 'Escreva 3 motivos de gratidão antes de dormir'],
    suggestedPrayer: 'Pai, eu entrego nas Tuas mãos tudo aquilo que me causa ansiedade. Eu sei que Tu estás no controle e que a Tua paz pode guardar meu coração e minha mente. Ajuda-me a confiar em Ti a cada momento. Em nome de Jesus, amém.'
  },
  {
    id: 'dev-2', title: 'Firmes na Fé', date: '2026-02-25',
    category: 'Fé', verseReference: '2 Coríntios 5:7',
    verseText: 'Porque andamos por fé e não por vista.',
    content: 'A fé bíblica não é cegueira — é confiança fundamentada no caráter de Deus. Quando as circunstâncias parecem contrárias, a fé nos lembra que há um Deus soberano escrevendo a história. Abraão creu sem ver. Moisés obedeceu sem entender tudo. Nós somos chamados a fazer o mesmo.',
    practicalApplication: ['Identifique uma área da sua vida onde você precisa confiar mais em Deus', 'Leia Hebreus 11 e tome nota dos exemplos de fé', 'Compartilhe um testemunho de fé com alguém hoje'],
    suggestedPrayer: 'Senhor, aumenta a minha fé. Quando eu não puder ver o caminho, ajuda-me a confiar no Guia. Que minha vida seja uma expressão da fé que agrada o Teu coração. Amém.'
  },
  {
    id: 'dev-3', title: 'O Amor que Transforma', date: '2026-02-24',
    category: 'Família', verseReference: '1 Coríntios 13:4-7',
    verseText: 'O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha.',
    content: 'O amor descrito por Paulo não é um sentimento passageiro — é uma decisão diária. Em nossas famílias e relacionamentos, somos chamados a amar como Cristo nos amou: com paciência, sacrifício e perseverança.',
    practicalApplication: ['Peça perdão a alguém que você magoou recentemente', 'Demonstre amor através de um ato de serviço inesperado', 'Ore pela sua família antes de dormir'],
    suggestedPrayer: 'Deus de amor, ensina-me a amar como Tu amas. Que em minha família, eu seja instrumento da Tua graça e paciência. Amém.'
  },
  {
    id: 'dev-4', title: 'Renovando o Propósito', date: '2026-02-23',
    category: 'Propósito', verseReference: 'Jeremias 29:11',
    verseText: 'Porque eu bem sei os planos que tenho para vós, diz o Senhor; planos de paz e não de mal, para vos dar o fim que esperais.',
    content: 'Deus tem um propósito para cada vida. Mesmo quando as circunstâncias parecem sem sentido, o Senhor está tecendo Sua história em nós. O propósito não é sempre grandioso aos olhos humanos — mas é sempre significativo aos olhos de Deus.',
    practicalApplication: ['Escreva em um caderno: "Qual propósito Deus tem para mim nesta estação?"', 'Comprometa-se a servir em alguma área da sua igreja', 'Medite em Efésios 2:10 durante o dia'],
    suggestedPrayer: 'Senhor, revela-me o Teu propósito para a minha vida. Que eu caminhe com confiança sabendo que fui criado(a) para boas obras. Em nome de Jesus. Amém.'
  },
  {
    id: 'dev-5', title: 'A Força da Oração', date: '2026-02-22',
    category: 'Oração', verseReference: 'Tiago 5:16',
    verseText: 'A oração feita por um justo pode muito em seus efeitos.',
    content: 'A oração não é um ritual — é um relacionamento. Quando oramos, não estamos falando com o vazio; estamos conversando com o Criador do universo que se importa com cada detalhe da nossa vida. A oração muda situações, mas acima de tudo, muda a nós mesmos.',
    practicalApplication: ['Separe 10 minutos de oração ininterrupta hoje', 'Mantenha um diário de oração para registrar pedidos e respostas', 'Ore por alguém que você sabe que está passando por dificuldades'],
    suggestedPrayer: 'Pai, ensina-me a orar. Que a oração não seja apenas uma obrigação, mas o ar que respiro espiritualmente. Aproxima-me de Ti a cada dia. Amém.'
  },
  {
    id: 'dev-6', title: 'Santidade no Cotidiano', date: '2026-02-21',
    category: 'Santidade', verseReference: '1 Pedro 1:15-16',
    verseText: 'Mas, como é santo aquele que vos chamou, sede também vós santos em todo o vosso procedimento.',
    content: 'A santidade não é perfeição humana — é separação para Deus. No dia a dia, santidade se manifesta nas escolhas pequenas: nas palavras que falamos, no que consumimos, em como tratamos as pessoas. Somos chamados a refletir o caráter de Cristo em tudo.',
    practicalApplication: ['Identifique um hábito que precisa ser abandonado para agradar a Deus', 'Leia 1 capítulo de Provérbios hoje com atenção', 'Peça ao Espírito Santo para guiar suas decisões ao longo do dia'],
    suggestedPrayer: 'Santo Deus, eu desejo viver de forma que Te agrade. Purifica meu coração e me dá forças para viver em santidade. Que minha vida seja um reflexo da Tua glória. Amém.'
  },
  {
    id: 'dev-7', title: 'Gratidão em Todas as Coisas', date: '2026-02-20',
    category: 'Fé', verseReference: '1 Tessalonicenses 5:18',
    verseText: 'Em tudo dai graças, porque esta é a vontade de Deus em Cristo Jesus para convosco.',
    content: 'A gratidão é a linguagem da fé madura. Não agradecemos por tudo, mas em tudo — mesmo nos momentos difíceis, reconhecemos que Deus está agindo. A gratidão muda nossa perspectiva e nos conecta à realidade do cuidado divino.',
    practicalApplication: ['Comece o dia listando 5 coisas pelas quais é grato(a)', 'Envie uma mensagem de gratidão a alguém que impactou sua vida', 'Antes de cada refeição, agradeça conscientemente'],
    suggestedPrayer: 'Obrigado, Senhor, por todas as bênçãos — as visíveis e as invisíveis. Dá-me um coração grato em todas as circunstâncias. Amém.'
  },
  {
    id: 'dev-8', title: 'Perdoar como Cristo Perdoou', date: '2026-02-19',
    category: 'Família', verseReference: 'Efésios 4:32',
    verseText: 'Antes, sede uns para com os outros benignos, misericordiosos, perdoando-vos uns aos outros, como também Deus vos perdoou em Cristo.',
    content: 'O perdão não é opcional para o cristão — é essencial. Assim como fomos perdoados de uma dívida impagável, somos chamados a perdoar os outros. Perdoar não significa esquecer ou minimizar a dor, mas libertar o coração da amargura.',
    practicalApplication: ['Ore pedindo a Deus forças para perdoar quem te feriu', 'Escreva uma carta de perdão (mesmo que não envie)', 'Medite em Mateus 18:21-35 — a parábola do servo impiedoso'],
    suggestedPrayer: 'Senhor, assim como Tu me perdoaste, dá-me graça para perdoar. Liberta meu coração de toda amargura e enche-me do Teu amor. Amém.'
  },
  {
    id: 'dev-9', title: 'Coragem para os Dias Difíceis', date: '2026-02-18',
    category: 'Ansiedade', verseReference: 'Josué 1:9',
    verseText: 'Não fui eu que te ordenei? Sê forte e corajoso! Não te atemorizes, nem te espantes, porque o Senhor, teu Deus, é contigo por onde quer que andares.',
    content: 'Deus não promete a ausência de dificuldades — Ele promete Sua presença em meio a elas. A coragem cristã não é ausência de medo, mas confiança de que Deus está conosco. Quando Ele diz "não temas", não é um conselho — é uma promessa fundamentada em Seu caráter.',
    practicalApplication: ['Enfrente hoje algo que você tem adiado por medo', 'Memorize Josué 1:9 e repita quando sentir temor', 'Lembre-se de uma vez em que Deus te sustentou — e confie novamente'],
    suggestedPrayer: 'Deus forte, dá-me coragem para enfrentar o que está diante de mim. Eu sei que Tu estás comigo. Fortalece minha fé e remove todo medo. Em nome de Jesus. Amém.'
  },
  {
    id: 'dev-10', title: 'Descanso em Deus', date: '2026-02-17',
    category: 'Propósito', verseReference: 'Mateus 11:28-30',
    verseText: 'Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.',
    content: 'Jesus convida os cansados ao descanso. Não um descanso de preguiça, mas de confiança. Quando paramos de tentar carregar o mundo em nossas costas e entregamos nossos fardos a Cristo, encontramos alívio verdadeiro. O jugo de Jesus é suave porque Ele carrega junto conosco.',
    practicalApplication: ['Reserve um momento de silêncio hoje — sem celular, sem ruído', 'Entregue a Deus em oração uma carga que tem te pesado', 'Planeje um dia de descanso intencional nesta semana'],
    suggestedPrayer: 'Jesus, eu venho a Ti cansado(a). Recebo o Teu convite de descanso. Troco meus fardos pela Tua paz. Obrigado(a) por carregar comigo. Amém.'
  },
];

// Gera 365 devocionais baseados nos modelos acima (Mockup iterável)
export const sampleDevotionals: Devotional[] = [];
const startDate = new Date('2026-01-01');
for (let i = 0; i < 365; i++) {
  const base = baseDevotionals[i % baseDevotionals.length];
  const devDate = new Date(startDate);
  devDate.setDate(startDate.getDate() + i);

  sampleDevotionals.push({
    ...base,
    id: `dev-${i + 1}`,
    title: `${base.title} (Dia ${i + 1})`,
    date: devDate.toISOString().split('T')[0],
  });
}
// Ordenar do mais recente (hoje) para o mais antigo para visualização imediata se for listado
sampleDevotionals.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

const baseSermons: Sermon[] = [
  {
    id: 'ser-1', title: 'O Poder da Cruz', themeTags: ['Redenção'],
    bookTags: ['1 Coríntios'], keyText: '1 Coríntios 1:18',
    intro: 'A mensagem da cruz é loucura para os que se perdem, mas para nós que somos salvos, é o poder de Deus.',
    bigIdea: 'A cruz é a demonstração máxima do poder e da sabedoria de Deus.',
    preacher: 'Pastor João Silva', duration: 35, mediaType: 'youtube', mediaUrl: 'https://youtube.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
  {
    id: 'ser-2', title: 'Fé Inabalável', themeTags: ['Fé'],
    bookTags: ['Daniel'], keyText: 'Daniel 3:17-18',
    intro: 'A história de Sadraque, Mesaque e Abede-Nego nos ensina confiança.',
    bigIdea: 'Deus está conosco na fornalha.',
    preacher: 'Pastora Maria Santos', duration: 40, mediaType: 'audio', mediaUrl: 'https://spotify.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
  {
    id: 'ser-3', title: 'O Filho Pródigo', themeTags: ['Graça'],
    bookTags: ['Lucas'], keyText: 'Lucas 15:11-32',
    intro: 'Uma revelação do coração do Pai.',
    bigIdea: 'A graça de Deus nos espera de braços abertos.',
    preacher: 'Pastor João Silva', duration: 45, mediaType: 'youtube', mediaUrl: 'https://youtube.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
  {
    id: 'ser-4', title: 'Armadura de Deus', themeTags: ['Batalha Espiritual'],
    bookTags: ['Efésios'], keyText: 'Efésios 6:10-18',
    intro: 'Paulo nos instrui sobre a guerra espiritual.',
    bigIdea: 'Estamos equipados para vencer o mal.',
    duration: 38, mediaType: 'audio', mediaUrl: 'https://audio.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
  {
    id: 'ser-5', title: 'Sal e Luz', themeTags: ['Missão'],
    bookTags: ['Mateus'], keyText: 'Mateus 5:13-16',
    intro: 'Jesus nos chama a ser influência transformadora.',
    bigIdea: 'Brilhe a vossa luz diante dos homens.',
    preacher: 'Pastor André Costa', duration: 32, mediaType: 'youtube', mediaUrl: 'https://youtube.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
  {
    id: 'ser-6', title: 'O Amor de Deus', themeTags: ['Amor'],
    bookTags: ['João'], keyText: 'João 3:16',
    intro: 'A profundidade do amor divino.',
    bigIdea: 'Deus amou o mundo de tal maneira.',
    preacher: 'Pastora Maria Santos', duration: 42, mediaType: 'audio', mediaUrl: 'https://spotify.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
  {
    id: 'ser-7', title: 'A Batalha Espiritual', themeTags: ['Batalha Espiritual'],
    bookTags: ['Efésios'], keyText: 'Efésios 6:10-18',
    intro: 'Entendendo a guerra espiritual.',
    bigIdea: 'Nossa luta não é contra carne e sangue.',
    preacher: 'Pastor João Silva', duration: 36, mediaType: 'youtube', mediaUrl: 'https://youtube.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
  {
    id: 'ser-8', title: 'A Segunda Vinda', themeTags: ['Escatologia'],
    bookTags: ['Apocalipse'], keyText: 'Apocalipse 22:12',
    intro: 'A esperança da volta de Jesus.',
    bigIdea: 'Eis que cedo venho.',
    preacher: 'Pastor João Silva', duration: 44, mediaType: 'youtube', mediaUrl: 'https://youtube.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
  {
    id: 'ser-9', title: 'Servo Fiel', themeTags: ['Serviço'],
    bookTags: ['Mateus'], keyText: 'Mateus 25:21',
    intro: 'A parábola dos talentos nos desafia.',
    bigIdea: 'Bem está, servo bom e fiel.',
    preacher: 'Pastor André Costa', duration: 33, mediaType: 'audio', mediaUrl: 'https://audio.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
  {
    id: 'ser-10', title: 'O Cuidado de Deus', themeTags: ['Cuidado de Deus'],
    bookTags: ['Salmos'], keyText: 'Salmos 23:1',
    intro: 'A certeza de que Deus cuida de nós.',
    bigIdea: 'O Senhor é o meu pastor.',
    preacher: 'Pastora Maria Santos', duration: 39, mediaType: 'youtube', mediaUrl: 'https://youtube.com', createdAt: '2026-02-28',
    supportTexts: [], context: '', outline: [], conclusion: '', callToAction: '', prayer: '', discussionQuestions: [], weekChallenge: []
  },
];

// Gera 50+ sermões baseados nos modelos acima (Mockup iterável)
export const sampleSermons: Sermon[] = [];
for (let i = 0; i < 50; i++) {
  const base = baseSermons[i % baseSermons.length];
  sampleSermons.push({
    ...base,
    id: `ser-${i + 1}`,
    title: `${base.title} - Parte ${Math.floor(i / baseSermons.length) + 1}`,
  });
}

const baseStudies: BibleStudy[] = [
  {
    id: 'estudo-1',
    title: 'A Aliança no Antigo Testamento',
    theme: 'Aliança',
    description: 'Um estudo profundo sobre as alianças que Deus fez com Noé, Abraão, Moisés e Davi, preparando o caminho para a Nova Aliança.',
    category: 'Antigo Testamento',
    baseText: 'Gênesis 9, 15; Êxodo 19; 2 Samuel 7',
    content: [
      'O conceito de "Aliança" é o fio condutor de toda a Bíblia. No Antigo Testamento, Deus escolheu se relacionar com a humanidade por meio de pactos solenes.',
      'A aliança com Noé foi o compromisso de preservação da Terra.',
      'A aliança com Abraão foi a promessa de formar uma nação a partir de um homem e abençoar, através dele, as famílias da Terra.',
      'Na aliança mosaica (Sinai), Deus deu a Lei, ensinando como o povo separado deveria viver em resposta à Sua graça e de forma santa.',
      'Na aliança davídica, Deus prometeu que o trono sobre Israel permaneceria para sempre, apontando diretamente para o Messias, da descendência de Davi.'
    ],
    duration: '20 min'
  },
  {
    id: 'estudo-2',
    title: 'Sermão do Monte: O Reino de Deus',
    theme: 'Ensinamentos de Jesus',
    description: 'A fundação da ética cristã apresentada nos ensinos de Jesus registrados em Mateus capítulos 5 a 7.',
    category: 'Novo Testamento',
    baseText: 'Mateus 5-7',
    content: [
      'O Sermão do Monte é o mais longo e importante discurso contínuo de Jesus no Novo Testamento.',
      'As Bem-Aventuranças não são obrigações para entrar no Reino, mas atitudes geradas naqueles que já pertencem a ele: os humildes de espírito, os que choram, os mansos.',
      'Jesus reitera a Lei e vai além da superfície ("Ouvistes o que foi dito, eu porém vos digo"), mostrando que Deus se importa prioritariamente com a transformação do coração, não com rituais externos visíveis apenas aos homens.',
      'Ele nos exorta a buscarmos o Reino em primeiro lugar e confiarmos na provisão divina incondicional, curando qualquer foco materialista.'
    ],
    duration: '25 min'
  },
  {
    id: 'estudo-3',
    title: 'Fruto do Espírito e os Relacionamentos',
    theme: 'Vida Cristã',
    description: 'Como as nove características do Fruto do Espírito devem impactar nosso dia a dia e comportamento perante a sociedade.',
    category: 'Temas Cristãos',
    baseText: 'Gálatas 5:22-26',
    content: [
      'É notável que Paulo use a palavra no singular ("o Fruto", não "os frutos"). Trata-se de um conjunto indivisível de virtudes que o Espírito Santo planta na vida de quem crê.',
      'Amor, alegria e paz estão focados no nosso interior e relação com Deus.',
      'Paciência, benignidade e bondade se referem diretamente à ação e reação que temos contra (ou a favor) os que convivem conosco.',
      'Fidelidade, mansidão e domínio próprio regulam as tensões da vida, nos capacitando a suportar pressões sem destruir nossa testemunha. Sem o Espírito Santo agindo, a imitação dessas virtudes será apenas esforço humano frustrante.'
    ],
    duration: '15 min'
  },
  {
    id: 'estudo-4',
    title: 'Tabernáculo: Uma Sombra das Coisas Futuras',
    theme: 'Tipologia',
    description: 'Buscando sentido em cada peça do santuário móvel do deserto como símbolos exatos da pessoa e da obra de Cristo.',
    category: 'Antigo Testamento',
    baseText: 'Êxodo 25-27; Hebreus 9',
    content: [
      'O Tabernáculo não era apenas uma tenda; era a planta da salvação. Cada aspecto do acampamento e suas mobílias possuía um peso de figuração futura.',
      'A única entrada apontava para Cristo ("Eu sou a porta"); o Altar de Holocausto, o alto preço do pecado que viria a ser perdoado através do Cordeiro.',
      'A pia de bronze representa a lavagem diária da Palavra. A mesa dos pães, a nutrição e comunhão com Deus.',
      'O propiciatório sobre a Arca no Santíssimo lugar era onde o sumo sacerdote, uma vez ao ano, aplicava o sangue.'
    ],
    duration: '35 min'
  },
  {
    id: 'estudo-5',
    title: 'A Divindade de Cristo no Evangelho de João',
    theme: 'Cristologia',
    description: 'Um estudo sobre como João apresenta Jesus como o Verbo eterno que se fez carne.',
    category: 'Novo Testamento',
    baseText: 'João 1:1-18',
    content: [
      'João começa seu evangelho não com o nascimento físico, mas com a existência eterna do Verbo.',
      'Jesus é apresentado como o Criador de todas as coisas.',
      'O "Eu Sou" de Jesus em João ecoa o nome de Deus no Antigo Testamento.',
      'A divindade de Jesus é a base para a nossa salvação, pois somente Deus poderia pagar o preço infinito pelo pecado.'
    ],
    duration: '20 min'
  },
  {
    id: 'estudo-6',
    title: 'O Perfil do Líder Cristão',
    theme: 'Liderança',
    description: 'Estudo sobre as qualificações de líderes segundo as cartas a Timóteo e Tito.',
    category: 'Temas Cristãos',
    baseText: '1 Timóteo 3; Tito 1',
    content: [
      'A liderança bíblica é fundamentada no caráter, não apenas em habilidades técnicas.',
      'O líder deve ser irrepreensível, marido de uma só mulher, temperante e apto para ensinar.',
      'A gestão da própria casa é um teste para a gestão da igreja de Deus.',
      'O objetivo do líder é servir e edificar o corpo de Cristo, não dominar sobre ele.'
    ],
    duration: '30 min'
  },
  {
    id: 'estudo-7',
    title: 'Os Salmos de Lamentação',
    theme: 'Oração',
    description: 'Como expressar dor e dúvida honestamente perante Deus através dos Salmos.',
    category: 'Antigo Testamento',
    baseText: 'Salmo 13, 22, 42',
    content: [
      'A Bíblia contém muitos exemplos de orações honestas que expressam sofrimento.',
      'O lamento bíblico não é murmuração, mas um ato de fé que leva a dor ao Deus que pode intervir.',
      'Muitos salmos começam com "Até quando, Senhor?" mas terminam com confiança em Sua bondade.',
      'Deus nos convida a sermos reais com Ele, pois Sua graça é suficiente em nossa fraqueza.'
    ],
    duration: '18 min'
  },
  {
    id: 'estudo-8',
    title: 'A Justificação pela Fé',
    theme: 'Soteriologia',
    description: 'O cerne do evangelho segundo a Epístola aos Romanos.',
    category: 'Novo Testamento',
    baseText: 'Romanos 3:21-26; 5:1-5',
    content: [
      'Somos declarados justos não por nossas obras, mas pela graça através da fé em Jesus.',
      'A justiça de Cristo é creditada em nossa conta.',
      'Tendo sido justificados, temos paz com Deus.',
      'Isso remove todo o orgulho e nos fundamenta na segurança do amor de Deus.'
    ],
    duration: '22 min'
  }
];

export const sampleStudies: BibleStudy[] = [];
for (let i = 0; i < 80; i++) {
  const base = baseStudies[i % baseStudies.length];
  const categories: ('Antigo Testamento' | 'Novo Testamento' | 'Temas Cristãos')[] = ['Antigo Testamento', 'Novo Testamento', 'Temas Cristãos'];
  const vol = Math.floor(i / baseStudies.length) + 1;
  sampleStudies.push({
    ...base,
    id: `estudo-${i + 1}`,
    title: vol === 1 ? base.title : `${base.title} - Volume ${vol}`,
    category: categories[i % categories.length]
  });
}

export const devotionalCategories = [
  { id: 'fe', label: 'Fé', icon: '✨', count: 3 },
  { id: 'ansiedade', label: 'Ansiedade', icon: '🕊️', count: 2 },
  { id: 'familia', label: 'Família', icon: '❤️', count: 2 },
  { id: 'proposito', label: 'Propósito', icon: '🎯', count: 2 },
  { id: 'santidade', label: 'Santidade', icon: '🔥', count: 1 },
  { id: 'oracao', label: 'Oração', icon: '🙏', count: 1 },
];

export const sermonThemes = ['Redenção', 'Fé', 'Graça', 'Batalha Espiritual', 'Missão', 'Vida Cristã', 'Oração', 'Ressurreição', 'Serviço', 'Cuidado de Deus'];
