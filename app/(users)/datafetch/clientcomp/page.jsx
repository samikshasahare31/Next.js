"use client";

import { User, Users, Star, TrendingUp } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const DataFetchServer = () => {
    const [userInfo, setUserInfo] = useState({});
    const searchParams = useSearchParams()
    const userName = searchParams.get("name");

    if (!userName) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-800 mb-4">
                            No Name Provided
                        </h1>
                        <p className="text-gray-600">
                            Please add ?name=yourname to the URL.
                        </p>
                    </div>
                </div>
            </div>
        );
    }



    useEffect(() => {
        const revealUserGender = async () => {
            const res = await fetch(`https://api.genderize.io/?name=${encodeURIComponent(userName)}`);
            const userInfo = await res.json();
            console.log(userInfo);
            setUserInfo(userInfo);
        };
        revealUserGender()
    }, [])


    if (!userInfo.gender) return null;

    const isMale = userInfo.gender === "male";
    const confidencePercentage = userInfo.probability * 100;


    const accuracy =
        confidencePercentage >= 90
            ? "High Accuracy"
            : confidencePercentage >= 70
                ? "Moderate Accuracy"
                : "Low Accuracy";

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">

            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full relative overflow-hidden">

                {/* Background Decoration */}
                <div
                    className={`absolute top-0 right-0 w-32 h-32 ${isMale ? "bg-blue-100" : "bg-pink-100"
                        } rounded-full -translate-y-16 translate-x-16 opacity-50`}
                ></div>

                <div
                    className={`absolute bottom-0 left-0 w-24 h-24 ${isMale ? "bg-blue-50" : "bg-pink-50"
                        } rounded-full translate-y-12 -translate-x-12 opacity-50`}
                ></div>

                <div className="relative z-10">

                    {/* Avatar Section */}
                    <div className="text-center mb-6">

                        <div
                            className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 ${isMale
                                ? "bg-gradient-to-br from-blue-400 to-blue-600"
                                : "bg-gradient-to-br from-pink-400 to-pink-600"
                                } shadow-lg`}
                        >
                            <User
                                className="w-12 h-12 text-white"
                                strokeWidth={1.5}
                            />
                        </div>

                        <h1 className="text-3xl font-bold text-gray-800 mb-2 capitalize">
                            {userInfo.name}
                        </h1>

                        <div
                            className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${isMale
                                ? "bg-blue-100 border border-blue-200 text-blue-800"
                                : "bg-pink-100 border border-pink-200 text-pink-800"
                                }`}
                        >
                            <span
                                className={`w-2 h-2 rounded-full mr-2 ${isMale ? "bg-blue-500" : "bg-pink-500"
                                    }`}
                            ></span>

                            {userInfo.gender
                                ? userInfo.gender.charAt(0).toUpperCase() +
                                userInfo.gender.slice(1)
                                : "Unknown"}
                        </div>
                    </div>

                    {/* Confidence Section */}
                    <div className="bg-gray-50 rounded-xl p-4 mb-4">

                        <div className="flex items-center justify-between mb-2">

                            <div className="flex items-center text-gray-600">
                                <Star className="w-4 h-4 mr-2" />
                                <span className="text-sm font-medium">
                                    Confidence
                                </span>
                            </div>

                            <span className="font-bold text-gray-800">
                                {confidencePercentage.toFixed(0)}%
                            </span>

                        </div>

                        <div className="w-full bg-gray-200 rounded-full h-3">
                            <div
                                className={`h-3 rounded-full ${isMale ? "bg-blue-500" : "bg-pink-500"
                                    }`}
                                style={{
                                    width: `${confidencePercentage}%`,
                                }}
                            ></div>
                        </div>
                    </div>

                    {/* Data Sample Size */}
                    <div className="bg-gray-50 rounded-xl p-4 mb-4">

                        <div className="flex items-center justify-between">

                            <div className="flex items-center text-gray-600">
                                <TrendingUp className="w-4 h-4 mr-2" />
                                <span className="text-sm font-medium">
                                    Data Sample Size
                                </span>
                            </div>

                            <span className="font-bold text-gray-800">
                                {userInfo.count?.toLocaleString() ?? 0}
                            </span>

                        </div>
                    </div>

                    {/* Accuracy Section */}
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4">

                        <div className="flex items-center text-green-800">

                            <Users className="w-4 h-4 mr-2" />

                            <span className="text-sm font-medium">
                                {accuracy}
                            </span>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default DataFetchServer;
