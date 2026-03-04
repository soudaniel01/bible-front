/**
 * Dados de leitura cronológica da Bíblia
 * 
 * Cada entrada representa uma "seção" de leitura cronológica,
 * contendo o livro, os capítulos, e a ordem global na sequência cronológica.
 * 
 * Baseado no Plano de Leitura Cronológica da Bíblia,
 * que intercala livros e capítulos para refletir a ordem histórica dos eventos.
 */

export interface ChronologicalReading {
    /** Ordem global na sequência cronológica */
    order: number;
    /** ID do livro (corresponde ao BibleBook.id) */
    bookId: string;
    /** Nome do livro */
    bookName: string;
    /** Capítulos incluídos nesta seção */
    chapters: number[];
    /** Período histórico */
    period: string;
    /** Descrição curta do contexto */
    context: string;
    /** Estimativa de data (a.C. / d.C.) */
    dateEstimate: string;
}

/**
 * Lista completa de leituras cronológicas da Bíblia.
 * Cada item representa um bloco de capítulos a ser lido em sequência.
 * Os capítulos intercalam livros diferentes quando os eventos são paralelos.
 */
export const chronologicalReadings: ChronologicalReading[] = [
    // ─── CRIAÇÃO E PATRIARCAS ───────────────────────────────
    { order: 1, bookId: 'genesis', bookName: 'Gênesis', chapters: [1, 2], period: 'Criação', context: 'Criação do mundo e do homem', dateEstimate: '~4000 a.C.' },
    { order: 2, bookId: 'genesis', bookName: 'Gênesis', chapters: [3, 4, 5], period: 'Criação', context: 'A queda, Caim e Abel, genealogia', dateEstimate: '~4000 a.C.' },
    { order: 3, bookId: 'genesis', bookName: 'Gênesis', chapters: [6, 7, 8], period: 'Dilúvio', context: 'O dilúvio e a arca de Noé', dateEstimate: '~2400 a.C.' },
    { order: 4, bookId: 'genesis', bookName: 'Gênesis', chapters: [9, 10, 11], period: 'Pós-Dilúvio', context: 'Aliança com Noé, Torre de Babel', dateEstimate: '~2200 a.C.' },
    { order: 5, bookId: 'genesis', bookName: 'Gênesis', chapters: [12, 13, 14], period: 'Patriarcas', context: 'Chamado de Abraão', dateEstimate: '~2091 a.C.' },
    { order: 6, bookId: 'genesis', bookName: 'Gênesis', chapters: [15, 16, 17], period: 'Patriarcas', context: 'Aliança com Abraão, Agar e Ismael', dateEstimate: '~2081 a.C.' },
    { order: 7, bookId: 'genesis', bookName: 'Gênesis', chapters: [18, 19], period: 'Patriarcas', context: 'Sodoma e Gomorra', dateEstimate: '~2067 a.C.' },
    { order: 8, bookId: 'genesis', bookName: 'Gênesis', chapters: [20, 21], period: 'Patriarcas', context: 'Nascimento de Isaque', dateEstimate: '~2066 a.C.' },
    { order: 9, bookId: 'job', bookName: 'Jó', chapters: [1, 2, 3, 4, 5], period: 'Era Patriarcal', context: 'Sofrimento de Jó — diálogos iniciais', dateEstimate: '~2000 a.C.' },
    { order: 10, bookId: 'job', bookName: 'Jó', chapters: [6, 7, 8, 9, 10], period: 'Era Patriarcal', context: 'Jó responde aos amigos', dateEstimate: '~2000 a.C.' },
    { order: 11, bookId: 'job', bookName: 'Jó', chapters: [11, 12, 13, 14], period: 'Era Patriarcal', context: 'Segundo ciclo de diálogos', dateEstimate: '~2000 a.C.' },
    { order: 12, bookId: 'job', bookName: 'Jó', chapters: [15, 16, 17, 18, 19, 20, 21], period: 'Era Patriarcal', context: 'Debates sobre justiça divina', dateEstimate: '~2000 a.C.' },
    { order: 13, bookId: 'job', bookName: 'Jó', chapters: [22, 23, 24, 25, 26, 27, 28], period: 'Era Patriarcal', context: 'Terceiro ciclo e hino à sabedoria', dateEstimate: '~2000 a.C.' },
    { order: 14, bookId: 'job', bookName: 'Jó', chapters: [29, 30, 31], period: 'Era Patriarcal', context: 'Defesa final de Jó', dateEstimate: '~2000 a.C.' },
    { order: 15, bookId: 'job', bookName: 'Jó', chapters: [32, 33, 34, 35, 36, 37], period: 'Era Patriarcal', context: 'Discurso de Eliú', dateEstimate: '~2000 a.C.' },
    { order: 16, bookId: 'job', bookName: 'Jó', chapters: [38, 39, 40, 41, 42], period: 'Era Patriarcal', context: 'Deus responde a Jó — restauração', dateEstimate: '~2000 a.C.' },
    { order: 17, bookId: 'genesis', bookName: 'Gênesis', chapters: [22, 23, 24], period: 'Patriarcas', context: 'Sacrifício de Isaque, morte de Sara', dateEstimate: '~2054 a.C.' },
    { order: 18, bookId: 'genesis', bookName: 'Gênesis', chapters: [25, 26, 27], period: 'Patriarcas', context: 'Esaú e Jacó, bênção de Isaque', dateEstimate: '~2006 a.C.' },
    { order: 19, bookId: 'genesis', bookName: 'Gênesis', chapters: [28, 29, 30, 31], period: 'Patriarcas', context: 'Jacó em Harã, esposas e filhos', dateEstimate: '~1929 a.C.' },
    { order: 20, bookId: 'genesis', bookName: 'Gênesis', chapters: [32, 33, 34, 35, 36], period: 'Patriarcas', context: 'Jacó luta com Deus, torna-se Israel', dateEstimate: '~1906 a.C.' },
    { order: 21, bookId: 'genesis', bookName: 'Gênesis', chapters: [37, 38, 39, 40], period: 'José no Egito', context: 'José vendido, casa de Potifar, prisão', dateEstimate: '~1898 a.C.' },
    { order: 22, bookId: 'genesis', bookName: 'Gênesis', chapters: [41, 42, 43, 44, 45], period: 'José no Egito', context: 'José governa o Egito, reencontro', dateEstimate: '~1885 a.C.' },
    { order: 23, bookId: 'genesis', bookName: 'Gênesis', chapters: [46, 47, 48, 49, 50], period: 'José no Egito', context: 'Israel no Egito, bênçãos e morte de Jacó', dateEstimate: '~1876 a.C.' },

    // ─── ÊXODO E CONQUISTA ──────────────────────────────────
    { order: 24, bookId: 'exodus', bookName: 'Êxodo', chapters: [1, 2, 3, 4], period: 'Êxodo', context: 'Escravidão, nascimento e chamado de Moisés', dateEstimate: '~1526 a.C.' },
    { order: 25, bookId: 'exodus', bookName: 'Êxodo', chapters: [5, 6, 7, 8, 9, 10, 11], period: 'Êxodo', context: 'As pragas do Egito', dateEstimate: '~1446 a.C.' },
    { order: 26, bookId: 'exodus', bookName: 'Êxodo', chapters: [12, 13, 14, 15], period: 'Êxodo', context: 'Páscoa, travessia do Mar Vermelho', dateEstimate: '~1446 a.C.' },
    { order: 27, bookId: 'exodus', bookName: 'Êxodo', chapters: [16, 17, 18], period: 'Deserto', context: 'Maná, água da rocha, Jetro', dateEstimate: '~1446 a.C.' },
    { order: 28, bookId: 'exodus', bookName: 'Êxodo', chapters: [19, 20, 21, 22, 23, 24], period: 'Monte Sinai', context: 'Os Dez Mandamentos e leis civis', dateEstimate: '~1446 a.C.' },
    { order: 29, bookId: 'exodus', bookName: 'Êxodo', chapters: [25, 26, 27, 28, 29, 30, 31], period: 'Monte Sinai', context: 'Instruções do tabernáculo', dateEstimate: '~1446 a.C.' },
    { order: 30, bookId: 'exodus', bookName: 'Êxodo', chapters: [32, 33, 34], period: 'Monte Sinai', context: 'Bezerro de ouro, tábuas renovadas', dateEstimate: '~1446 a.C.' },
    { order: 31, bookId: 'exodus', bookName: 'Êxodo', chapters: [35, 36, 37, 38, 39, 40], period: 'Monte Sinai', context: 'Construção do tabernáculo', dateEstimate: '~1445 a.C.' },
    { order: 32, bookId: 'leviticus', bookName: 'Levítico', chapters: [1, 2, 3, 4, 5, 6, 7], period: 'Monte Sinai', context: 'Leis dos sacrifícios', dateEstimate: '~1445 a.C.' },
    { order: 33, bookId: 'leviticus', bookName: 'Levítico', chapters: [8, 9, 10], period: 'Monte Sinai', context: 'Consagração sacerdotal, Nadabe e Abiú', dateEstimate: '~1445 a.C.' },
    { order: 34, bookId: 'leviticus', bookName: 'Levítico', chapters: [11, 12, 13, 14, 15], period: 'Monte Sinai', context: 'Leis de pureza ritual', dateEstimate: '~1445 a.C.' },
    { order: 35, bookId: 'leviticus', bookName: 'Levítico', chapters: [16, 17, 18, 19, 20], period: 'Monte Sinai', context: 'Dia da Expiação, leis de santidade', dateEstimate: '~1445 a.C.' },
    { order: 36, bookId: 'leviticus', bookName: 'Levítico', chapters: [21, 22, 23, 24, 25, 26, 27], period: 'Monte Sinai', context: 'Festas, bênçãos e maldições', dateEstimate: '~1445 a.C.' },
    { order: 37, bookId: 'numbers', bookName: 'Números', chapters: [1, 2, 3, 4], period: 'Deserto', context: 'Primeiro censo, organização das tribos', dateEstimate: '~1445 a.C.' },
    { order: 38, bookId: 'numbers', bookName: 'Números', chapters: [5, 6, 7, 8], period: 'Deserto', context: 'Leis de pureza, bênção sacerdotal', dateEstimate: '~1445 a.C.' },
    { order: 39, bookId: 'numbers', bookName: 'Números', chapters: [9, 10, 11, 12], period: 'Deserto', context: 'Partida do Sinai, murmurações', dateEstimate: '~1445 a.C.' },
    { order: 40, bookId: 'numbers', bookName: 'Números', chapters: [13, 14], period: 'Deserto', context: 'Espias em Canaã, rebelião do povo', dateEstimate: '~1444 a.C.' },
    { order: 41, bookId: 'numbers', bookName: 'Números', chapters: [15, 16, 17, 18, 19, 20], period: 'Deserto', context: 'Rebelião de Corá, morte de Miriã', dateEstimate: '~1407 a.C.' },
    { order: 42, bookId: 'numbers', bookName: 'Números', chapters: [21, 22, 23, 24, 25], period: 'Deserto', context: 'Serpente de bronze, Balaão', dateEstimate: '~1407 a.C.' },
    { order: 43, bookId: 'numbers', bookName: 'Números', chapters: [26, 27, 28, 29, 30], period: 'Deserto', context: 'Segundo censo, sucessor de Moisés', dateEstimate: '~1407 a.C.' },
    { order: 44, bookId: 'numbers', bookName: 'Números', chapters: [31, 32, 33, 34, 35, 36], period: 'Deserto', context: 'Divisão da terra, cidades de refúgio', dateEstimate: '~1407 a.C.' },
    { order: 45, bookId: 'deuteronomy', bookName: 'Deuteronômio', chapters: [1, 2, 3, 4], period: 'Planícies de Moabe', context: 'Revisão da história, exortação', dateEstimate: '~1406 a.C.' },
    { order: 46, bookId: 'deuteronomy', bookName: 'Deuteronômio', chapters: [5, 6, 7, 8, 9, 10, 11], period: 'Planícies de Moabe', context: 'Repetição da Lei, Grande Mandamento', dateEstimate: '~1406 a.C.' },
    { order: 47, bookId: 'deuteronomy', bookName: 'Deuteronômio', chapters: [12, 13, 14, 15, 16], period: 'Planícies de Moabe', context: 'Leis de adoração e festas', dateEstimate: '~1406 a.C.' },
    { order: 48, bookId: 'deuteronomy', bookName: 'Deuteronômio', chapters: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26], period: 'Planícies de Moabe', context: 'Leis sobre reis, profetas, justiça', dateEstimate: '~1406 a.C.' },
    { order: 49, bookId: 'deuteronomy', bookName: 'Deuteronômio', chapters: [27, 28, 29, 30], period: 'Planícies de Moabe', context: 'Bênçãos e maldições da aliança', dateEstimate: '~1406 a.C.' },
    { order: 50, bookId: 'deuteronomy', bookName: 'Deuteronômio', chapters: [31, 32, 33, 34], period: 'Planícies de Moabe', context: 'Cântico de Moisés, morte de Moisés', dateEstimate: '~1406 a.C.' },

    // ─── CONQUISTA DA TERRA ─────────────────────────────────
    { order: 51, bookId: 'joshua', bookName: 'Josué', chapters: [1, 2, 3, 4, 5, 6], period: 'Conquista', context: 'Travessia do Jordão, queda de Jericó', dateEstimate: '~1406 a.C.' },
    { order: 52, bookId: 'joshua', bookName: 'Josué', chapters: [7, 8, 9, 10, 11, 12], period: 'Conquista', context: 'Pecado de Acã, conquistas no sul e norte', dateEstimate: '~1405 a.C.' },
    { order: 53, bookId: 'joshua', bookName: 'Josué', chapters: [13, 14, 15, 16, 17, 18, 19], period: 'Conquista', context: 'Divisão da terra entre as tribos', dateEstimate: '~1400 a.C.' },
    { order: 54, bookId: 'joshua', bookName: 'Josué', chapters: [20, 21, 22, 23, 24], period: 'Conquista', context: 'Cidades de refúgio, despedida de Josué', dateEstimate: '~1375 a.C.' },

    // ─── JUÍZES ─────────────────────────────────────────────
    { order: 55, bookId: 'judges', bookName: 'Juízes', chapters: [1, 2, 3], period: 'Juízes', context: 'Conquista incompleta, primeiros juízes', dateEstimate: '~1375 a.C.' },
    { order: 56, bookId: 'judges', bookName: 'Juízes', chapters: [4, 5], period: 'Juízes', context: 'Débora e Baraque', dateEstimate: '~1209 a.C.' },
    { order: 57, bookId: 'judges', bookName: 'Juízes', chapters: [6, 7, 8], period: 'Juízes', context: 'Gideão', dateEstimate: '~1162 a.C.' },
    { order: 58, bookId: 'judges', bookName: 'Juízes', chapters: [9, 10, 11, 12], period: 'Juízes', context: 'Abimeleque, Jefté', dateEstimate: '~1120 a.C.' },
    { order: 59, bookId: 'judges', bookName: 'Juízes', chapters: [13, 14, 15, 16], period: 'Juízes', context: 'Sansão', dateEstimate: '~1075 a.C.' },
    { order: 60, bookId: 'judges', bookName: 'Juízes', chapters: [17, 18, 19, 20, 21], period: 'Juízes', context: 'Decadência moral de Israel', dateEstimate: '~1050 a.C.' },

    // ─── RUTE (durante o período dos Juízes) ────────────────
    { order: 61, bookId: 'ruth', bookName: 'Rute', chapters: [1, 2, 3, 4], period: 'Juízes', context: 'Rute e Boaz — redenção e linhagem de Davi', dateEstimate: '~1100 a.C.' },

    // ─── REINO UNIDO ────────────────────────────────────────
    // Salmos são intercalados com a vida de Davi
    { order: 62, bookId: 'psalms', bookName: 'Salmos', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9], period: 'Reino Unido', context: 'Salmos de Davi — justiça e louvor', dateEstimate: '~1000 a.C.' },
    { order: 63, bookId: 'psalms', bookName: 'Salmos', chapters: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], period: 'Reino Unido', context: 'Salmos de Davi — confiança e proteção', dateEstimate: '~1000 a.C.' },
    { order: 64, bookId: 'psalms', bookName: 'Salmos', chapters: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30], period: 'Reino Unido', context: 'Salmos messiânicos e de confiança', dateEstimate: '~1000 a.C.' },
    { order: 65, bookId: 'psalms', bookName: 'Salmos', chapters: [31, 32, 33, 34, 35, 36, 37, 38, 39, 40], period: 'Reino Unido', context: 'Salmos de Davi — angústia e esperança', dateEstimate: '~1000 a.C.' },
    { order: 66, bookId: 'psalms', bookName: 'Salmos', chapters: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50], period: 'Reino Unido', context: 'Salmos dos filhos de Corá', dateEstimate: '~1000 a.C.' },
    { order: 67, bookId: 'psalms', bookName: 'Salmos', chapters: [51, 52, 53, 54, 55, 56, 57, 58, 59, 60], period: 'Reino Unido', context: 'Salmos de Davi — arrependimento (Bate-Seba)', dateEstimate: '~970 a.C.' },
    { order: 68, bookId: 'psalms', bookName: 'Salmos', chapters: [61, 62, 63, 64, 65, 66, 67, 68, 69, 70], period: 'Reino Unido', context: 'Salmos de Davi — clamor e louvor', dateEstimate: '~970 a.C.' },
    { order: 69, bookId: 'psalms', bookName: 'Salmos', chapters: [71, 72, 73, 74, 75, 76, 77, 78, 79, 80], period: 'Reino Unido', context: 'Salmos de Salomão e Asafe', dateEstimate: '~960 a.C.' },
    { order: 70, bookId: 'psalms', bookName: 'Salmos', chapters: [81, 82, 83, 84, 85, 86, 87, 88, 89, 90], period: 'Reino Unido', context: 'Salmos de adoração e Moisés (Sl 90)', dateEstimate: '~960 a.C.' },
    { order: 71, bookId: 'psalms', bookName: 'Salmos', chapters: [91, 92, 93, 94, 95, 96, 97, 98, 99, 100], period: 'Reino Unido', context: 'Salmos de louvor e reinado de Deus', dateEstimate: '~960 a.C.' },
    { order: 72, bookId: 'psalms', bookName: 'Salmos', chapters: [101, 102, 103, 104, 105, 106, 107, 108, 109, 110], period: 'Reino Unido', context: 'Salmos de louvor e messiânicos', dateEstimate: '~960 a.C.' },
    { order: 73, bookId: 'psalms', bookName: 'Salmos', chapters: [111, 112, 113, 114, 115, 116, 117, 118, 119], period: 'Variados', context: 'Salmos Hallel e Salmo 119 (a Lei)', dateEstimate: 'Vários' },
    { order: 74, bookId: 'psalms', bookName: 'Salmos', chapters: [120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134], period: 'Variados', context: 'Cânticos de romagem (peregrinação)', dateEstimate: 'Vários' },
    { order: 75, bookId: 'psalms', bookName: 'Salmos', chapters: [135, 136, 137, 138, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150], period: 'Variados', context: 'Salmos de louvor final — Aleluia!', dateEstimate: 'Vários' },

    // ─── PROVÉRBIOS (Sabedoria de Salomão) ──────────────────
    { order: 76, bookId: 'proverbs', bookName: 'Provérbios', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9], period: 'Reino Unido', context: 'Chamado à sabedoria', dateEstimate: '~950 a.C.' },
    { order: 77, bookId: 'proverbs', bookName: 'Provérbios', chapters: [10, 11, 12, 13, 14, 15], period: 'Reino Unido', context: 'Provérbios de Salomão — contrastes', dateEstimate: '~950 a.C.' },
    { order: 78, bookId: 'proverbs', bookName: 'Provérbios', chapters: [16, 17, 18, 19, 20, 21, 22], period: 'Reino Unido', context: 'Provérbios de Salomão — vida sábia', dateEstimate: '~950 a.C.' },
    { order: 79, bookId: 'proverbs', bookName: 'Provérbios', chapters: [23, 24, 25, 26, 27, 28, 29], period: 'Reino Unido', context: 'Palavras dos sábios e de Salomão', dateEstimate: '~950 a.C.' },
    { order: 80, bookId: 'proverbs', bookName: 'Provérbios', chapters: [30, 31], period: 'Reino Unido', context: 'Agur, Lemuel e a mulher virtuosa', dateEstimate: '~950 a.C.' },

    // ─── VIDA DE CRISTO ─────────────────────────────────────
    // Os Evangelhos são intercalados cronologicamente
    { order: 81, bookId: 'luke', bookName: 'Lucas', chapters: [1], period: 'Vida de Cristo', context: 'Anunciação a Zacarias e Maria', dateEstimate: '~5 a.C.' },
    { order: 82, bookId: 'matthew', bookName: 'Mateus', chapters: [1], period: 'Vida de Cristo', context: 'Genealogia e nascimento de Jesus', dateEstimate: '~5 a.C.' },
    { order: 83, bookId: 'luke', bookName: 'Lucas', chapters: [2], period: 'Vida de Cristo', context: 'Nascimento de Jesus, pastores, templo', dateEstimate: '~4 a.C.' },
    { order: 84, bookId: 'matthew', bookName: 'Mateus', chapters: [2], period: 'Vida de Cristo', context: 'Magos, fuga para o Egito', dateEstimate: '~4 a.C.' },
    { order: 85, bookId: 'mark', bookName: 'Marcos', chapters: [1], period: 'Vida de Cristo', context: 'João Batista, batismo e tentação de Jesus', dateEstimate: '~26 d.C.' },
    { order: 86, bookId: 'john', bookName: 'João', chapters: [1], period: 'Vida de Cristo', context: 'O Verbo, primeiros discípulos', dateEstimate: '~26 d.C.' },
    { order: 87, bookId: 'john', bookName: 'João', chapters: [2, 3, 4], period: 'Vida de Cristo', context: 'Casamento em Caná, Nicodemos, samaritana', dateEstimate: '~27 d.C.' },
    { order: 88, bookId: 'matthew', bookName: 'Mateus', chapters: [3, 4], period: 'Vida de Cristo', context: 'Batismo, tentação, início do ministério', dateEstimate: '~27 d.C.' },
    { order: 89, bookId: 'matthew', bookName: 'Mateus', chapters: [5, 6, 7], period: 'Vida de Cristo', context: 'Sermão do Monte', dateEstimate: '~28 d.C.' },
    { order: 90, bookId: 'matthew', bookName: 'Mateus', chapters: [8, 9, 10], period: 'Vida de Cristo', context: 'Milagres e envio dos doze', dateEstimate: '~28 d.C.' },
    { order: 91, bookId: 'luke', bookName: 'Lucas', chapters: [3, 4, 5, 6, 7], period: 'Vida de Cristo', context: 'Ministério na Galileia', dateEstimate: '~28 d.C.' },
    { order: 92, bookId: 'mark', bookName: 'Marcos', chapters: [2, 3, 4, 5, 6], period: 'Vida de Cristo', context: 'Controvérsias, parábolas, milagres', dateEstimate: '~28 d.C.' },
    { order: 93, bookId: 'john', bookName: 'João', chapters: [5, 6], period: 'Vida de Cristo', context: 'Cura no tanque, pão da vida', dateEstimate: '~29 d.C.' },
    { order: 94, bookId: 'matthew', bookName: 'Mateus', chapters: [11, 12, 13], period: 'Vida de Cristo', context: 'João Batista, parábolas do reino', dateEstimate: '~29 d.C.' },
    { order: 95, bookId: 'mark', bookName: 'Marcos', chapters: [7, 8, 9], period: 'Vida de Cristo', context: 'Tradição, confissão de Pedro, transfiguração', dateEstimate: '~29 d.C.' },
    { order: 96, bookId: 'matthew', bookName: 'Mateus', chapters: [14, 15, 16, 17, 18], period: 'Vida de Cristo', context: 'Alimentação dos 5000, transfiguração', dateEstimate: '~29 d.C.' },
    { order: 97, bookId: 'luke', bookName: 'Lucas', chapters: [8, 9, 10, 11], period: 'Vida de Cristo', context: 'Parábolas, envio dos setenta', dateEstimate: '~29 d.C.' },
    { order: 98, bookId: 'john', bookName: 'João', chapters: [7, 8, 9, 10], period: 'Vida de Cristo', context: 'Festa dos Tabernáculos, bom pastor', dateEstimate: '~29 d.C.' },
    { order: 99, bookId: 'luke', bookName: 'Lucas', chapters: [12, 13, 14, 15, 16, 17, 18], period: 'Vida de Cristo', context: 'Parábolas: filho pródigo, rico e Lázaro', dateEstimate: '~30 d.C.' },
    { order: 100, bookId: 'matthew', bookName: 'Mateus', chapters: [19, 20], period: 'Vida de Cristo', context: 'Ensinamentos sobre casamento, jovem rico', dateEstimate: '~30 d.C.' },
    { order: 101, bookId: 'john', bookName: 'João', chapters: [11], period: 'Vida de Cristo', context: 'Ressurreição de Lázaro', dateEstimate: '~30 d.C.' },
    { order: 102, bookId: 'mark', bookName: 'Marcos', chapters: [10, 11], period: 'Vida de Cristo', context: 'Entrada triunfal em Jerusalém', dateEstimate: '~30 d.C.' },
    { order: 103, bookId: 'matthew', bookName: 'Mateus', chapters: [21, 22, 23], period: 'Vida de Cristo', context: 'Entrada triunfal, debates no templo', dateEstimate: '~30 d.C.' },
    { order: 104, bookId: 'luke', bookName: 'Lucas', chapters: [19, 20, 21], period: 'Vida de Cristo', context: 'Zaqueu, parábola das minas, profecias', dateEstimate: '~30 d.C.' },
    { order: 105, bookId: 'john', bookName: 'João', chapters: [12, 13, 14, 15, 16, 17], period: 'Vida de Cristo', context: 'Última ceia, discurso de despedida', dateEstimate: '~30 d.C.' },
    { order: 106, bookId: 'matthew', bookName: 'Mateus', chapters: [24, 25], period: 'Vida de Cristo', context: 'Sermão profético do Monte das Oliveiras', dateEstimate: '~30 d.C.' },
    { order: 107, bookId: 'mark', bookName: 'Marcos', chapters: [12, 13, 14], period: 'Vida de Cristo', context: 'Debates, profecias, Getsêmani', dateEstimate: '~30 d.C.' },
    { order: 108, bookId: 'matthew', bookName: 'Mateus', chapters: [26, 27], period: 'Paixão de Cristo', context: 'Traição, julgamento, crucificação', dateEstimate: '~30 d.C.' },
    { order: 109, bookId: 'mark', bookName: 'Marcos', chapters: [15, 16], period: 'Paixão de Cristo', context: 'Crucificação e ressurreição', dateEstimate: '~30 d.C.' },
    { order: 110, bookId: 'luke', bookName: 'Lucas', chapters: [22, 23, 24], period: 'Paixão de Cristo', context: 'Paixão, cruz e Emaús', dateEstimate: '~30 d.C.' },
    { order: 111, bookId: 'john', bookName: 'João', chapters: [18, 19, 20, 21], period: 'Paixão de Cristo', context: 'Cruz, ressurreição, aparições', dateEstimate: '~30 d.C.' },
    { order: 112, bookId: 'matthew', bookName: 'Mateus', chapters: [28], period: 'Ressurreição', context: 'Grande Comissão', dateEstimate: '~30 d.C.' },

    // ─── IGREJA PRIMITIVA ───────────────────────────────────
    { order: 113, bookId: 'acts', bookName: 'Atos', chapters: [1, 2, 3, 4, 5, 6, 7], period: 'Igreja Primitiva', context: 'Pentecostes, comunidade, Estêvão', dateEstimate: '~30-35 d.C.' },
    { order: 114, bookId: 'acts', bookName: 'Atos', chapters: [8, 9, 10, 11, 12], period: 'Igreja Primitiva', context: 'Filipe, conversão de Paulo, Cornélio', dateEstimate: '~35-44 d.C.' },
    { order: 115, bookId: 'acts', bookName: 'Atos', chapters: [13, 14], period: 'Igreja Primitiva', context: 'Primeira viagem missionária de Paulo', dateEstimate: '~46-48 d.C.' },
    { order: 116, bookId: 'acts', bookName: 'Atos', chapters: [15, 16, 17, 18], period: 'Igreja Primitiva', context: 'Concílio de Jerusalém, segunda viagem', dateEstimate: '~49-52 d.C.' },
    { order: 117, bookId: 'acts', bookName: 'Atos', chapters: [19, 20, 21], period: 'Igreja Primitiva', context: 'Terceira viagem, Éfeso, despedida', dateEstimate: '~53-57 d.C.' },
    { order: 118, bookId: 'acts', bookName: 'Atos', chapters: [22, 23, 24, 25, 26, 27, 28], period: 'Igreja Primitiva', context: 'Prisão de Paulo, viagem a Roma', dateEstimate: '~57-62 d.C.' },

    // ─── EPÍSTOLAS PAULINAS ─────────────────────────────────
    { order: 119, bookId: 'romans', bookName: 'Romanos', chapters: [1, 2, 3, 4, 5], period: 'Epístolas Paulinas', context: 'Justificação pela fé', dateEstimate: '~57 d.C.' },
    { order: 120, bookId: 'romans', bookName: 'Romanos', chapters: [6, 7, 8], period: 'Epístolas Paulinas', context: 'Vida no Espírito, nada nos separa', dateEstimate: '~57 d.C.' },
    { order: 121, bookId: 'romans', bookName: 'Romanos', chapters: [9, 10, 11], period: 'Epístolas Paulinas', context: 'Israel e o plano de Deus', dateEstimate: '~57 d.C.' },
    { order: 122, bookId: 'romans', bookName: 'Romanos', chapters: [12, 13, 14, 15, 16], period: 'Epístolas Paulinas', context: 'Vida cristã prática, saudações', dateEstimate: '~57 d.C.' },

    // ─── PROFECIA FINAL ─────────────────────────────────────
    { order: 123, bookId: 'revelation', bookName: 'Apocalipse', chapters: [1, 2, 3], period: 'Profecia Final', context: 'Visão de Cristo, cartas às 7 igrejas', dateEstimate: '~95 d.C.' },
    { order: 124, bookId: 'revelation', bookName: 'Apocalipse', chapters: [4, 5, 6, 7], period: 'Profecia Final', context: 'Trono celestial, selos', dateEstimate: '~95 d.C.' },
    { order: 125, bookId: 'revelation', bookName: 'Apocalipse', chapters: [8, 9, 10, 11], period: 'Profecia Final', context: 'Trombetas', dateEstimate: '~95 d.C.' },
    { order: 126, bookId: 'revelation', bookName: 'Apocalipse', chapters: [12, 13, 14], period: 'Profecia Final', context: 'A mulher, o dragão e as bestas', dateEstimate: '~95 d.C.' },
    { order: 127, bookId: 'revelation', bookName: 'Apocalipse', chapters: [15, 16, 17, 18], period: 'Profecia Final', context: 'Taças da ira, queda de Babilônia', dateEstimate: '~95 d.C.' },
    { order: 128, bookId: 'revelation', bookName: 'Apocalipse', chapters: [19, 20, 21, 22], period: 'Profecia Final', context: 'Vitória de Cristo, nova Jerusalém', dateEstimate: '~95 d.C.' },
    // ─── REINO UNIDO (livros adicionais) ────────────────────
    { order: 129, bookId: '1samuel', bookName: '1 Samuel', chapters: [1, 2, 3, 4, 5, 6, 7, 8], period: 'Reino Unido', context: 'Samuel, a arca, pedido por um rei', dateEstimate: '~1100-1050 a.C.' },
    { order: 130, bookId: '1samuel', bookName: '1 Samuel', chapters: [9, 10, 11, 12, 13, 14, 15], period: 'Reino Unido', context: 'Reinado de Saul', dateEstimate: '~1050-1020 a.C.' },
    { order: 131, bookId: '1samuel', bookName: '1 Samuel', chapters: [16, 17, 18, 19, 20], period: 'Reino Unido', context: 'Davi ungido, Golias, fuga de Saul', dateEstimate: '~1020 a.C.' },
    { order: 132, bookId: '1samuel', bookName: '1 Samuel', chapters: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31], period: 'Reino Unido', context: 'Davi fugitivo, morte de Saul', dateEstimate: '~1015-1010 a.C.' },
    { order: 133, bookId: '2samuel', bookName: '2 Samuel', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], period: 'Reino Unido', context: 'Davi rei, aliança davídica', dateEstimate: '~1010-990 a.C.' },
    { order: 134, bookId: '2samuel', bookName: '2 Samuel', chapters: [11, 12, 13, 14, 15, 16, 17, 18], period: 'Reino Unido', context: 'Pecado com Bate-Seba, Absalão', dateEstimate: '~990-975 a.C.' },
    { order: 135, bookId: '2samuel', bookName: '2 Samuel', chapters: [19, 20, 21, 22, 23, 24], period: 'Reino Unido', context: 'Últimos anos de Davi', dateEstimate: '~975-970 a.C.' },
    { order: 136, bookId: '1chronicles', bookName: '1 Crônicas', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9], period: 'Reino Unido', context: 'Genealogias de Adão a Davi', dateEstimate: 'Genealogia' },
    { order: 137, bookId: '1chronicles', bookName: '1 Crônicas', chapters: [10, 11, 12, 13, 14, 15, 16, 17], period: 'Reino Unido', context: 'Davi rei — perspectiva das Crônicas', dateEstimate: '~1010-990 a.C.' },
    { order: 138, bookId: '1chronicles', bookName: '1 Crônicas', chapters: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], period: 'Reino Unido', context: 'Preparação do templo, morte de Davi', dateEstimate: '~980-970 a.C.' },
    { order: 139, bookId: 'songofsolomon', bookName: 'Cântico dos Cânticos', chapters: [1, 2, 3, 4, 5, 6, 7, 8], period: 'Reino Unido', context: 'Poema de amor de Salomão', dateEstimate: '~960 a.C.' },
    { order: 140, bookId: 'ecclesiastes', bookName: 'Eclesiastes', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], period: 'Reino Unido', context: 'Reflexões sobre o sentido da vida', dateEstimate: '~940 a.C.' },
    // ─── REINO DIVIDIDO ─────────────────────────────────────
    { order: 141, bookId: '1kings', bookName: '1 Reis', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], period: 'Reino Dividido', context: 'Salomão: sabedoria, templo e queda', dateEstimate: '~970-930 a.C.' },
    { order: 142, bookId: '1kings', bookName: '1 Reis', chapters: [12, 13, 14, 15, 16], period: 'Reino Dividido', context: 'Divisão: Roboão e Jeroboão', dateEstimate: '~930-886 a.C.' },
    { order: 143, bookId: '1kings', bookName: '1 Reis', chapters: [17, 18, 19, 20, 21, 22], period: 'Reino Dividido', context: 'Elias e a luta contra Baal', dateEstimate: '~870-853 a.C.' },
    { order: 144, bookId: '2chronicles', bookName: '2 Crônicas', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9], period: 'Reino Dividido', context: 'Salomão — perspectiva das Crônicas', dateEstimate: '~970-930 a.C.' },
    { order: 145, bookId: 'obadiah', bookName: 'Obadias', chapters: [1], period: 'Reino Dividido', context: 'Julgamento contra Edom', dateEstimate: '~845 a.C.' },
    { order: 146, bookId: 'joel', bookName: 'Joel', chapters: [1, 2, 3], period: 'Reino Dividido', context: 'Dia do Senhor, derramamento do Espírito', dateEstimate: '~835 a.C.' },
    { order: 147, bookId: '2kings', bookName: '2 Reis', chapters: [1, 2, 3, 4, 5, 6, 7, 8], period: 'Reino Dividido', context: 'Eliseu e milagres', dateEstimate: '~852-841 a.C.' },
    { order: 148, bookId: '2chronicles', bookName: '2 Crônicas', chapters: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], period: 'Reino Dividido', context: 'Reis de Judá: Roboão a Josafá', dateEstimate: '~930-848 a.C.' },
    { order: 149, bookId: 'jonah', bookName: 'Jonas', chapters: [1, 2, 3, 4], period: 'Reino Dividido', context: 'Misericórdia de Deus a Nínive', dateEstimate: '~760 a.C.' },
    { order: 150, bookId: 'amos', bookName: 'Amós', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9], period: 'Reino Dividido', context: 'Justiça social e julgamento', dateEstimate: '~755 a.C.' },
    { order: 151, bookId: 'hosea', bookName: 'Oséias', chapters: [1, 2, 3, 4, 5, 6, 7], period: 'Reino Dividido', context: 'Amor fiel de Deus', dateEstimate: '~750-725 a.C.' },
    { order: 152, bookId: 'hosea', bookName: 'Oséias', chapters: [8, 9, 10, 11, 12, 13, 14], period: 'Reino Dividido', context: 'Julgamento e restauração de Israel', dateEstimate: '~725 a.C.' },
    { order: 153, bookId: 'isaiah', bookName: 'Isaías', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], period: 'Reino Dividido', context: 'Chamado, Emanuel, ramo de Jessé', dateEstimate: '~740-730 a.C.' },
    { order: 154, bookId: 'isaiah', bookName: 'Isaías', chapters: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23], period: 'Reino Dividido', context: 'Oráculos contra as nações', dateEstimate: '~720 a.C.' },
    { order: 155, bookId: 'isaiah', bookName: 'Isaías', chapters: [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35], period: 'Reino Dividido', context: 'Apocalipse de Isaías, ais e salvação', dateEstimate: '~710 a.C.' },
    { order: 156, bookId: 'isaiah', bookName: 'Isaías', chapters: [36, 37, 38, 39], period: 'Reino Dividido', context: 'Ezequias e a invasão assíria', dateEstimate: '~701 a.C.' },
    { order: 157, bookId: 'isaiah', bookName: 'Isaías', chapters: [40, 41, 42, 43, 44, 45, 46, 47, 48], period: 'Reino Dividido', context: 'Consolação — o Servo do Senhor', dateEstimate: '~690 a.C.' },
    { order: 158, bookId: 'isaiah', bookName: 'Isaías', chapters: [49, 50, 51, 52, 53, 54, 55], period: 'Reino Dividido', context: 'O Servo Sofredor — profecia messiânica', dateEstimate: '~690 a.C.' },
    { order: 159, bookId: 'isaiah', bookName: 'Isaías', chapters: [56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66], period: 'Reino Dividido', context: 'Glória futura e nova criação', dateEstimate: '~680 a.C.' },
    { order: 160, bookId: 'micah', bookName: 'Miquéias', chapters: [1, 2, 3, 4, 5, 6, 7], period: 'Reino Dividido', context: 'Justiça, misericórdia, Belém', dateEstimate: '~735-700 a.C.' },
    { order: 161, bookId: '2kings', bookName: '2 Reis', chapters: [9, 10, 11, 12, 13, 14, 15, 16, 17], period: 'Reino Dividido', context: 'Jeú a queda de Samaria', dateEstimate: '~841-722 a.C.' },
    { order: 162, bookId: '2chronicles', bookName: '2 Crônicas', chapters: [21, 22, 23, 24, 25, 26, 27, 28], period: 'Reino Dividido', context: 'Reis de Judá: Jorão a Acaz', dateEstimate: '~848-715 a.C.' },
    { order: 163, bookId: 'nahum', bookName: 'Naum', chapters: [1, 2, 3], period: 'Reino Dividido', context: 'Queda de Nínive', dateEstimate: '~663-612 a.C.' },
    { order: 164, bookId: 'zephaniah', bookName: 'Sofonias', chapters: [1, 2, 3], period: 'Reino Dividido', context: 'Dia do Senhor e restauração', dateEstimate: '~630 a.C.' },
    { order: 165, bookId: '2kings', bookName: '2 Reis', chapters: [18, 19, 20, 21, 22, 23, 24, 25], period: 'Reino Dividido', context: 'Ezequias, Josias, queda de Jerusalém', dateEstimate: '~715-586 a.C.' },
    { order: 166, bookId: '2chronicles', bookName: '2 Crônicas', chapters: [29, 30, 31, 32, 33, 34, 35, 36], period: 'Reino Dividido', context: 'Reformas e exílio', dateEstimate: '~715-586 a.C.' },
    { order: 167, bookId: 'habakkuk', bookName: 'Habacuque', chapters: [1, 2, 3], period: 'Reino Dividido', context: 'O justo viverá pela fé', dateEstimate: '~609 a.C.' },
    { order: 168, bookId: 'jeremiah', bookName: 'Jeremias', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], period: 'Reino Dividido', context: 'Chamado, infidelidade de Judá', dateEstimate: '~627-610 a.C.' },
    { order: 169, bookId: 'jeremiah', bookName: 'Jeremias', chapters: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], period: 'Reino Dividido', context: 'Aliança quebrada, sofrimento', dateEstimate: '~610-600 a.C.' },
    { order: 170, bookId: 'jeremiah', bookName: 'Jeremias', chapters: [21, 22, 23, 24, 25, 26, 27, 28, 29], period: 'Reino Dividido', context: 'Reis, falsos profetas, carta aos exilados', dateEstimate: '~600-593 a.C.' },
    { order: 171, bookId: 'jeremiah', bookName: 'Jeremias', chapters: [30, 31, 32, 33], period: 'Reino Dividido', context: 'Nova aliança — livro da consolação', dateEstimate: '~588 a.C.' },
    { order: 172, bookId: 'jeremiah', bookName: 'Jeremias', chapters: [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45], period: 'Reino Dividido', context: 'Queda de Jerusalém, fuga para o Egito', dateEstimate: '~588-585 a.C.' },
    { order: 173, bookId: 'jeremiah', bookName: 'Jeremias', chapters: [46, 47, 48, 49, 50, 51, 52], period: 'Exílio', context: 'Oráculos contra as nações', dateEstimate: '~585 a.C.' },
    { order: 174, bookId: 'lamentations', bookName: 'Lamentações', chapters: [1, 2, 3, 4, 5], period: 'Exílio', context: 'Lamento pela destruição de Jerusalém', dateEstimate: '~586 a.C.' },
    // ─── EXÍLIO ─────────────────────────────────────────────
    { order: 175, bookId: 'ezekiel', bookName: 'Ezequiel', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], period: 'Exílio', context: 'Visão da glória, julgamento', dateEstimate: '~593-587 a.C.' },
    { order: 176, bookId: 'ezekiel', bookName: 'Ezequiel', chapters: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24], period: 'Exílio', context: 'Infidelidade, parábolas', dateEstimate: '~587 a.C.' },
    { order: 177, bookId: 'ezekiel', bookName: 'Ezequiel', chapters: [25, 26, 27, 28, 29, 30, 31, 32], period: 'Exílio', context: 'Oráculos contra as nações', dateEstimate: '~587-585 a.C.' },
    { order: 178, bookId: 'ezekiel', bookName: 'Ezequiel', chapters: [33, 34, 35, 36, 37, 38, 39], period: 'Exílio', context: 'Ossos secos, restauração', dateEstimate: '~585-573 a.C.' },
    { order: 179, bookId: 'ezekiel', bookName: 'Ezequiel', chapters: [40, 41, 42, 43, 44, 45, 46, 47, 48], period: 'Exílio', context: 'Visão do novo templo', dateEstimate: '~573-571 a.C.' },
    { order: 180, bookId: 'daniel', bookName: 'Daniel', chapters: [1, 2, 3, 4, 5, 6], period: 'Exílio', context: 'Daniel na corte, fornalha, leões', dateEstimate: '~605-539 a.C.' },
    { order: 181, bookId: 'daniel', bookName: 'Daniel', chapters: [7, 8, 9, 10, 11, 12], period: 'Exílio', context: 'Visões proféticas dos reinos', dateEstimate: '~550-535 a.C.' },
    // ─── PÓS-EXÍLIO ────────────────────────────────────────
    { order: 182, bookId: 'ezra', bookName: 'Esdras', chapters: [1, 2, 3, 4, 5, 6], period: 'Pós-Exílio', context: 'Decreto de Ciro, reconstrução', dateEstimate: '~538-515 a.C.' },
    { order: 183, bookId: 'haggai', bookName: 'Ageu', chapters: [1, 2], period: 'Pós-Exílio', context: 'Reconstruir o templo', dateEstimate: '~520 a.C.' },
    { order: 184, bookId: 'zechariah', bookName: 'Zacarias', chapters: [1, 2, 3, 4, 5, 6, 7, 8], period: 'Pós-Exílio', context: 'Visões noturnas', dateEstimate: '~520-518 a.C.' },
    { order: 185, bookId: 'zechariah', bookName: 'Zacarias', chapters: [9, 10, 11, 12, 13, 14], period: 'Pós-Exílio', context: 'Oráculos messiânicos', dateEstimate: '~480 a.C.' },
    { order: 186, bookId: 'esther', bookName: 'Ester', chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], period: 'Pós-Exílio', context: 'Proteção divina na Pérsia', dateEstimate: '~483-473 a.C.' },
    { order: 187, bookId: 'ezra', bookName: 'Esdras', chapters: [7, 8, 9, 10], period: 'Pós-Exílio', context: 'Esdras e a reforma', dateEstimate: '~458 a.C.' },
    { order: 188, bookId: 'nehemiah', bookName: 'Neemias', chapters: [1, 2, 3, 4, 5, 6, 7], period: 'Pós-Exílio', context: 'Reconstrução dos muros', dateEstimate: '~445-444 a.C.' },
    { order: 189, bookId: 'nehemiah', bookName: 'Neemias', chapters: [8, 9, 10, 11, 12, 13], period: 'Pós-Exílio', context: 'Leitura da Lei, renovação', dateEstimate: '~444-432 a.C.' },
    { order: 190, bookId: 'malachi', bookName: 'Malaquias', chapters: [1, 2, 3, 4], period: 'Pós-Exílio', context: 'Último profeta — fidelidade', dateEstimate: '~430 a.C.' },
    // ─── EPÍSTOLAS (continuação NT) ─────────────────────────
    { order: 191, bookId: 'james', bookName: 'Tiago', chapters: [1, 2, 3, 4, 5], period: 'Epístolas Gerais', context: 'Fé prática e obras', dateEstimate: '~45 d.C.' },
    { order: 192, bookId: 'galatians', bookName: 'Gálatas', chapters: [1, 2, 3, 4, 5, 6], period: 'Epístolas Paulinas', context: 'Liberdade em Cristo', dateEstimate: '~49 d.C.' },
    { order: 193, bookId: '1thessalonians', bookName: '1 Tessalonicenses', chapters: [1, 2, 3, 4, 5], period: 'Epístolas Paulinas', context: 'Volta de Cristo', dateEstimate: '~51 d.C.' },
    { order: 194, bookId: '2thessalonians', bookName: '2 Tessalonicenses', chapters: [1, 2, 3], period: 'Epístolas Paulinas', context: 'Dia do Senhor', dateEstimate: '~51 d.C.' },
    { order: 195, bookId: '1corinthians', bookName: '1 Coríntios', chapters: [1, 2, 3, 4, 5, 6, 7, 8], period: 'Epístolas Paulinas', context: 'Divisões, dons espirituais', dateEstimate: '~55 d.C.' },
    { order: 196, bookId: '1corinthians', bookName: '1 Coríntios', chapters: [9, 10, 11, 12, 13, 14, 15, 16], period: 'Epístolas Paulinas', context: 'Amor, ressurreição', dateEstimate: '~55 d.C.' },
    { order: 197, bookId: '2corinthians', bookName: '2 Coríntios', chapters: [1, 2, 3, 4, 5, 6, 7], period: 'Epístolas Paulinas', context: 'Conforto, ministério', dateEstimate: '~56 d.C.' },
    { order: 198, bookId: '2corinthians', bookName: '2 Coríntios', chapters: [8, 9, 10, 11, 12, 13], period: 'Epístolas Paulinas', context: 'Generosidade, autoridade', dateEstimate: '~56 d.C.' },
    { order: 199, bookId: 'ephesians', bookName: 'Efésios', chapters: [1, 2, 3, 4, 5, 6], period: 'Epístolas Paulinas', context: 'Igreja, armadura de Deus', dateEstimate: '~60 d.C.' },
    { order: 200, bookId: 'philippians', bookName: 'Filipenses', chapters: [1, 2, 3, 4], period: 'Epístolas Paulinas', context: 'Alegria em Cristo', dateEstimate: '~61 d.C.' },
    { order: 201, bookId: 'colossians', bookName: 'Colossenses', chapters: [1, 2, 3, 4], period: 'Epístolas Paulinas', context: 'Supremacia de Cristo', dateEstimate: '~60 d.C.' },
    { order: 202, bookId: 'philemon', bookName: 'Filemom', chapters: [1], period: 'Epístolas Paulinas', context: 'Reconciliação e perdão', dateEstimate: '~60 d.C.' },
    { order: 203, bookId: '1timothy', bookName: '1 Timóteo', chapters: [1, 2, 3, 4, 5, 6], period: 'Epístolas Paulinas', context: 'Liderança na igreja', dateEstimate: '~64 d.C.' },
    { order: 204, bookId: 'titus', bookName: 'Tito', chapters: [1, 2, 3], period: 'Epístolas Paulinas', context: 'Ordem na igreja', dateEstimate: '~65 d.C.' },
    { order: 205, bookId: '1peter', bookName: '1 Pedro', chapters: [1, 2, 3, 4, 5], period: 'Epístolas Gerais', context: 'Esperança no sofrimento', dateEstimate: '~64 d.C.' },
    { order: 206, bookId: '2timothy', bookName: '2 Timóteo', chapters: [1, 2, 3, 4], period: 'Epístolas Paulinas', context: 'Última carta de Paulo', dateEstimate: '~67 d.C.' },
    { order: 207, bookId: '2peter', bookName: '2 Pedro', chapters: [1, 2, 3], period: 'Epístolas Gerais', context: 'Falsos mestres', dateEstimate: '~67 d.C.' },
    { order: 208, bookId: 'hebrews', bookName: 'Hebreus', chapters: [1, 2, 3, 4, 5, 6, 7], period: 'Epístolas Gerais', context: 'Superioridade de Cristo', dateEstimate: '~68 d.C.' },
    { order: 209, bookId: 'hebrews', bookName: 'Hebreus', chapters: [8, 9, 10, 11, 12, 13], period: 'Epístolas Gerais', context: 'Nova aliança, heróis da fé', dateEstimate: '~68 d.C.' },
    { order: 210, bookId: 'jude', bookName: 'Judas', chapters: [1], period: 'Epístolas Gerais', context: 'Contender pela fé', dateEstimate: '~68 d.C.' },
    { order: 211, bookId: '1john', bookName: '1 João', chapters: [1, 2, 3, 4, 5], period: 'Epístolas Gerais', context: 'Amor, verdade e certeza', dateEstimate: '~90 d.C.' },
    { order: 212, bookId: '2john', bookName: '2 João', chapters: [1], period: 'Epístolas Gerais', context: 'Andar na verdade', dateEstimate: '~90 d.C.' },
    { order: 213, bookId: '3john', bookName: '3 João', chapters: [1], period: 'Epístolas Gerais', context: 'Hospitalidade e fidelidade', dateEstimate: '~90 d.C.' },
];

/**
 * Retorna as leituras cronológicas de um livro específico.
 * Os capítulos aparecem na ordem em que devem ser lidos cronologicamente.
 */
export function getChronologicalReadingsForBook(bookId: string): ChronologicalReading[] {
    return chronologicalReadings.filter(r => r.bookId === bookId);
}

/**
 * Retorna a ordem cronológica de um capítulo específico de um livro.
 * Útil para mostrar "quando" cada capítulo deve ser lido.
 */
export function getChapterChronologicalOrder(bookId: string, chapter: number): ChronologicalReading | undefined {
    return chronologicalReadings.find(r => r.bookId === bookId && r.chapters.includes(chapter));
}

/**
 * Retorna todos os capítulos de um livro agrupados por seção cronológica,
 * na ordem em que devem ser lidos.
 */
export function getBookChaptersInChronologicalOrder(bookId: string): {
    sections: ChronologicalReading[];
    totalSections: number;
} {
    const sections = getChronologicalReadingsForBook(bookId);
    return {
        sections,
        totalSections: sections.length,
    };
}
