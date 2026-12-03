"use client"

import {useState, useEffect} from "react";
import {Movie} from "@/data/movies";
import MovieList from "@/components/movielist";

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

    return (
        <MovieList
        movies = {movies}
        loading = {loading}
        error = {error}
        />
    );
};

export default MovieBoard;