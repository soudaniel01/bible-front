import { Sermon } from '../types/bible';

const baseSermonTemplates: Partial<Sermon>[] = [
    {
        title: 'Permanecendo na Videira',
        preacher: 'Pr. Reinaldo Santos',
        series: 'Vida com Propósito',
        themeTags: ['Felicidade', 'Crescimento', 'Espiritualidade'],
        bookTags: ['João'],
        duration: 45,
        mediaType: 'youtube',
        mediaUrl: 'https://youtube.com/watch?v=example1',
        keyText: 'João 15:1–8',
        supportTexts: ['Gálatas 5:22', 'Salmos 1:1-3'],
        bigIdea: 'A nossa produtividade espiritual depende exclusivamente da nossa conexão vital com Jesus.',
        intro: 'Muitos cristãos vivem exaustos tentando produzir frutos por esforço próprio. Mas Jesus usa a metáfora da videira para nos ensinar que o segredo não é o esforço, é a permanência.',
        context: 'Jesus está no Cenáculo, em Suas últimas horas antes da cruz, preparando os discípulos para um tempo onde Ele não estaria fisicamente presente, mas estaria neles através do Espírito.',
        outline: [
            {
                heading: 'A Identidade da Videira',
                explanation: 'Jesus se identifica como a "Videira Verdadeira", em contraste com Israel que muitas vezes falhou como a vinha de Deus.',
                references: ['Isaías 5:1-7'],
                applications: ['Avalie onde você está buscando sua nutrição espiritual hoje.'],
                illustration: 'Uma lâmpada que tenta brilhar sem estar conectada à tomada.'
            },
            {
                heading: 'O Papel do Lavrador',
                explanation: 'O Pai é quem cuida da videira. Ele limpa os ramos que dão fruto para que deem mais fruto ainda.',
                references: ['Hebreus 12:6'],
                applications: ['Veja as provações não como punição, mas como poda para crescimento.'],
            }
        ],
        conclusion: 'Estar em Cristo é a única forma de viver uma vida que realmente glorifica ao Pai e produz frutos permanentes.',
        callToAction: 'Dedique 15 minutos extras de oração e leitura hoje, focando apenas em estar com Ele.',
        prayer: 'Senhor, ajuda-me a não me desligar de Ti. Que minha vida seja alimentada pela Tua seiva e que os frutos do Teu Espírito sejam visíveis em mim. Amém.',
        discussionQuestions: [
            'O que significa "permanecer" na prática do dia a dia?',
            'Quais "podas" você sente que Deus tem feito em sua vida recentemente?',
            'Como distinguir o esforço humano da dependência de Deus?'
        ],
        weekChallenge: [
            'Identificar uma distração que impede sua comunhão e removê-la.',
            'Memorizar João 15:5.',
            'Compartilhar um "fruto" de gratidão com alguém hoje.'
        ]
    },
    {
        title: 'Vencendo a Ansiedade pela Oração',
        preacher: 'Pra. Talita Soares',
        series: 'Mente Renovada',
        themeTags: ['Ansiedade', 'Paz', 'Oração'],
        bookTags: ['Filipenses'],
        duration: 38,
        mediaType: 'spotify',
        mediaUrl: 'https://open.spotify.com/episode/example2',
        keyText: 'Filipenses 4:6–7',
        supportTexts: ['1 Pedro 5:7', 'Mateus 6:25-34'],
        bigIdea: 'A paz de Deus é o guarda do nosso coração quando substituímos a preocupação pela oração de gratidão.',
        intro: 'Vivemos em uma era de sobrecarga de informação e incerteza. A ansiedade é o mal do século, mas a Bíblia oferece um antídoto milenar.',
        context: 'Paulo escreve da prisão. Mesmo em cadeias, ele fala de uma paz que excede o entendimento, provando que a paz não depende do ambiente.',
        outline: [
            {
                heading: 'O Comando: Não Andeis Ansiosos',
                explanation: 'A ansiedade divide a mente. O comando de Paulo não é um peso, mas um convite à liberdade.',
                references: ['Salmo 55:22'],
                applications: ['Identifique o "gatilho" da sua ansiedade hoje.'],
            },
            {
                heading: 'O Método: Petições com Ações de Graças',
                explanation: 'Não é apenas pedir, é agradecer enquanto pede. A gratidão muda nossa perspectiva do problema para o Provedor.',
                references: ['Colossenses 4:2'],
                applications: ['Faça uma lista de 5 coisas para agradecer antes de fazer seu próximo pedido.'],
                illustration: 'Uma criança que confia que o pai proverá o jantar, mesmo antes de vê-lo na mesa.'
            }
        ],
        conclusion: 'A paz de Deus não é a ausência de problemas, é a presença de Deus que guarda nossa mente contra o desespero.',
        callToAction: 'Sempre que um pensamento ansioso vier, responda imediatamente com uma oração curta e um agradecimento.',
        prayer: 'Pai, eu Te entrego minhas preocupações. Troco meu fardo pela Tua paz que excede todo entendimento. Guarda meu coração em Cristo Jesus. Amém.',
        discussionQuestions: [
            'Por que é tão difícil agradecer em meio à ansiedade?',
            'Qual a diferença entre preocupação legítima e ansiedade paralisante?',
            'Como a paz de Deus pode ser um "guarda" para nós?'
        ],
        weekChallenge: [
            'Praticar o "Jejum de Reclamação" por 24 horas.',
            'Escrever suas preocupações em um papel e "entregá-las" simbolicamente a Deus.',
            'Ligar para alguém e orar por ela.'
        ]
    },
    {
        title: 'Construindo uma Família sobre a Rocha',
        preacher: 'Pr. Marcos Oliveira',
        series: 'Família em Foco',
        themeTags: ['Família', 'Relacionamentos', 'Fundamentos'],
        bookTags: ['Mateus', 'Salmos'],
        duration: 50,
        mediaType: 'youtube',
        mediaUrl: 'https://youtube.com/watch?v=example3',
        keyText: 'Mateus 7:24–27',
        supportTexts: ['Salmo 127:1', 'Efésios 5:21-33'],
        bigIdea: 'A estabilidade da família não depende da ausência de tempestades, mas da solidez do fundamento onde ela é edificada.',
        intro: 'Todos querem uma família feliz, mas poucos investem no alicerce. Quando a crise vem, apenas o que está na Rocha subsiste.',
        context: 'Conclusão do Sermão do Monte. Jesus encerra Seus ensinos práticos chamando os ouvintes à obediência, não apenas à audição.',
        outline: [
            {
                heading: 'Ouvir e Praticar',
                explanation: 'A diferença entre a casa que cai e a que fica de pé é a prática da Palavra de Deus no cotidiano familiar.',
                references: ['Tiago 1:22'],
                applications: ['Qual ensino de Jesus sua família mais precisa colocar em prática hoje?'],
            },
            {
                heading: 'A Inevitabilidade das Tempestades',
                explanation: 'Jesus diz que a chuva cai sobre ambos. Ser cristão não impede problemas, mas garante o suporte.',
                references: ['João 16:33'],
                applications: ['Prepare seu alicerce hoje para que a tempestade de amanhã não te surpreenda.'],
                illustration: 'Dois construtores: um escolhe a conveniência da areia, o outro o sacrifício de cavar até a rocha.'
            }
        ],
        conclusion: 'Uma família firmada em Cristo é inabalável porque sua força não vem de si mesma, mas da Rocha Eterna.',
        callToAction: 'Reúna sua família hoje para um momento de leitura bíblica e oração conjunta.',
        prayer: 'Senhor, edifica a nossa casa. Que cada decisão nossa seja baseada em Tua Palavra. Seja Tu o centro do nosso lar. Amém.',
        discussionQuestions: [
            'Quais são as "areias" modernas onde famílias tentam se firmar?',
            'Como podemos cavar mais fundo na Palavra em família?',
            'Como a obediência a Cristo resolve conflitos familiares?'
        ],
        weekChallenge: [
            'Ter uma refeição sem eletrônicos com a família.',
            'Pedir perdão a um membro da família por algo específico.',
            'Fazer um culto doméstico de 15 minutos.'
        ]
    }
];

export const sampleSermons: Sermon[] = [];

// Helper to generate 100 sermons
for (let i = 0; i < 100; i++) {
    const template = baseSermonTemplates[i % baseSermonTemplates.length];
    const id = `sermon-${i + 1}`;

    sampleSermons.push({
        id,
        title: i < 3 ? template.title! : `${template.title} - Volume ${Math.floor(i / 3) + 1}`,
        preacher: template.preacher,
        series: template.series,
        themeTags: template.themeTags || [],
        bookTags: template.bookTags || [],
        duration: template.duration || 40,
        mediaType: template.mediaType as any || 'youtube',
        mediaUrl: template.mediaUrl || '',
        thumbnailUrl: `https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&q=80&w=400`,
        createdAt: new Date(2025, 11, 31 - i).toISOString(),

        keyText: template.keyText!,
        supportTexts: template.supportTexts || [],
        bigIdea: template.bigIdea!,
        intro: template.intro!,
        context: template.context!,
        outline: template.outline || [],
        conclusion: template.conclusion!,
        callToAction: template.callToAction!,
        prayer: template.prayer!,

        discussionQuestions: template.discussionQuestions || [],
        weekChallenge: template.weekChallenge || [],
        isSaved: false,
    });
}
