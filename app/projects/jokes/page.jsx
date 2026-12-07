
"use client";

import { useEffect, useState } from "react";

const RandomJokes = () => {
    const [randomJokes, setRandomJokes] = useState({});
    const [showJokes, setShowJokes] = useState(true);

    const URL = "https://v2.jokeapi.dev/joke/Any?type=twopart";

    const fetchRandomJokes = async () => {
        try {
            const res = await fetch(URL);

            if (!res.ok) {
                throw new Error("Failed to fetch jokes");
            }

            const data = await res.json();

            console.log(data);
            setRandomJokes(data);
            setShowJokes(true);

        } catch (error) {
            console.log("Error:", error.message);
        }
    };

    useEffect(() => {
        fetchRandomJokes();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">

            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full border-2 border-amber-200">

                <div className="text-center">

                    <div className="text-6xl mb-4">😂☕</div>

                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Random Jokes Generator
                    </h2>

                    <div className="space-y-4">

                        <p className="text-lg text-gray-700 font-medium">
                            {randomJokes.setup || "Loading joke..."}
                        </p>

                        {showJokes ? (
                            <button
                                onClick={() => setShowJokes(false)}
                                className="bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md cursor-pointer hover:shadow-lg"
                            >
                                Reveal Punchline
                            </button>
                        ) : (
                            <div className="animate-fade-in">

                                <p className="text-xl text-amber-700 font-bold bg-amber-50 p-4 rounded-lg border-2 border-amber-200">
                                    {randomJokes.delivery}
                                </p>

                                <button
                                    onClick={() => setShowJokes(true)}
                                    className="mt-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 cursor-pointer"
                                >
                                    Hide Punchline
                                </button>

                            </div>
                        )}

                    </div>

                    <div>
                        <button
                            onClick={fetchRandomJokes}
                            className="text-amber-700 font-bold bg-amber-50 px-4 py-2 mt-4 rounded-lg border-2 border-amber-200 cursor-pointer hover:shadow-lg"
                        >
                            Next Joke
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};
export default RandomJokes;

