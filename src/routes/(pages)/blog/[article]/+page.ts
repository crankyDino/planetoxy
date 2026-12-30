import { error } from '@sveltejs/kit';

type TArticle = {
    metadata: {
        title: string,
        date: string,
        tags: Array<string>,
        banner: string,
    },
    content: string,
    map: unknown
}

/**
 * @param event 
 * @returns 
 */
export async function load({ params, fetch }) {
    try {
        const res = await fetch(`/api/blog/content?title=${params.article}`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });
        
        const article: TArticle = await res.json();
        
        return article
    } catch {
        error(404, `Could not find ${params.article}`)
    }
}
