import { apiFetch } from "@/lib/http";

export interface Annotation {
    id: string;
    bookId: string;
    chapter: number;
    verseStart: number;
    verseEnd: number;
    text: string;
    visibility: "PRIVATE" | "PUBLIC";
    status: "ACTIVE" | "ARCHIVED";
    createdAt: string;
    updatedAt: string;
}

export interface CreateAnnotationPayload {
    bookId: string;
    chapter: number;
    verseStart: number;
    verseEnd: number;
    text: string;
    visibility: "PRIVATE" | "PUBLIC";
}

export interface UpdateAnnotationPayload {
    text?: string;
    visibility?: "PRIVATE" | "PUBLIC";
}

export interface AnnotationReference {
    bookId: string;
    chapter: number;
    verseStart: number;
    verseEnd: number;
    count: number;
}

export async function listAnnotations(params?: {
    bookId?: string;
    chapter?: number;
    status?: "ACTIVE" | "ARCHIVED";
    search?: string;
}): Promise<Annotation[]> {
    const query = new URLSearchParams();
    if (params?.bookId) query.append("bookId", params.bookId);
    if (params?.chapter) query.append("chapter", params.chapter.toString());
    if (params?.status) query.append("status", params.status);
    if (params?.search) query.append("search", params.search);

    const queryString = query.toString();
    const url = `/api/annotations${queryString ? `?${queryString}` : ""}`;
    
    return apiFetch<Annotation[]>(url, { auth: true });
}

export async function listAnnotationReferences(status: "ACTIVE" | "ARCHIVED" = "ACTIVE"): Promise<AnnotationReference[]> {
    return apiFetch<AnnotationReference[]>(`/api/annotations/references?status=${status}`, { auth: true });
}

export async function createAnnotation(payload: CreateAnnotationPayload): Promise<Annotation> {
    return apiFetch<Annotation>("/api/annotations", {
        method: "POST",
        body: payload,
        auth: true,
    });
}

export async function updateAnnotation(id: string, payload: UpdateAnnotationPayload): Promise<Annotation> {
    return apiFetch<Annotation>(`/api/annotations/${id}`, {
        method: "PUT",
        body: payload,
        auth: true,
    });
}

export async function archiveAnnotation(id: string): Promise<void> {
    return apiFetch<void>(`/api/annotations/${id}/archive`, {
        method: "PATCH",
        auth: true,
    });
}

export async function unarchiveAnnotation(id: string): Promise<void> {
    return apiFetch<void>(`/api/annotations/${id}/unarchive`, {
        method: "PATCH",
        auth: true,
    });
}

export async function deleteAnnotation(id: string): Promise<{ message?: string } | undefined> {
    return apiFetch<{ message?: string } | undefined>(`/api/annotations/${id}`, {
        method: "DELETE",
        auth: true,
    });
}
