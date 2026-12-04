"use client"

import {useState, useEffect, useContext} from "react";
import {AuthContext} from "@/components/AuthProvider";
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

    const {session} = useContext(AuthContext);

    const myId = session ? session.user.id : "";
    const isAdmin = myId === "96764ce1-4e22-443e-9d95-72cb3ed5d6ca";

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

        if (!session) {
            return;
        }

        const response = await fetch("/api/movies/" + id, {
            method: "PATCH",
            headers: {"Content-Type": "application/json", Authorization: "Bearer " + session.access_token},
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

    const handleCancel = () => {
        setSelectedMovie(null);
        setEditError("");
    };

    const handleDelete = async (id: number) => {
        if (!session) {
            return;
        }

        const response = await fetch("/api/movies/" + id, {
            method: "DELETE",
            headers: {Authorization: "Bearer " + session.access_token}
        });

        if (response.ok) {
            setMovies(movies.filter((movie) => movie.id !== id));

            if (selectedMovie?.id === id) {
                setSelectedMovie(null);
            }
        }
    };

    return (
        <div>
            {isAdmin && (
                selectedMovie ? (
                    <EditMovieForm
                    key = {selectedMovie.id}
                    movie = {selectedMovie}
                    onEdit = {handleEdit}
                    onCancel = {handleCancel}/>
                ) : (<MovieForm onAdded = {handleAdded}/>)
            )}
            
            
            {isAdmin && editError &&  (
                <p className = "text-sm text-rose-600 text-center">{editError}</p>
            )}
            <MovieList
            movies = {movies}
            loading = {loading}
            error = {error}
            onEdit = {isAdmin? handleSelect : undefined}
            onDelete = {isAdmin? handleDelete : undefined}
            />
        </div>
    );
};

export default MovieBoard;