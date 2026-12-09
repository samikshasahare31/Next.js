import { db } from "@/config/db.js";
import React from 'react'
export const dynamic = "force-dynamic";

const DynamicPage = async () => {
    const [doctors] = await db.execute('select * from doctors');
    console.log("dynamic doctors");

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

export default DynamicPage;
