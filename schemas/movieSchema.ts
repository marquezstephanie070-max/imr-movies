/**
 * Name: Adrianne Shean Pacifico
 * Date: December 4, 2026
 * Description
 * movieSchema provides a zod schema and input
 */

import {z} from "zod";

export const movieSchema = z.object({
    title: z
    .string()
    .min(1, {error: "Movie title is required"}),
    actors: z
    .string()
    .min(1, {error: "Actors are required"}),
    releaseYear: z
    .number()
    .int()
    .min(1, {error: "Invalid release year"})
});

export type MovieInput = z.infer<typeof movieSchema>;