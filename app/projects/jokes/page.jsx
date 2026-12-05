"use client";

import { useEffect } from "react";

const RandomJokes = () => {
    const URL = "https://official-joke-api.appspot.com/random_joke"
    const fetchRandomJokes = async () => {
        const res = await fetch(URL);
        // const data
    };

    useEffect(() => {
        fetchRandomJokes();
    }, [])
}
export default RandomJokes;
