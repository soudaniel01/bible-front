import { BibleBook } from '@/types/bible';

export const allBibleBooks: BibleBook[] = [
    // ─── PENTATEUCO ─────────────────────────────────────────
    {
        id: 'genesis', name: 'Gênesis', chronologicalOrder: 1, traditionalOrder: 1, period: 'Criação e Patriarcas', periodDescription: 'Da criação do mundo até José no Egito (~2000-1800 a.C.)', chapters: 50, testament: 'old', tags: ['criação', 'patriarcas', 'aliança'],
        overview: "Gênesis relata a criação do universo, a queda do homem, o dilúvio e a origem do povo de Israel através dos patriarcas Abraão, Isaque, Jacó e José.",
        details: { author: "Tradicionalmente Moisés", period: "~2000-1800 a.C.", context: "Escrito para lembrar Israel de suas origens e da promessa de Deus.", audience: "Israel no deserto.", purpose: "Revelar a soberania de Deus e o início da redenção." },
        impact: { connections: "Estabelece fundamentos como pecado, redenção e a promessa do Messias (Gn 3:15).", theologicalRelevance: "Define Deus como Criador e Seu plano de restaurar a humanidade.", practicalApplication: ["Confiar nas promessas divinas", "Aprender com os erros dos patriarcas"] }
    },
    {
        id: 'exodus', name: 'Êxodo', chronologicalOrder: 3, traditionalOrder: 2, period: 'Êxodo e Lei', periodDescription: 'Libertação do Egito e a Lei (~1446 a.C.)', chapters: 40, testament: 'old', tags: ['libertação', 'lei', 'aliança'],
        overview: "O Êxodo narra a milagrosa libertação de Israel da escravidão no Egito, a outorga da Lei no Monte Sinai e a construção do Tabernáculo.",
        details: { author: "Tradicionalmente Moisés", period: "~1446 a.C.", context: "O povo oprimido por Faraó clama, e Deus levanta Moisés.", audience: "Geração resgatada do Egito.", purpose: "Demonstrar a fidelidade de Deus e estabelecer Sua aliança com Israel." },
        impact: { connections: "O cordeiro pascal prefigura o sacrifício de Jesus Cristo (1 Coríntios 5:7).", theologicalRelevance: "Introduz Deus como Libertador e Legislador.", practicalApplication: ["Reconhecer nossa libertação espiritual", "Buscar a presença de Deus no cotidiano"] }
    },
    {
        id: 'leviticus', name: 'Levítico', chronologicalOrder: 4, traditionalOrder: 3, period: 'Êxodo e Lei', periodDescription: 'Leis cerimoniais e santidade', chapters: 27, testament: 'old', tags: ['lei', 'santidade', 'sacrifício'],
        overview: "Manual de adoração e santidade, ensinando os israelitas resgatados como se aproximar e viver com um Deus santo.",
        details: { author: "Tradicionalmente Moisés", period: "~1445 a.C.", context: "Após a construção do Tabernáculo no Sinai.", audience: "Os sacerdotes levitas e o povo de Israel.", purpose: "Instruir sobre sacrifícios sagrados e a conduta moral pura." },
        impact: { connections: "Explica a necessidade de sangue para o perdão, apontando para o livro de Hebreus.", theologicalRelevance: "Destaca o caráter Santo de Deus.", practicalApplication: ["Viver em santidade separada do mundo", "Valorizar o sacrifício redentor"] }
    },
    {
        id: 'numbers', name: 'Números', chronologicalOrder: 5, traditionalOrder: 4, period: 'Êxodo e Lei', periodDescription: 'Jornada no deserto', chapters: 36, testament: 'old', tags: ['deserto', 'peregrinação'],
        overview: "A história trágica da incredulidade e rebelião de Israel, que resultou em 40 anos de peregrinação no deserto.",
        details: { author: "Tradicionalmente Moisés", period: "~1445-1405 a.C.", context: "A marcha do Sinai às planícies de Moabe.", audience: "A antiga e a nova geração de israelitas.", purpose: "Deixar um alerta sobre os perigos mortais da incredulidade." },
        impact: { connections: "Eventos como a serpente de bronze são usados por Jesus para ilustrar a salvação (João 3:14).", theologicalRelevance: "Expõe a severidade disciplinar e a paciência de Deus.", practicalApplication: ["Não murmurar nas provas", "Crer plenamente em Deus"] }
    },
    {
        id: 'deuteronomy', name: 'Deuteronômio', chronologicalOrder: 6, traditionalOrder: 5, period: 'Êxodo e Lei', periodDescription: 'Renovação da aliança antes de Canaã', chapters: 34, testament: 'old', tags: ['lei', 'aliança', 'obediência'],
        overview: "Uma série de discursos de Moisés revendo a Lei e conclamando a nova geração à fidelidade antes de entrarem em Canaã.",
        details: { author: "Tradicionalmente Moisés", period: "~1405 a.C.", context: "Acampados defronte da Terra Prometida, antes de Moisés morrer.", audience: "A nova geração de Israel prestes a conquistar a promessa.", purpose: "Renovar o compromisso da aliança (o 'Shemá')." },
        impact: { connections: "O livro mais citado por Jesus, refletindo a essência da devoção do AT.", theologicalRelevance: "Resume o mandamento principal: amar a Deus acima de tudo.", practicalApplication: ["Amar a Deus de todo o coração", "Lembrar dos feitos de Deus no passado"] }
    },
    // ─── HISTÓRICOS ─────────────────────────────────────────
    {
        id: 'joshua', name: 'Josué', chronologicalOrder: 7, traditionalOrder: 6, period: 'Conquista da Terra', periodDescription: 'Conquista e divisão da Terra Prometida (~1406 a.C.)', chapters: 24, testament: 'old', tags: ['conquista', 'fidelidade'],
        overview: "O registro miraculoso da conquista e partilha de Canaã liderada por Josué, cumprindo as promessas abraâmicas.",
        details: { author: "Possivelmente Josué", period: "~1405-1380 a.C.", context: "Os hebreus atravessam o Jordão para as batalhas de possessão.", audience: "As gerações vindouras de Israel.", purpose: "Evidenciar a absoluta fidelidade de Deus em cumprir promessas." },
        impact: { connections: "Apresenta a figura de Josué (cujo nome em grego é Jesus) liderando Seu povo ao repouso.", theologicalRelevance: "Demonstra que a obediência leva à vitória e o pecado à ruína.", practicalApplication: ["Ser forte e corajoso perante desafios", "Seguir adiante através da fé em Deus"] }
    },
    {
        id: 'judges', name: 'Juízes', chronologicalOrder: 8, traditionalOrder: 7, period: 'Juízes', periodDescription: 'Ciclos de pecado e libertação (~1375-1050 a.C.)', chapters: 21, testament: 'old', tags: ['juízes', 'desobediência'],
        overview: "Um relato doloroso e caótico de repetidos ciclos de pecado, opressão de inimigos, arrependimento e libertação através de líderes.",
        details: { author: "Tradicionalmente Samuel", period: "~1375-1050 a.C.", context: "A fase anárquica antes da monarquia, onde 'cada um fazia o que lhe parecia reto'.", audience: "Os israelitas sob a nova monarquia.", purpose: "Justificar a necessidade de um rei justo (Deus e, futuramente, Davi/Cristo)." },
        impact: { connections: "Acentua o fracasso humano preparando o cenário para o Rei Divino perfeito.", theologicalRelevance: "Salienta o caos resultante do abandono de princípios, clamando pela graça redentora.", practicalApplication: ["Romper ciclos crônicos de pecado", "Reconhecer nossa necessidade de liderança espiritual reta"] }
    },
    {
        id: 'ruth', name: 'Rute', chronologicalOrder: 9, traditionalOrder: 8, period: 'Juízes', periodDescription: 'História de redenção e fidelidade', chapters: 4, testament: 'old', tags: ['redenção', 'fidelidade', 'família'],
        overview: "A história de sacrifício e amor protetor entre Rute e sua sogra Noemi, ilustrando a redenção pela figura cultural do 'resgatador'.",
        details: { author: "Desconhecido (possivelmente Samuel)", period: "Período dos Juízes", context: "Numa época de fome e corrupção sistêmica (descrita em Juízes), uma moabita demonstra amor fiel inestimável.", audience: "O povo de Israel, talvez na época davídica.", purpose: "Demonstrar a genuína fidelidade baseada em amor pactual em contraste ao resto da nação e delinear a linhagem de Davi." },
        impact: { connections: "Boaz tipifica o resgate amoroso e substitutivo de Jesus. Rute, estrangeira, integra a genealogia do Salvador.", theologicalRelevance: "Revela um resgate legal pelo parente próximo por amor profundo incondicional.", practicalApplication: ["Permanecer fiel nos compromissos", "Ver Deus agir em eventos cotidianos aparentemente comuns"] }
    },
    { id: '1samuel', name: '1 Samuel', chronologicalOrder: 10, traditionalOrder: 9, period: 'Reino Unido', periodDescription: 'Samuel, Saul e a ascensão de Davi (~1050-1010 a.C.)', chapters: 31, testament: 'old', tags: ['monarquia', 'Davi', 'Samuel'] },
    { id: '2samuel', name: '2 Samuel', chronologicalOrder: 11, traditionalOrder: 10, period: 'Reino Unido', periodDescription: 'Reinado de Davi (~1010-970 a.C.)', chapters: 24, testament: 'old', tags: ['Davi', 'reino', 'aliança'] },
    { id: '1kings', name: '1 Reis', chronologicalOrder: 17, traditionalOrder: 11, period: 'Reino Dividido', periodDescription: 'Salomão e divisão do reino (~970-853 a.C.)', chapters: 22, testament: 'old', tags: ['Salomão', 'divisão', 'profetas'] },
    { id: '2kings', name: '2 Reis', chronologicalOrder: 18, traditionalOrder: 12, period: 'Reino Dividido', periodDescription: 'Queda de Israel e Judá (~853-586 a.C.)', chapters: 25, testament: 'old', tags: ['exílio', 'profetas', 'julgamento'] },
    { id: '1chronicles', name: '1 Crônicas', chronologicalOrder: 12, traditionalOrder: 13, period: 'Reino Unido', periodDescription: 'Genealogias e reinado de Davi', chapters: 29, testament: 'old', tags: ['genealogia', 'Davi', 'templo'] },
    { id: '2chronicles', name: '2 Crônicas', chronologicalOrder: 19, traditionalOrder: 14, period: 'Reino Dividido', periodDescription: 'Reis de Judá até o exílio', chapters: 36, testament: 'old', tags: ['reis', 'templo', 'exílio'] },
    { id: 'ezra', name: 'Esdras', chronologicalOrder: 36, traditionalOrder: 15, period: 'Pós-Exílio', periodDescription: 'Retorno e reconstrução do templo (~538-458 a.C.)', chapters: 10, testament: 'old', tags: ['retorno', 'templo', 'reforma'] },
    { id: 'nehemiah', name: 'Neemias', chronologicalOrder: 38, traditionalOrder: 16, period: 'Pós-Exílio', periodDescription: 'Reconstrução dos muros de Jerusalém (~445 a.C.)', chapters: 13, testament: 'old', tags: ['muros', 'liderança', 'reforma'] },
    { id: 'esther', name: 'Ester', chronologicalOrder: 37, traditionalOrder: 17, period: 'Pós-Exílio', periodDescription: 'Proteção divina na Pérsia (~483-473 a.C.)', chapters: 10, testament: 'old', tags: ['providência', 'coragem', 'Purim'] },
    // ─── POÉTICOS / SAPIENCIAIS ─────────────────────────────
    { id: 'job', name: 'Jó', chronologicalOrder: 2, traditionalOrder: 18, period: 'Era Patriarcal', periodDescription: 'Sofrimento e soberania de Deus', chapters: 42, testament: 'old', tags: ['sabedoria', 'sofrimento', 'fé'] },
    { id: 'psalms', name: 'Salmos', chronologicalOrder: 13, traditionalOrder: 19, period: 'Reino Unido', periodDescription: 'Cânticos e orações — principalmente de Davi', chapters: 150, testament: 'old', tags: ['louvor', 'oração', 'sabedoria'] },
    { id: 'proverbs', name: 'Provérbios', chronologicalOrder: 15, traditionalOrder: 20, period: 'Reino Unido', periodDescription: 'Sabedoria prática — principalmente de Salomão', chapters: 31, testament: 'old', tags: ['sabedoria', 'instrução'] },
    { id: 'ecclesiastes', name: 'Eclesiastes', chronologicalOrder: 16, traditionalOrder: 21, period: 'Reino Unido', periodDescription: 'Reflexões sobre o sentido da vida — Salomão', chapters: 12, testament: 'old', tags: ['sabedoria', 'vaidade', 'propósito'] },
    { id: 'songofsolomon', name: 'Cântico dos Cânticos', chronologicalOrder: 14, traditionalOrder: 22, period: 'Reino Unido', periodDescription: 'Poema de amor — Salomão (~960 a.C.)', chapters: 8, testament: 'old', tags: ['amor', 'casamento', 'poesia'] },
    // ─── PROFETAS MAIORES ───────────────────────────────────
    { id: 'isaiah', name: 'Isaías', chronologicalOrder: 25, traditionalOrder: 23, period: 'Reino Dividido', periodDescription: 'Profecia messiânica e julgamento (~740-680 a.C.)', chapters: 66, testament: 'old', tags: ['messias', 'julgamento', 'restauração'] },
    { id: 'jeremiah', name: 'Jeremias', chronologicalOrder: 30, traditionalOrder: 24, period: 'Reino Dividido', periodDescription: 'Chamado ao arrependimento antes do exílio (~627-585 a.C.)', chapters: 52, testament: 'old', tags: ['arrependimento', 'exílio', 'nova aliança'] },
    { id: 'lamentations', name: 'Lamentações', chronologicalOrder: 31, traditionalOrder: 25, period: 'Exílio', periodDescription: 'Lamento pela destruição de Jerusalém (~586 a.C.)', chapters: 5, testament: 'old', tags: ['lamento', 'destruição', 'esperança'] },
    { id: 'ezekiel', name: 'Ezequiel', chronologicalOrder: 32, traditionalOrder: 26, period: 'Exílio', periodDescription: 'Visões proféticas no exílio (~593-571 a.C.)', chapters: 48, testament: 'old', tags: ['visões', 'exílio', 'restauração'] },
    { id: 'daniel', name: 'Daniel', chronologicalOrder: 33, traditionalOrder: 27, period: 'Exílio', periodDescription: 'Fé no exílio e profecias (~605-535 a.C.)', chapters: 12, testament: 'old', tags: ['profecia', 'fé', 'reinos'] },
    // ─── PROFETAS MENORES ───────────────────────────────────
    { id: 'hosea', name: 'Oséias', chronologicalOrder: 24, traditionalOrder: 28, period: 'Reino Dividido', periodDescription: 'Amor fiel de Deus a Israel infiel (~750 a.C.)', chapters: 14, testament: 'old', tags: ['amor', 'infidelidade', 'restauração'] },
    { id: 'joel', name: 'Joel', chronologicalOrder: 21, traditionalOrder: 29, period: 'Reino Dividido', periodDescription: 'Dia do Senhor e derramamento do Espírito (~835 a.C.)', chapters: 3, testament: 'old', tags: ['dia do Senhor', 'arrependimento'] },
    { id: 'amos', name: 'Amós', chronologicalOrder: 23, traditionalOrder: 30, period: 'Reino Dividido', periodDescription: 'Justiça social e julgamento (~755 a.C.)', chapters: 9, testament: 'old', tags: ['justiça', 'julgamento'] },
    { id: 'obadiah', name: 'Obadias', chronologicalOrder: 20, traditionalOrder: 31, period: 'Reino Dividido', periodDescription: 'Julgamento contra Edom (~845 a.C.)', chapters: 1, testament: 'old', tags: ['Edom', 'julgamento'] },
    { id: 'jonah', name: 'Jonas', chronologicalOrder: 22, traditionalOrder: 32, period: 'Reino Dividido', periodDescription: 'Misericórdia de Deus a Nínive (~760 a.C.)', chapters: 4, testament: 'old', tags: ['misericórdia', 'obediência', 'missão'] },
    { id: 'micah', name: 'Miquéias', chronologicalOrder: 26, traditionalOrder: 33, period: 'Reino Dividido', periodDescription: 'Justiça e misericórdia (~735-700 a.C.)', chapters: 7, testament: 'old', tags: ['justiça', 'messias', 'Belém'] },
    { id: 'nahum', name: 'Naum', chronologicalOrder: 27, traditionalOrder: 34, period: 'Reino Dividido', periodDescription: 'Queda de Nínive (~663-612 a.C.)', chapters: 3, testament: 'old', tags: ['Nínive', 'julgamento'] },
    { id: 'habakkuk', name: 'Habacuque', chronologicalOrder: 29, traditionalOrder: 35, period: 'Reino Dividido', periodDescription: 'O justo viverá pela fé (~609 a.C.)', chapters: 3, testament: 'old', tags: ['fé', 'justiça divina'] },
    { id: 'zephaniah', name: 'Sofonias', chronologicalOrder: 28, traditionalOrder: 36, period: 'Reino Dividido', periodDescription: 'Dia do Senhor e restauração (~630 a.C.)', chapters: 3, testament: 'old', tags: ['dia do Senhor', 'restauração'] },
    { id: 'haggai', name: 'Ageu', chronologicalOrder: 34, traditionalOrder: 37, period: 'Pós-Exílio', periodDescription: 'Reconstrução do templo (~520 a.C.)', chapters: 2, testament: 'old', tags: ['templo', 'prioridades'] },
    { id: 'zechariah', name: 'Zacarias', chronologicalOrder: 35, traditionalOrder: 38, period: 'Pós-Exílio', periodDescription: 'Visões messiânicas (~520-480 a.C.)', chapters: 14, testament: 'old', tags: ['messias', 'visões', 'restauração'] },
    { id: 'malachi', name: 'Malaquias', chronologicalOrder: 39, traditionalOrder: 39, period: 'Pós-Exílio', periodDescription: 'Último profeta — chamado à fidelidade (~430 a.C.)', chapters: 4, testament: 'old', tags: ['fidelidade', 'dízimo', 'messias'] },
    // ─── EVANGELHOS ──────────────────────────────────────────
    { id: 'matthew', name: 'Mateus', chronologicalOrder: 40, traditionalOrder: 40, period: 'Vida de Cristo', periodDescription: 'Jesus como Rei — Evangelho para os judeus', chapters: 28, testament: 'new', tags: ['evangelho', 'jesus', 'reino'] },
    { id: 'mark', name: 'Marcos', chronologicalOrder: 41, traditionalOrder: 41, period: 'Vida de Cristo', periodDescription: 'Jesus como Servo — Evangelho da ação', chapters: 16, testament: 'new', tags: ['evangelho', 'jesus', 'servo'] },
    { id: 'luke', name: 'Lucas', chronologicalOrder: 42, traditionalOrder: 42, period: 'Vida de Cristo', periodDescription: 'Jesus como Filho do Homem — para todos', chapters: 24, testament: 'new', tags: ['evangelho', 'jesus', 'humanidade'] },
    { id: 'john', name: 'João', chronologicalOrder: 43, traditionalOrder: 43, period: 'Vida de Cristo', periodDescription: 'Jesus como Filho de Deus — espiritual', chapters: 21, testament: 'new', tags: ['evangelho', 'jesus', 'divindade'] },
    // ─── HISTÓRICO NT ───────────────────────────────────────
    { id: 'acts', name: 'Atos', chronologicalOrder: 44, traditionalOrder: 44, period: 'Igreja Primitiva', periodDescription: 'Nascimento e expansão da Igreja (~30-62 d.C.)', chapters: 28, testament: 'new', tags: ['igreja', 'espírito santo', 'missão'] },
    // ─── CARTAS PAULINAS ────────────────────────────────────
    { id: 'romans', name: 'Romanos', chronologicalOrder: 51, traditionalOrder: 45, period: 'Epístolas Paulinas', periodDescription: 'Justificação pela fé (~57 d.C.)', chapters: 16, testament: 'new', tags: ['justificação', 'fé', 'graça'] },
    { id: '1corinthians', name: '1 Coríntios', chronologicalOrder: 49, traditionalOrder: 46, period: 'Epístolas Paulinas', periodDescription: 'Correção e unidade na igreja (~55 d.C.)', chapters: 16, testament: 'new', tags: ['igreja', 'unidade', 'amor'] },
    { id: '2corinthians', name: '2 Coríntios', chronologicalOrder: 50, traditionalOrder: 47, period: 'Epístolas Paulinas', periodDescription: 'Ministério e sofrimento apostólico (~56 d.C.)', chapters: 13, testament: 'new', tags: ['ministério', 'sofrimento', 'graça'] },
    { id: 'galatians', name: 'Gálatas', chronologicalOrder: 46, traditionalOrder: 48, period: 'Epístolas Paulinas', periodDescription: 'Liberdade em Cristo (~49 d.C.)', chapters: 6, testament: 'new', tags: ['liberdade', 'graça', 'lei'] },
    { id: 'ephesians', name: 'Efésios', chronologicalOrder: 54, traditionalOrder: 49, period: 'Epístolas Paulinas', periodDescription: 'A Igreja como corpo de Cristo (~60 d.C.)', chapters: 6, testament: 'new', tags: ['igreja', 'unidade', 'armadura'] },
    { id: 'philippians', name: 'Filipenses', chronologicalOrder: 53, traditionalOrder: 50, period: 'Epístolas Paulinas', periodDescription: 'Alegria em Cristo (~61 d.C.)', chapters: 4, testament: 'new', tags: ['alegria', 'contentamento'] },
    { id: 'colossians', name: 'Colossenses', chronologicalOrder: 52, traditionalOrder: 51, period: 'Epístolas Paulinas', periodDescription: 'Supremacia de Cristo (~60 d.C.)', chapters: 4, testament: 'new', tags: ['Cristo', 'supremacia'] },
    { id: '1thessalonians', name: '1 Tessalonicenses', chronologicalOrder: 47, traditionalOrder: 52, period: 'Epístolas Paulinas', periodDescription: 'Volta de Cristo e santificação (~51 d.C.)', chapters: 5, testament: 'new', tags: ['volta de Cristo', 'santificação'] },
    { id: '2thessalonians', name: '2 Tessalonicenses', chronologicalOrder: 48, traditionalOrder: 53, period: 'Epístolas Paulinas', periodDescription: 'Dia do Senhor e perseverança (~51 d.C.)', chapters: 3, testament: 'new', tags: ['dia do Senhor', 'perseverança'] },
    { id: '1timothy', name: '1 Timóteo', chronologicalOrder: 56, traditionalOrder: 54, period: 'Epístolas Paulinas', periodDescription: 'Liderança e doutrina na igreja (~64 d.C.)', chapters: 6, testament: 'new', tags: ['liderança', 'doutrina'] },
    { id: '2timothy', name: '2 Timóteo', chronologicalOrder: 60, traditionalOrder: 55, period: 'Epístolas Paulinas', periodDescription: 'Última carta de Paulo (~67 d.C.)', chapters: 4, testament: 'new', tags: ['perseverança', 'fidelidade'] },
    { id: 'titus', name: 'Tito', chronologicalOrder: 57, traditionalOrder: 56, period: 'Epístolas Paulinas', periodDescription: 'Ordem na igreja em Creta (~65 d.C.)', chapters: 3, testament: 'new', tags: ['liderança', 'boas obras'] },
    { id: 'philemon', name: 'Filemom', chronologicalOrder: 55, traditionalOrder: 57, period: 'Epístolas Paulinas', periodDescription: 'Reconciliação e perdão (~60 d.C.)', chapters: 1, testament: 'new', tags: ['perdão', 'reconciliação'] },
    // ─── CARTAS GERAIS ──────────────────────────────────────
    { id: 'hebrews', name: 'Hebreus', chronologicalOrder: 61, traditionalOrder: 58, period: 'Epístolas Gerais', periodDescription: 'Superioridade de Cristo (~68 d.C.)', chapters: 13, testament: 'new', tags: ['Cristo', 'fé', 'nova aliança'] },
    { id: 'james', name: 'Tiago', chronologicalOrder: 45, traditionalOrder: 59, period: 'Epístolas Gerais', periodDescription: 'Fé prática e obras (~45 d.C.)', chapters: 5, testament: 'new', tags: ['fé', 'obras', 'sabedoria'] },
    { id: '1peter', name: '1 Pedro', chronologicalOrder: 58, traditionalOrder: 60, period: 'Epístolas Gerais', periodDescription: 'Esperança no sofrimento (~64 d.C.)', chapters: 5, testament: 'new', tags: ['sofrimento', 'esperança'] },
    { id: '2peter', name: '2 Pedro', chronologicalOrder: 59, traditionalOrder: 61, period: 'Epístolas Gerais', periodDescription: 'Falsos mestres e volta de Cristo (~67 d.C.)', chapters: 3, testament: 'new', tags: ['falsos mestres', 'volta de Cristo'] },
    { id: '1john', name: '1 João', chronologicalOrder: 63, traditionalOrder: 62, period: 'Epístolas Gerais', periodDescription: 'Amor, verdade e certeza (~90 d.C.)', chapters: 5, testament: 'new', tags: ['amor', 'verdade', 'luz'] },
    { id: '2john', name: '2 João', chronologicalOrder: 64, traditionalOrder: 63, period: 'Epístolas Gerais', periodDescription: 'Andar na verdade (~90 d.C.)', chapters: 1, testament: 'new', tags: ['verdade', 'amor'] },
    { id: '3john', name: '3 João', chronologicalOrder: 65, traditionalOrder: 64, period: 'Epístolas Gerais', periodDescription: 'Hospitalidade e fidelidade (~90 d.C.)', chapters: 1, testament: 'new', tags: ['hospitalidade', 'fidelidade'] },
    { id: 'jude', name: 'Judas', chronologicalOrder: 62, traditionalOrder: 65, period: 'Epístolas Gerais', periodDescription: 'Contender pela fé (~68 d.C.)', chapters: 1, testament: 'new', tags: ['fé', 'apostasia'] },
    // ─── PROFÉTICO NT ───────────────────────────────────────
    { id: 'revelation', name: 'Apocalipse', chronologicalOrder: 66, traditionalOrder: 66, period: 'Profecia Final', periodDescription: 'Vitória de Cristo e nova criação (~95 d.C.)', chapters: 22, testament: 'new', tags: ['profecia', 'fim dos tempos', 'vitória'] },
];

/** Total de capítulos na Bíblia */
export const TOTAL_BIBLE_CHAPTERS = allBibleBooks.reduce((s, b) => s + b.chapters, 0); // 1189
