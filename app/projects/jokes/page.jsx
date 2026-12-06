"use client";

import { useEffect } from "react";

const RandomJokes = () => {
    const URL = "https://official-joke-api.appspot.com/random_joke"
    const fetchRandomJokes = async () => {
        const res = await fetch(URL);
      console.log(res);
      
    };

    useEffect(() => {
        fetchRandomJokes();
    }, [])
}
export default RandomJokes;
