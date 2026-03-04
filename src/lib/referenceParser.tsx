import React from "react";

// Basic regex to match patterns like @Jo 3:16 or @Gn 1:1-3
// Matches @ followed by 1 or 2 letters (or numbers+letters like 1Jo), space, number, colon, number(s)
const referenceRegex = /@([1-3]?[A-Za-z]{2,3})\s+(\d+):(\d+)(?:-(\d+))?/g;

export function parseReferences(
    text: string,
    onReferenceClick: (
        bookAbbrev: string,
        chapter: number,
        verseStart: number,
        verseEnd?: number
    ) => void
): React.ReactNode[] {
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match;

    while ((match = referenceRegex.exec(text)) !== null) {
        // Add text before the match
        if (match.index > lastIndex) {
            parts.push(text.substring(lastIndex, match.index));
        }

        const fullMatch = match[0];
        const bookAbbrev = match[1];
        const chapter = parseInt(match[2], 10);
        const verseStart = parseInt(match[3], 10);
        const verseEnd = match[4] ? parseInt(match[4], 10) : undefined;

        parts.push(
            <button
                key={`${match.index}-${fullMatch}`}
                onClick={() =>
                    onReferenceClick(bookAbbrev, chapter, verseStart, verseEnd)
                }
                className="text-gold hover:text-gold-light hover:underline font-medium transition-colors cursor-pointer"
            >
                {fullMatch}
            </button>
        );

        lastIndex = referenceRegex.lastIndex;
    }

    // Add remaining text
    if (lastIndex < text.length) {
        parts.push(text.substring(lastIndex));
    }

    return parts;
}
