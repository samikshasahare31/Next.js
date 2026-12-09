import { db } from "@/config/db.js";
import React from 'react'

const StaticPage = async () => {
    const [doctors] = await db.execute('select * from doctors');
    console.log("static doctors");

    return (
        <>
            <ul>
                {
                    doctors.map((doctors) => {
                        return <li key={doctors.doctors_id}>{doctors.first_name}</li>;

                    })}
            </ul>
        </>
    )
}

export default StaticPage;
