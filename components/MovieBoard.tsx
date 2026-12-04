"use client"

import {useState, useEffect} from "react";
import {Movie} from "@/data/movies";
import {MovieInput} from "@/schemas/movieSchema";
import MovieList from "@/components/movielist";
import MovieForm from "@/components/MovieForm";

const MovieBoard = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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

    const handleEdit = async (id: number, data: MovieInput) => {
        const response = await fetch("/api/movies/" + id, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
        });

        if (response.ok) {
            const updated: Movie = await response.json();

            setMovies(movies.map((movie) => movie.id === id ? updated : movie));
        }
    }

    return (
        <div>
            <MovieForm onAdded = {handleAdded}/>
            <MovieList
            movies = {movies}
            loading = {loading}
            error = {error}/>
        </div>
    );
};

export default MovieBoard;