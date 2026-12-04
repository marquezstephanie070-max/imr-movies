/**
 * Name: Adrianne Shean Pacifico
 * Date: December 4, 2026
 * Description
 * MovieBoard lets users add a movie
 * it accepts the title, actors, and release year
 * zod checks the movie info
 * it sends valid data and the user token to the API
 * and displays the success or error message and updates the movie list on the screen
 */

"use client";

import {z} from "zod";
import {useForm, SubmitHandler} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useState, useContext} from "react";
import {movieSchema} from "@/schemas/movieSchema";
import {Movie} from "@/data/movies";
import {AuthContext} from "@/components/AuthProvider";

// form types and props
type Inputs = z.infer<typeof movieSchema>;

interface MovieFormProps {
    onAdded: (movie: Movie) => void;
}

// styles
const labelClass = "block text-sm font-medium text-slate-700 mb-1";
const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const errorClass = "text-sm text-rose-600 mt-1";

const MovieForm = ({onAdded}: MovieFormProps) => {
    // form state and session
    const [sent, setSent] = useState<Inputs | null>(null);
    const [serverError, setServerError] = useState("");
    const {session} = useContext(AuthContext);

    // form validation
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm<Inputs>({
        resolver: zodResolver(movieSchema),
        defaultValues: {
            title: "",
            actors: "",
            releaseYear: 2026,
        },
    });

    // submit movie details
    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        setServerError("")
        setSent(null);

        if (!session) {
            return;
        }

        const response = await fetch("/api/movies", {
            method: "POST",
            headers: {"Content-Type": "application/json", Authorization: "Bearer " + session.access_token},
            body: JSON.stringify(data)
        });

        // handle the API response
        if (response.ok) {
            const created: Movie = await response.json();
            onAdded(created);
            setSent(data);
            reset();
        } else {
            const error = await response.json();
            setServerError(error.error);
        }
    };

    // clear the form
    const handleClear = () => {
        reset();
        setSent(null);
        setServerError("");
    };

    return (
        <div className = "max-w-2xl mx-auto p-6">
            <h2 className = "text-2xl font-bold text-slate-900">Add a Movie</h2>

            <form
            onSubmit = {handleSubmit(onSubmit)}
            className = "bg-white rounded-xl border border-slate-200 p-6 mt-5">
                <h3 className = "text-base font-bold text-slate-900 mb-3">Movie Information</h3>

                {/* movie title */}
                <div>
                    <label className = {labelClass}>Movie Title</label>
                    <input {...register("title")} className = {fieldClass}/>
                    {errors.title && (
                        <p className = {errorClass}>{errors.title.message}</p>
                    )}
                </div>
                
                {/* actors */}
                <div className = "mt-4">
                    <label className = {labelClass}>Actors</label>
                    <input {...register("actors")} className = {fieldClass}/>
                    {errors.actors && (
                        <p className = {errorClass}>{errors.actors.message}</p>
                    )}
                </div>

                {/* release year */}
                <div className = "mt-4">
                    <label className = {labelClass}>Release Year</label>
                    <input 
                    type = "number" 
                    {...register("releaseYear", {valueAsNumber: true})} 
                    className = {fieldClass}/>
                    {errors.releaseYear && (
                        <p className = {errorClass}>{errors.releaseYear.message}</p>
                    )}
                </div>

                {/* server error */}
                {serverError && (
                    <p className = {errorClass}>{serverError}</p>
                )}

                {/* form buttons (clear and add) */}
                <div className = "flex gap-3 mt-6">
                    <button
                    type = "button"
                    onClick = {handleClear}
                    className = "flex-1 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer">
                        Clear
                    </button>

                    <button
                    type = "submit"
                    className = "flex-1 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition cursor-pointer">
                        Add Movie
                    </button>
                </div>
            </form>

            {/* success message */}
            {sent && (
                <div className = "bg-emerald-50 border border-emerald-200 rounded-xl p-5 mt-5">
                    <h3 className = "font-bold text-emerald-900">Movie successfully added!</h3>
                    <p className = "text-sm text-emerald-800 mt-2">
                        <span className = "text-sm text-emerald-800 mt-2">{sent.title}</span>
                    </p>
                    <p className = "text-sm text-emerald-800">{sent.actors} · {sent.releaseYear}</p>
                </div>
            )}
        </div>
    );
};
export default MovieForm;