/**
 * Name: Stephanie Marquez
 * Date: November 27, 2026
 * Program: IMR Movie Management System - Movie List
 *
 * This component displays the movies available in the system.
 * It receives movie records containing titles, actors and release years.
 * It checks the loading, error and empty states before displaying records.
 * Movie records are processed using the map function.
 * The output is a responsive movie table or an appropriate status message.
 */

// Movie data structure
type Movie = {
    id: number;
    title: string;
    actors: string;
    releaseYear: number;
};

// Component properties
type MovieListProps = {
    movies?: Movie[];
    loading?: boolean;
    error?: string | null;
    onEdit?: (movie: Movie) => void;
    onDelete?: (id: number) => void;
};

// Temporary movie records
const sampleMovies: Movie[] = [
    {
        id: 1,
        title: "Interstellar",
        actors: "Matthew McConaughey, Anne Hathaway",
        releaseYear: 2014,
    },
    {
        id: 2,
        title: "Titanic",
        actors: "Leonardo DiCaprio, Kate Winslet",
        releaseYear: 1997,
    },
    {
        id: 3,
        title: "Barbie",
        actors: "Margot Robbie, Ryan Gosling",
        releaseYear: 2023,
    },
    {
        id: 4,
        title: "Avengers: Endgame",
        actors: "Robert Downey Jr., Chris Evans",
        releaseYear: 2019,
    },
];

export default function MovieList({
    movies = sampleMovies,
    loading = false,
    error = null,
    onEdit,
    onDelete,
}: MovieListProps) {
    return (
        <section className="max-w-7xl mx-auto px-8 py-12">

            {/* Page heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">
                    Movie Collection
                </h1>

                <p className="text-gray-500 mt-2">
                    Browse the IMR movie database.
                </p>
            </div>

            {/* Loading state */}
            {loading ? (
                <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                    <p className="text-gray-500">
                        Loading movies...
                    </p>
                </div>

            /* Error state */
            ) : error ? (
                <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
                    <p className="text-red-600">
                        {error}
                    </p>
                </div>

            /* Empty state */
            ) : movies.length === 0 ? (
                <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                    <h2 className="text-xl font-semibold text-slate-900">
                        No movies found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        There are currently no movies in the database.
                    </p>
                </div>

            /* Movie information table */
            ) : (
                <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                    <table className="w-full text-left">

                        <thead className="bg-slate-900 text-white">
                            <tr>
                                <th className="p-4">Movie Title</th>
                                <th className="p-4">Actors</th>
                                <th className="p-4">Release Year</th>
                                <th className = "px-4 py-3 text-left">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {movies.map((movie) => (
                                <tr
                                    key={movie.id}
                                    className="bg-white border-b border-gray-200 hover:bg-gray-50 text-slate-800"
                                >
                                    <td className="p-4 font-semibold">
                                        {movie.title}
                                    </td>

                                    <td className="p-4">
                                        {movie.actors}
                                    </td>

                                    <td className="p-4">
                                        {movie.releaseYear}
                                    </td>

                                    <td className = "px-4">
                                        <div className = "flex gap-2">
                                            {onEdit && (
                                                <button
                                                type = "button"
                                                onClick = {() => onEdit(movie)}
                                                className = "rounded-lg bg-blue-600 px-4 py-2 text-white cursor-pointer">
                                                    Edit
                                                </button>
                                            )}

                                            {onDelete && (
                                                <button
                                                type = "button"
                                                onClick = {() => onDelete(movie.id)}
                                                className = "rounded-lg bg-red-600 px-4 py-2 text-white cursor-pointer">
                                                    Delete
                                                </button>
                                            )}
                                        </div>
                                        
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            )}

        </section>
    );
}