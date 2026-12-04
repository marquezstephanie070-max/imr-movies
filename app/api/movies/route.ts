/**
 * Name: Adrianne Shean Pacifico
 * Date: December 4, 2026
 * Description
 * movies/route.ts implements GET and POST method
 * GET reads movies from database
 * and POST recevies movie details 
 * and it validates the details before adding a movie
 */

import {supabase, supabaseAs} from "@/lib/supabase";
import {movieSchema} from "@/schemas/movieSchema";

// get all movies
export const GET = async () => {
    const {data, error} = await supabase.from("movies").select("*").order("id");

    if (error) {
        return Response.json({error: error.message}, {status: 500});
    }

    return Response.json(data);
};

// add a movie
export const POST = async (request: Request) => {
    // check authorization header
    const authHeader = request.headers.get("Authorization");

    if (!authHeader) {
        return Response.json(
            {error: "Log in first."},
            {status: 401}
        );
    }

    // validate movie details
    const body = await request.json();
    const result = movieSchema.safeParse(body);

    if (!result.success) {
        return Response.json(
            {error: result.error.issues[0].message},
            {status: 400}
        );
    }

    //insert movie
    const {data, error} = await supabaseAs(authHeader).from("movies").insert(result.data).select().single();

    if (error) {
        return Response.json({error: error.message}, {status: 500});
    }

    return Response.json(data, {status: 201});
};