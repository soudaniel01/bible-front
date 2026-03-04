import { ReadingPlan } from '@/types/bible';
import { allBibleBooks } from './allBooks';
import { bookPortugueseNames } from './bibleApi';

/**
 * Gera lista sequencial de todos os capítulos da Bíblia na ordem canônica.
 * Retorna array de { bookId, bookName, chapter }
 */
function getAllChaptersInOrder(): { bookId: string; bookName: string; chapter: number }[] {
    const sorted = [...allBibleBooks].sort((a, b) => a.traditionalOrder - b.traditionalOrder);
    const chapters: { bookId: string; bookName: string; chapter: number }[] = [];
    for (const book of sorted) {
        const name = bookPortugueseNames[book.id] || book.name;
        for (let ch = 1; ch <= book.chapters; ch++) {
            chapters.push({ bookId: book.id, bookName: name, chapter: ch });
        }
    }
    return chapters;
}

/**
 * Gera o plano de leitura bíblica em 52 semanas (364 dias).
 * Distribui ~1189 capítulos em 7 dias/semana → ~3-4 capítulos/dia.
 */
export function generate52WeekPlan(): ReadingPlan {
    const allChapters = getAllChaptersInOrder();
    const totalDays = 364;
    const chaptersPerDay = Math.floor(allChapters.length / totalDays);
    const extraChapters = allChapters.length % totalDays;

    const weeks: ReadingPlan['weeks'] = [];
    let chIndex = 0;

    for (let w = 0; w < 52; w++) {
        const days: ReadingPlan['weeks'][0]['days'] = [];
        for (let d = 0; d < 7; d++) {
            const dayNum = w * 7 + d + 1;
            const count = dayNum <= extraChapters ? chaptersPerDay + 1 : chaptersPerDay;
            const readings: string[] = [];

            let groupStart: { bookName: string; chapter: number } | null = null;
            let groupEnd: number | null = null;

            for (let c = 0; c < count && chIndex < allChapters.length; c++) {
                const ch = allChapters[chIndex];
                if (groupStart && groupStart.bookName === ch.bookName && ch.chapter === (groupEnd! + 1)) {
                    groupEnd = ch.chapter;
                } else {
                    if (groupStart) {
                        readings.push(
                            groupStart.chapter === groupEnd
                                ? `${groupStart.bookName} ${groupStart.chapter}`
                                : `${groupStart.bookName} ${groupStart.chapter}-${groupEnd}`
                        );
                    }
                    groupStart = { bookName: ch.bookName, chapter: ch.chapter };
                    groupEnd = ch.chapter;
                }
                chIndex++;
            }
            if (groupStart) {
                readings.push(
                    groupStart.chapter === groupEnd
                        ? `${groupStart.bookName} ${groupStart.chapter}`
                        : `${groupStart.bookName} ${groupStart.chapter}-${groupEnd}`
                );
            }

            days.push({ dayNumber: dayNum, readings });
        }
        weeks.push({ weekNumber: w + 1, title: `Semana ${w + 1}`, days });
    }

    return {
        id: 'plan-52',
        title: 'Bíblia em 52 Semanas',
        description: 'Leia toda a Bíblia em um ano com leituras diárias organizadas.',
        totalWeeks: 52,
        totalDays: 364,
        icon: '📖',
        color: 'gold',
        weeks,
    };
}

/**
 * Gera plano do Novo Testamento em 26 semanas (~260 capítulos em 182 dias).
 */
export function generateNTPlan(): ReadingPlan {
    const ntBooks = [...allBibleBooks]
        .filter(b => b.testament === 'new')
        .sort((a, b) => a.traditionalOrder - b.traditionalOrder);

    const allChapters: { bookId: string; bookName: string; chapter: number }[] = [];
    for (const book of ntBooks) {
        const name = bookPortugueseNames[book.id] || book.name;
        for (let ch = 1; ch <= book.chapters; ch++) {
            allChapters.push({ bookId: book.id, bookName: name, chapter: ch });
        }
    }

    const totalDays = 182;
    const chaptersPerDay = Math.floor(allChapters.length / totalDays);
    const extraChapters = allChapters.length % totalDays;
    const weeks: ReadingPlan['weeks'] = [];
    let chIndex = 0;

    for (let w = 0; w < 26; w++) {
        const days: ReadingPlan['weeks'][0]['days'] = [];
        for (let d = 0; d < 7; d++) {
            const dayNum = w * 7 + d + 1;
            const count = dayNum <= extraChapters ? chaptersPerDay + 1 : chaptersPerDay;
            const readings: string[] = [];

            let groupStart: { bookName: string; chapter: number } | null = null;
            let groupEnd: number | null = null;

            for (let c = 0; c < count && chIndex < allChapters.length; c++) {
                const ch = allChapters[chIndex];
                if (groupStart && groupStart.bookName === ch.bookName && ch.chapter === (groupEnd! + 1)) {
                    groupEnd = ch.chapter;
                } else {
                    if (groupStart) {
                        readings.push(
                            groupStart.chapter === groupEnd
                                ? `${groupStart.bookName} ${groupStart.chapter}`
                                : `${groupStart.bookName} ${groupStart.chapter}-${groupEnd}`
                        );
                    }
                    groupStart = { bookName: ch.bookName, chapter: ch.chapter };
                    groupEnd = ch.chapter;
                }
                chIndex++;
            }
            if (groupStart) {
                readings.push(
                    groupStart.chapter === groupEnd
                        ? `${groupStart.bookName} ${groupStart.chapter}`
                        : `${groupStart.bookName} ${groupStart.chapter}-${groupEnd}`
                );
            }

            days.push({ dayNumber: dayNum, readings });
        }
        weeks.push({ weekNumber: w + 1, title: `Semana ${w + 1}`, days });
    }

    return {
        id: 'plan-nt',
        title: 'Novo Testamento em 26 Semanas',
        description: 'De Mateus a Apocalipse em meio ano.',
        totalWeeks: 26,
        totalDays: 182,
        icon: '📜',
        color: 'gold',
        weeks,
    };
}

/**
 * Gera plano dos Evangelhos em 12 semanas (~89 capítulos em 84 dias).
 */
export function generateGospelsPlan(): ReadingPlan {
    const gospelIds = ['matthew', 'mark', 'luke', 'john'];
    const gospelBooks = [...allBibleBooks]
        .filter(b => gospelIds.includes(b.id))
        .sort((a, b) => a.traditionalOrder - b.traditionalOrder);

    const allChapters: { bookId: string; bookName: string; chapter: number }[] = [];
    for (const book of gospelBooks) {
        const name = bookPortugueseNames[book.id] || book.name;
        for (let ch = 1; ch <= book.chapters; ch++) {
            allChapters.push({ bookId: book.id, bookName: name, chapter: ch });
        }
    }

    const totalDays = 84;
    const chaptersPerDay = Math.max(1, Math.floor(allChapters.length / totalDays));
    const extraChapters = allChapters.length % totalDays;
    const weeks: ReadingPlan['weeks'] = [];
    let chIndex = 0;

    for (let w = 0; w < 12; w++) {
        const days: ReadingPlan['weeks'][0]['days'] = [];
        for (let d = 0; d < 7; d++) {
            const dayNum = w * 7 + d + 1;
            const count = dayNum <= extraChapters ? chaptersPerDay + 1 : chaptersPerDay;
            const readings: string[] = [];

            for (let c = 0; c < count && chIndex < allChapters.length; c++) {
                const ch = allChapters[chIndex];
                readings.push(`${ch.bookName} ${ch.chapter}`);
                chIndex++;
            }

            days.push({ dayNumber: dayNum, readings });
        }
        weeks.push({ weekNumber: w + 1, title: `Semana ${w + 1}`, days });
    }

    return {
        id: 'plan-evangelhos',
        title: 'Evangelhos em 12 Semanas',
        description: 'Mergulhe nos quatro Evangelhos e conheça Jesus de perto.',
        totalWeeks: 12,
        totalDays: 84,
        icon: '✝️',
        color: 'gold',
        weeks,
    };
}

/**
 * Gera plano de Salmos e Provérbios em 10 semanas.
 */
export function generatePsalmsProverbsPlan(): ReadingPlan {
    const books = [...allBibleBooks]
        .filter(b => b.id === 'psalms' || b.id === 'proverbs')
        .sort((a, b) => a.traditionalOrder - b.traditionalOrder);

    const allChapters: { bookId: string; bookName: string; chapter: number }[] = [];
    for (const book of books) {
        const name = bookPortugueseNames[book.id] || book.name;
        for (let ch = 1; ch <= book.chapters; ch++) {
            allChapters.push({ bookId: book.id, bookName: name, chapter: ch });
        }
    }

    const totalDays = 70;
    const chaptersPerDay = Math.max(1, Math.floor(allChapters.length / totalDays));
    const extraChapters = allChapters.length % totalDays;
    const weeks: ReadingPlan['weeks'] = [];
    let chIndex = 0;

    for (let w = 0; w < 10; w++) {
        const days: ReadingPlan['weeks'][0]['days'] = [];
        for (let d = 0; d < 7; d++) {
            const dayNum = w * 7 + d + 1;
            const count = dayNum <= extraChapters ? chaptersPerDay + 1 : chaptersPerDay;
            const readings: string[] = [];

            for (let c = 0; c < count && chIndex < allChapters.length; c++) {
                const ch = allChapters[chIndex];
                readings.push(`${ch.bookName} ${ch.chapter}`);
                chIndex++;
            }

            days.push({ dayNumber: dayNum, readings });
        }
        weeks.push({ weekNumber: w + 1, title: `Semana ${w + 1}`, days });
    }

    return {
        id: 'plan-salmos',
        title: 'Salmos e Provérbios em 10 Semanas',
        description: 'Sabedoria e louvor para o dia a dia.',
        totalWeeks: 10,
        totalDays: 70,
        icon: '🎵',
        color: 'cream',
        weeks,
    };
}

/** Todos os planos de leitura com dados reais */
export const readingPlans: ReadingPlan[] = [
    generate52WeekPlan(),
    generateNTPlan(),
    generateGospelsPlan(),
    generatePsalmsProverbsPlan(),
];
