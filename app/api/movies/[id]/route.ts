/**
 * Name: Adrianne Shean Pacifico
 * Date: December 4, 2026
 * Description
 * [id]/route.ts implements PATCH and delete methods
 * it receives a movie ID
 * PATCH validates and updates the movie details
 * DELETE deletes a movie
 */

import {supabaseAs} from "@/lib/supabase";
import {movieSchema} from "@/schemas/movieSchema";

// movie id parameter
interface RouteProps {
    params: Promise<{id: string}>;
}

//edit a movie
export const PATCH = async (request: Request, {params}: RouteProps) => {
    const authHeader = request.headers.get("Authorization");

    if (!authHeader) {
        return Response.json(
            {error: "Log in first."},
            {status: 401}
        );
    }

    // get movie id
    const {id} = await params;

    //validate movie details
    const body = await request.json();
    const result = movieSchema.safeParse(body);

    if (!result.success) {
        return Response.json(
            {error: result.error.issues[0].message},
            {status: 400}
        );
    }

    // update movie
    const {data, error} = await supabaseAs(authHeader)
    .from("movies")
    .update({
        title: result.data.title,
        actors: result.data.actors,
        releaseYear: result.data.releaseYear
    })
    .eq("id", id)
    .select();

    if (error) {
        return Response.json(
            {error: error.message},
            {status: 500}
        );
    }

    // check update results
    if (data.length === 0) {
        return Response.json(
            {error: "No movies with that id."},
            {status: 404}
        );
    }

    return Response.json(data[0]);
};

// delete a movie
export const DELETE = async (request: Request, {params}: RouteProps) => {
    // check authorization header
    const authHeader = request.headers.get("Authorization");

    if (!authHeader) {
        return Response.json(
            {error: "Log in first."},
            {status: 401}
        );
    }

    // get movie id
    const {id} = await params;

    // remove movie
    const {data, error} = await supabaseAs(authHeader)
    .from("movies")
    .delete()
    .eq("id", id)
    .select();

    if (error) {
        return Response.json(
            {error: error.message},
            {status: 500}
        );
    }

    // check delete result
    if (data.length === 0) {
        return Response.json(
            {error: "No movie with that id."},
            {status: 404}
        );
    }

    return Response.json({message: "Deleted."});
}