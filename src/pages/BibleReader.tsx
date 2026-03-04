import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import ChapterViewer from "@/components/bible/ChapterViewer";
import { allBibleBooks } from "@/data/allBooks";

export default function BibleReader() {
    const { bookId, chapter } = useParams();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    
    const verseParam = searchParams.get("verse");
    const initialScrollVerse = verseParam ? parseInt(verseParam, 10) : undefined;

    // Validate params
    if (!bookId || !chapter) {
        return <div className="p-8 text-center">Livro ou capítulo inválido.</div>;
    }

    const currentChapter = parseInt(chapter, 10);
    const book = allBibleBooks.find((b) => b.id === bookId);
    
    if (!book) {
        return <div className="p-8 text-center">Livro não encontrado.</div>;
    }

    const handleBack = () => {
        // Navigate back to the previous page or home if no history
        if (window.history.state && window.history.state.idx > 0) {
            navigate(-1);
        } else {
            navigate("/");
        }
    };

    const handleNavigate = (newChapter: number) => {
        navigate(`/bible/${bookId}/${newChapter}`);
    };

    return (
        <ChapterViewer
            bookId={bookId}
            chapter={currentChapter}
            totalChapters={book.chapters}
            onBack={handleBack}
            onNavigate={handleNavigate}
            initialScrollVerse={initialScrollVerse}
        />
    );
}
