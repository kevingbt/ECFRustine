import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { dirname } from "node:path"
import { z } from "zod"

/**
 * Outils : `existsSync`, `readFileSync`, `writeFileSync`, `mkdirSync` (node:fs) et `dirname` (node:path).
 */
export class JsonFile<T> {
    constructor(
        private readonly path: string,
        private readonly schema: z.ZodType<T> //type générique
    ) { }

    /**
     * Le contenu du fichier, ou `[]` s'il n'existe pas encore.
     * Passer le texte lu par JSON.parse, puis par `z.array(schema).parse(...)` : pas de `as T[]`.
     */
    read(): T[] {
        if (!existsSync(this.path)) return []
        const text = readFileSync(this.path, "utf-8")
        return z.array(this.schema).parse(JSON.parse(text))
    }

    /** Réécrire tout le fichier (JSON indenté) ; créer le dossier s'il manque. */
    write(items: readonly T[]): void {
        mkdirSync(dirname(this.path), { recursive: true })
        writeFileSync(this.path, JSON.stringify(items, null, 2))
    }
}
