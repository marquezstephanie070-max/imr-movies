/**
 * Name: Adrianne Shean Pacifico
 * Date: December 4, 2026
 * Description
 * EditMovieForm lets users edit a movie
 * it receives the selected movie and form functions
 * it fills up the form with movie details
 * zod checks for updated information before saving
 * and displays the edit form and validation errors
 */

"use client";

import {z} from "zod";
import {useForm, SubmitHandler} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {movieSchema, MovieInput} from "@/schemas/movieSchema";
import {Movie} from "@/data/movies";

// form types and props
type Inputs = z.infer<typeof movieSchema>;

interface EditMovieFormProps {
    movie: Movie;
    onEdit: (id: number, data: MovieInput) => Promise<void>;
    onCancel: () => void;
}

// styles
const labelClass = "block text-sm font-medium text-slate-700 mb-1";
const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
const errorClass = "text-sm text-rose-600 mt-1";

const EditMovieForm = ({movie, onEdit, onCancel}: EditMovieFormProps) => {
    // fill in movie details
    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm<Inputs>({
        resolver: zodResolver(movieSchema),
        defaultValues: {
            title: movie.title,
            actors: movie.actors,
            releaseYear: movie.releaseYear
        }
    });

    // submit updated movie details
    const onSubmit: SubmitHandler<Inputs> = (data) => {
        onEdit(movie.id, data);
    };

    return (
        <div className = "max-w-2xl mx-auto p-6">
            <h2 className = "text-2xl font-bold text-slate-900">Edit Movie</h2>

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

                {/* form buttons */}
                <div className = "flex gap-3 mt-6">
                    <button
                    type = "button"
                    onClick = {onCancel}
                    className = "flex-1 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 cursor-pointer">
                        Cancel
                    </button>

                    <button
                    type = "submit"
                    className = "flex-1 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white cursor-pointer">
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditMovieForm;