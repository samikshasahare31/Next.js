"use client";

import { useSearchParams } from 'next/navigation'
import React from 'react'

const ProductList = () => {
    const searchParams = useSearchParams();
    console.log("inside:", searchParams);
    const pages = searchParams.getAll('page');
    const category = searchParams.get('category');
    const entries = Object.fromEntries(searchParams.entries());

    console.log("pages:", pages);
    console.log("category:", category);
    console.log("entries:", entries);

    return (
        <><h1>
            Client-{category}
        </h1>
        </>
    )
}

export default ProductList
