import {supabase} from "@/lib/supabase";

export const GET = async () => {
    const {data, error} = await supabase.from("movies").select("*").order("id");

    if (error) {
        return Response.json({error: error.message}, {status: 500});
    }

    return Response.json(data);
};