/**
 * Helper para buscar texto bíblico da API bible-api.com
 * Usa a tradução Almeida (português)
 */

export interface BibleVerseData {
    number: number;
    text: string;
}

export interface BibleChapterData {
    reference: string;
    bookName: string;
    chapter: number;
    verses: BibleVerseData[];
}

/** Mapeamento de ID do livro para nome usado na API */
const bookApiNames: Record<string, string> = {
    'genesis': 'genesis',
    'exodus': 'exodus',
    'leviticus': 'leviticus',
    'numbers': 'numbers',
    'deuteronomy': 'deuteronomy',
    'joshua': 'joshua',
    'judges': 'judges',
    'ruth': 'ruth',
    '1samuel': '1 samuel',
    '2samuel': '2 samuel',
    '1kings': '1 kings',
    '2kings': '2 kings',
    '1chronicles': '1 chronicles',
    '2chronicles': '2 chronicles',
    'ezra': 'ezra',
    'nehemiah': 'nehemiah',
    'esther': 'esther',
    'job': 'job',
    'psalms': 'psalms',
    'proverbs': 'proverbs',
    'ecclesiastes': 'ecclesiastes',
    'songofsolomon': 'song of solomon',
    'isaiah': 'isaiah',
    'jeremiah': 'jeremiah',
    'lamentations': 'lamentations',
    'ezekiel': 'ezekiel',
    'daniel': 'daniel',
    'hosea': 'hosea',
    'joel': 'joel',
    'amos': 'amos',
    'obadiah': 'obadiah',
    'jonah': 'jonah',
    'micah': 'micah',
    'nahum': 'nahum',
    'habakkuk': 'habakkuk',
    'zephaniah': 'zephaniah',
    'haggai': 'haggai',
    'zechariah': 'zechariah',
    'malachi': 'malachi',
    'matthew': 'matthew',
    'mark': 'mark',
    'luke': 'luke',
    'john': 'john',
    'acts': 'acts',
    'romans': 'romans',
    '1corinthians': '1 corinthians',
    '2corinthians': '2 corinthians',
    'galatians': 'galatians',
    'ephesians': 'ephesians',
    'philippians': 'philippians',
    'colossians': 'colossians',
    '1thessalonians': '1 thessalonians',
    '2thessalonians': '2 thessalonians',
    '1timothy': '1 timothy',
    '2timothy': '2 timothy',
    'titus': 'titus',
    'philemon': 'philemon',
    'hebrews': 'hebrews',
    'james': 'james',
    '1peter': '1 peter',
    '2peter': '2 peter',
    '1john': '1 john',
    '2john': '2 john',
    '3john': '3 john',
    'jude': 'jude',
    'revelation': 'revelation',
};

/** Mapeamento de ID do livro para nome em português */
export const bookPortugueseNames: Record<string, string> = {
    'genesis': 'Gênesis',
    'exodus': 'Êxodo',
    'leviticus': 'Levítico',
    'numbers': 'Números',
    'deuteronomy': 'Deuteronômio',
    'joshua': 'Josué',
    'judges': 'Juízes',
    'ruth': 'Rute',
    '1samuel': '1 Samuel',
    '2samuel': '2 Samuel',
    '1kings': '1 Reis',
    '2kings': '2 Reis',
    '1chronicles': '1 Crônicas',
    '2chronicles': '2 Crônicas',
    'ezra': 'Esdras',
    'nehemiah': 'Neemias',
    'esther': 'Ester',
    'job': 'Jó',
    'psalms': 'Salmos',
    'proverbs': 'Provérbios',
    'ecclesiastes': 'Eclesiastes',
    'songofsolomon': 'Cânticos',
    'isaiah': 'Isaías',
    'jeremiah': 'Jeremias',
    'lamentations': 'Lamentações',
    'ezekiel': 'Ezequiel',
    'daniel': 'Daniel',
    'hosea': 'Oséias',
    'joel': 'Joel',
    'amos': 'Amós',
    'obadiah': 'Obadias',
    'jonah': 'Jonas',
    'micah': 'Miquéias',
    'nahum': 'Naum',
    'habakkuk': 'Habacuque',
    'zephaniah': 'Sofonias',
    'haggai': 'Ageu',
    'zechariah': 'Zacarias',
    'malachi': 'Malaquias',
    'matthew': 'Mateus',
    'mark': 'Marcos',
    'luke': 'Lucas',
    'john': 'João',
    'acts': 'Atos',
    'romans': 'Romanos',
    '1corinthians': '1 Coríntios',
    '2corinthians': '2 Coríntios',
    'galatians': 'Gálatas',
    'ephesians': 'Efésios',
    'philippians': 'Filipenses',
    'colossians': 'Colossenses',
    '1thessalonians': '1 Tessalonicenses',
    '2thessalonians': '2 Tessalonicenses',
    '1timothy': '1 Timóteo',
    '2timothy': '2 Timóteo',
    'titus': 'Tito',
    'philemon': 'Filemom',
    'hebrews': 'Hebreus',
    'james': 'Tiago',
    '1peter': '1 Pedro',
    '2peter': '2 Pedro',
    '1john': '1 João',
    '2john': '2 João',
    '3john': '3 João',
    'jude': 'Judas',
    'revelation': 'Apocalipse',
};

/**
 * Busca o texto de um capítulo bíblico
 */
export async function fetchBibleChapter(
    bookId: string,
    chapter: number
): Promise<BibleChapterData> {
    const apiName = bookApiNames[bookId];
    if (!apiName) {
        throw new Error(`Livro não encontrado: ${bookId}`);
    }

    const url = `https://bible-api.com/${encodeURIComponent(apiName)}+${chapter}?translation=almeida`;

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Erro ao buscar capítulo: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
        throw new Error(data.error);
    }

    const ptName = bookPortugueseNames[bookId] || apiName;

    return {
        reference: `${ptName} ${chapter}`,
        bookName: ptName,
        chapter,
        verses: (data.verses || []).map((v: { verse: number; text: string }) => ({
            number: v.verse,
            text: v.text.trim(),
        })),
    };
}
