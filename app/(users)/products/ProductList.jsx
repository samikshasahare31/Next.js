"use client";

import { useSearchParams } from 'next/navigation'
import React from 'react'

const ProductList = () => {
    const searchParams = useSearchParams;
    console.log("inside:", searchParams);

    return (
        <><h1>
            Client
        </h1>
        </>
    )
}

export default ProductList
