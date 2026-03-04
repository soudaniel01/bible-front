import { useState, useEffect, useCallback } from 'react';
import { fetchBibleChapter, BibleChapterData } from '@/data/bibleApi';

interface UseBibleChapterResult {
    data: BibleChapterData | null;
    loading: boolean;
    error: string | null;
    retry: () => void;
}

export function useBibleChapter(
    bookId: string | null,
    chapter: number | null
): UseBibleChapterResult {
    const [data, setData] = useState<BibleChapterData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [retryCount, setRetryCount] = useState(0);

    const retry = useCallback(() => {
        setRetryCount(prev => prev + 1);
    }, []);

    useEffect(() => {
        if (!bookId || !chapter) {
            setData(null);
            setLoading(false);
            setError(null);
            return;
        }

        let cancelled = false;
        setLoading(true);
        setError(null);

        fetchBibleChapter(bookId, chapter)
            .then(result => {
                if (!cancelled) {
                    setData(result);
                    setLoading(false);
                }
            })
            .catch(err => {
                if (!cancelled) {
                    setError(err.message || 'Erro ao carregar texto bíblico');
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [bookId, chapter, retryCount]);

    return { data, loading, error, retry };
}
