export interface DictionaryTerm {
    id: string;
    term: string;
    slug: string;
    shortDefinition: string;
    definition: string;
    references: string[];
    relatedTerms: string[];
    tags: string[];
}

export const dictionarySeed: DictionaryTerm[] = [
    {
        id: "1",
        term: "Aba",
        slug: "aba",
        shortDefinition: "Palavra aramaica para 'Pai'.",
        definition: "Um termo afetuoso e íntimo usado pelas crianças aramaicas para se dirigirem a seus pais, equivalente a 'Papai'. Jesus usou esta palavra para se referir a Deus, ensinando Seus discípulos sobre a intimidade com o Criador.",
        references: ["Mc 14:36", "Rm 8:15", "Gl 4:6"],
        relatedTerms: ["Deus", "Pai", "Adoção"],
        tags: ["Deus", "Intimidade"],
    },
    {
        id: "2",
        term: "Aliança",
        slug: "alianca",
        shortDefinition: "Um pacto ou acordo solene, frequentemente entre Deus e a humanidade.",
        definition: "Um compromisso formal e vinculativo. Na Bíblia, as alianças revelam o caráter de Deus e Seu plano redentor. Incluem promessas, condições e sinais divinos, como a aliança com Abraão (circuncisão) ou a Nova Aliança por meio de Cristo (comunhão e perdão).",
        references: ["Gn 9:9", "Gn 15:18", "Jr 31:31", "Lc 22:20", "Hb 8:6"],
        relatedTerms: ["Promessa", "Pacto", "Graça", "Nova Aliança"],
        tags: ["Teologia", "Promessa"],
    },
    {
        id: "3",
        term: "Graça",
        slug: "graca",
        shortDefinition: "O favor imerecido de Deus para com a humanidade.",
        definition: "A benevolência suprema, amoroso favor e misericórdia de Deus estendidos à humanidade pecadora. A graça não pode ser conquistada ou merecida, é o meio pelo qual a salvação é concedida mediante a fé em Jesus Cristo.",
        references: ["Ef 2:8-9", "Jo 1:14", "Tt 2:11", "Rm 3:24"],
        relatedTerms: ["Misericórdia", "Justificação", "Salvação"],
        tags: ["Salvação", "Deus", "Amor"],
    },
    {
        id: "4",
        term: "Justificação",
        slug: "justificacao",
        shortDefinition: "Ato legal divino de declarar um pecador justo perante Deus.",
        definition: "O ato misericordioso e legal de Deus pelo qual Ele declara justo o pecador que crê em Jesus. Isso ocorre porque a justiça perfeita de Cristo é imputada (creditada) ao crente, isentando-o da condenação final.",
        references: ["Rm 5:1", "Gl 2:16", "Tt 3:7", "Rm 4:25"],
        relatedTerms: ["Santificação", "Graça", "Fé", "Salvação"],
        tags: ["Teologia", "Salvação"],
    },
    {
        id: "5",
        term: "Redenção",
        slug: "redencao",
        shortDefinition: "Ato de libertar ou resgatar mediante o pagamento de um preço.",
        definition: "No contexto bíblico, refere-se à libertação do pecado e das suas consequências por meio do sacrifício de Jesus Cristo na cruz, que pagou o preço exigido pela justiça divina para salvar a humanidade.",
        references: ["Ef 1:7", "Cl 1:14", "Hb 9:12", "Ap 5:9"],
        relatedTerms: ["Salvação", "Sacrifício", "Graça"],
        tags: ["Salvação", "Jesus"],
    },
    {
        id: "6",
        term: "Santificação",
        slug: "santificacao",
        shortDefinition: "O processo contínuo de ser separado para Deus e transformado à imagem de Cristo.",
        definition: "A obra do Espírito Santo na vida do crente, separando-o do pecado e conduzindo-o à pureza moral e espiritual. Ao contrário da justificação (um ato único), a santificação é progressiva durante toda a vida terrena.",
        references: ["1Ts 4:3", "1Pe 1:2", "Jo 17:17", "Hb 10:14"],
        relatedTerms: ["Justificação", "Espírito Santo", "Pureza"],
        tags: ["Vida Cristã", "Espírito Santo"],
    },
    {
        id: "7",
        term: "Pecado",
        slug: "pecado",
        shortDefinition: "Transgressão da lei de Deus; errar o alvo.",
        definition: "Qualquer pensamento, palavra ou ação que não se conforma perfeitamente ao caráter moral de Deus ou transgride Sua santa lei. O pecado nos separa da comunhão com Deus e resulta em morte espiritual.",
        references: ["Rm 3:23", "Rm 6:23", "1Jo 3:4", "Tg 4:17"],
        relatedTerms: ["Queda", "Iniquidade", "Morte"],
        tags: ["Humanidade", "Leis"],
    },
    {
        id: "8",
        term: "Arrependimento",
        slug: "arrependimento",
        shortDefinition: "Mudança de mente e coração em relação ao pecado, voltando-se para Deus.",
        definition: "Uma genuína tristeza pelo pecado acompanhada do abandono desse comportamento transgressor. Envolve uma mudança profunda na direção da própria vida, reconhecendo a necessidade de perdão mediante a fé.",
        references: ["At 3:19", "Lc 13:3", "2Co 7:10", "Mt 4:17"],
        relatedTerms: ["Conversão", "Fé", "Perdão"],
        tags: ["Salvação", "Vida Cristã"],
    },
    {
        id: "9",
        term: "Esperança",
        slug: "esperanca",
        shortDefinition: "Uma expectativa confiante e baseada na fidelidade de Deus e Suas promessas.",
        definition: "Ao contrário do uso moderno que implica incerteza ou desejo, a esperança bíblica é uma convicção inabalável quanto ao futuro de glória com Deus, garantida pelo selo do Espírito Santo e a ressurreição de Cristo.",
        references: ["Hb 11:1", "Rm 8:24-25", "Tt 2:13", "1Pe 1:3"],
        relatedTerms: ["Fé", "Eternidade", "Promessa"],
        tags: ["Vida Cristã", "Promessa"],
    },
    {
        id: "10",
        term: "Misericórdia",
        slug: "misericordia",
        shortDefinition: "A compaixão de Deus que cessa o castigo merecido.",
        definition: "A bondosa resposta de Deus para aliviar a miséria, dor e sofrimento da humanidade caída. Funciona em harmonia com a graça: se graça é receber o que não merecemos (favor), misericórdia é não receber o que merecemos (castigo).",
        references: ["Ef 2:4", "Lm 3:22-23", "Tt 3:5", "Hb 4:16"],
        relatedTerms: ["Graça", "Perdão", "Compaixão", "Amor"],
        tags: ["Deus", "Compaixão"],
    }
];
