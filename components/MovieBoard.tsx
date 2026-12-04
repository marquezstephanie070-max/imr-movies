/**
 * Name: Adrianne Shean Pacifico
 * Date: December 4, 2026
 * Description:
 * MovieBoard manages the movie list
 * it receives movies from the API
 * checks if the user is an admin
 * handles adding, editing, and deleting movies
 * displays the current movie list
 */

"use client"

import {useState, useEffect} from "react";
import {Movie} from "@/data/movies";
import {MovieInput} from "@/schemas/movieSchema";
import MovieList from "@/components/movielist";
import MovieForm from "@/components/MovieForm";
import EditMovieForm from "@/components/EditMovieForm";

const MovieBoard = () => {
    // movie state
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [editError, setEditError] = useState("");

    // load movies
    useEffect(() => {
        const loadMovies = async () => {
            setLoading(true);

            const response = await fetch("/api/movies");

            if (!response.ok) {
                setError("Could not load movies.");
                setLoading(false)
                return;
            }

            const data: Movie[] = await response.json();
            setMovies(data);
            setLoading(false);
        };

        loadMovies();
    }, []);

    // add movie to the list
    const handleAdded = (movie: Movie) => {
        setMovies([...movies, movie]);
    };

    // select a movie
    const handleSelect = (movie: Movie) => {
        setSelectedMovie(movie);
        setEditError("");
    };

    // update a movie
    const handleEdit = async (id: number, data: MovieInput) => {
        setEditError("");

        const response = await fetch("/api/movies/" + id, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
        });

        if (response.ok) {
            const updated: Movie = await response.json();

            setMovies(movies.map((movie) => movie.id === id ? updated : movie));
            setSelectedMovie(null);
        } else {
            const error = await response.json();
            setEditError(error.error);
        }
    };

    // cancel editing
    const handleCancel = () => {
        setSelectedMovie(null);
        setEditError("");
    };

    //delete a movie
    const handleDelete = async (id: number) => {

        const response = await fetch("/api/movies/" + id, {
            method: "DELETE",
        });

        if (response.ok) {
            setMovies(movies.filter((movie) => movie.id !== id));

            if (selectedMovie?.id === id) {
                setSelectedMovie(null);
            }
        } else {
            const error = await response.json();
            setEditError(error.error);
        }
    };

    return (
        <div>
            {/* admin forms */}
            {selectedMovie ? (
                <EditMovieForm
                key = {selectedMovie.id}
                movie = {selectedMovie}
                onEdit = {handleEdit}
                onCancel = {handleCancel}/>
            ) : (
                <MovieForm onAdded = {handleAdded}/>
            )}
            
            {/* edit errors */}
            {editError &&  (
                <p className = "text-sm text-rose-600 text-center">{editError}</p>
            )}

            {/* display movie list */}
            <MovieList
            movies = {movies}
            loading = {loading}
            error = {error}
            onEdit = {handleSelect}
            onDelete = {handleDelete}
            />
        </div>
    );
};

export default MovieBoard;