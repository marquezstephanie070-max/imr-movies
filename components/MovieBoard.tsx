"use client"

import {useState, useEffect} from "react";
import {Movie} from "@/data/movies";
import {MovieInput} from "@/schemas/movieSchema";
import MovieList from "@/components/movielist";
import MovieForm from "@/components/MovieForm";
import EditMovieForm from "@/components/EditMovieForm";

const MovieBoard = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [editError, setEditError] = useState("");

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

    const handleAdded = (movie: Movie) => {
        setMovies([...movies, movie]);
    };

    const handleSelect = (movie: Movie) => {
        setSelectedMovie(movie);
        setEditError("");
    };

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
            setEditError("The server refused it (" + response.status + ").")
        }
    };

    const handleCancel = () => {
        setSelectedMovie(null);
        setEditError("");
    };

    const handleDelete = async (id: number) => {
        const response = await fetch("/api/movies/" + id, {
            method: "DELETE"
        });

        if (response.ok) {
            setMovies(movies.filter((movie) => movie.id !== id));
        }
    };

    return (
        <div>
            {selectedMovie ? (
                <EditMovieForm
                key = {selectedMovie.id}
                movie = {selectedMovie}
                onEdit = {handleEdit}
                onCancel = {handleCancel}/>
            ) : (
                <MovieForm onAdded = {handleAdded}/>
            )}
            
            {editError &&  (
                <p className = "text-sm text-rose-600 text-center">{editError}</p>
            )}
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