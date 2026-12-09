
import { Suspense } from "react";
import DataCard from "./DataCard";

const DataCardSkeleton = () => (
    <>
        <style>{`
            .hg-section {
                width: 100%;
                height: 100%;
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
            }

            .hg-circle {
                position: relative;
                width: 130px;
                height: 130px;
                background: rgb(71, 60, 60);
                border-radius: 50%;
            }

            .hg-glass {
                position: absolute;
                inset: 0;
                margin: auto;
                width: 46px;
                height: 68px;
                transform-origin: center;
                animation: hgFlip 3s infinite;
            }

            .hg-bulb-top, .hg-bulb-bottom {
                position: absolute;
                left: 0;
                width: 46px;
                height: 31px;
                background: #777;
                overflow: hidden;
            }

            .hg-bulb-top {
                top: 0;
                border-radius: 0 0 50% 50%;
            }

            .hg-bulb-bottom {
                bottom: 0;
                border-radius: 50% 50% 0 0;
            }

            .hg-sand-top, .hg-sand-bottom {
                position: absolute;
                left: 0;
                bottom: 0;
                width: 100%;
                background: #ddd;
            }

            .hg-sand-top {
                height: 100%;
                animation: hgSandTop 3s infinite linear;
            }

            .hg-sand-bottom {
                height: 0;
                animation: hgSandBottom 3s infinite linear;
            }

            .hg-stream {
                position: absolute;
                left: 22px;
                top: 28px;
                width: 2px;
                height: 39px;
                background: #ddd;
                animation: hgStream 3s infinite linear;
            }

            .hg-cap-top, .hg-cap-bottom {
                position: absolute;
                left: -2px;
                width: 50px;
                height: 4px;
                background: #999;
                border-radius: 2px;
                z-index: 2;
            }

            .hg-cap-top { top: 0; }
            .hg-cap-bottom { bottom: 0; }

            @keyframes hgFlip {
                0%, 80% { transform: rotate(0deg); }
                100% { transform: rotate(180deg); }
            }

            @keyframes hgSandTop {
                0% { height: 100%; }
                80%, 100% { height: 0; }
            }

            @keyframes hgSandBottom {
                0% { height: 0; }
                80%, 100% { height: 100%; }
            }

            @keyframes hgStream {
                0%, 76% { opacity: 1; }
                80%, 100% { opacity: 0; }
            }
        `}</style>

        <div className="hg-section">
            <div className="hg-circle">
                <div className="hg-glass">
                    <div className="hg-bulb-top">
                        <div className="hg-sand-top"></div>
                    </div>
                    <div className="hg-bulb-bottom">
                        <div className="hg-sand-bottom"></div>
                    </div>
                    <div className="hg-stream"></div>
                    <div className="hg-cap-top"></div>
                    <div className="hg-cap-bottom"></div>
                </div>
            </div>
        </div>
    </>
);

export default async function DataFetchServer({ searchParams }) {

    const params = await searchParams;
    const userName = params.name;

    if (!userName) {
        return <h2>No Name Provided!</h2>;
    }

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

            {/* LEFT SIDE - No waiting */}
            <div className="bg-[#0d0d0d] text-white flex items-center justify-center p-10">
                <h2 className="text-xl leading-relaxed">
                    Hii, I am 1st component. In Loading.jsx I have to wait
                    but in Suspense I don't. I support partial rendering.
                    This means you can show a fallback UI while the
                    rest of your application renders.
                </h2>
            </div>

            {/* RIGHT SIDE - Hourglass + DataCard */}
            <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">

                <Suspense fallback={<DataCardSkeleton />}>
                    <DataCard userName={userName} />
                </Suspense>

            </div>

        </div>
    );
}



// import { Suspense } from "react";
// import DataCard from "./DataCard";

// const DataFetchServer = async (props) => {

//     const searchParams = await props.searchParams;
//     const userName = searchParams.name;

//     if (!userName) {
//         return (
//             <div className="flex justify-center items-center h-full">
//                 <h2 className="text-xl font-bold">
//                     No Name Provided!
//                 </h2>
//             </div>
//         );
//     }

//     return (
//         <div className="grid grid-cols-2 gap-3 h-full">

//             <div className="h-full flex justify-center items-center">
//                 <h2>
//                     Hii, I am 1st component. In Loading.jsx I have to wait
//                     but in Suspense I don't. I support partial rendering.
//                     This means you can show a fallback UI (like a loading
//                     spinner or skeleton) for specific components while the
//                     rest of your application renders and remains interactive.
//                 </h2>
//             </div>
//             <Suspense>
//                 <DataCard userName={userName} />
//             </Suspense>
//         </div>
//     );
// };

// export default DataFetchServer;






// import { User, Users, Star, TrendingUp } from "lucide-react";

// const DataFetchServer = async (props) => {
//     const searchParams = await props.searchParams;
//     const userName = searchParams.name;

//     await new Promise((resolve) => {
//         setTimeout(() => {
//             resolve();
//         }, 3000);
//     })

//     if (!userName) {
//         return (
//             <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
//                 <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full">
//                     <div className="text-center">
//                         <h1 className="text-2xl font-bold text-gray-800 mb-4">
//                             No Name Provided
//                         </h1>
//                         <p className="text-gray-600">
//                             Please add ?name=yourname to the URL.
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     const res = await fetch(
//         `https://api.genderize.io/?name=${encodeURIComponent(userName)}`
//     );

//     const userData = await res.json();

//     console.log(userData);

//     const isMale = userData.gender === "male";
//     const confidencePercentage = userData.probability * 100;

//     const accuracy =
//         confidencePercentage >= 90
//             ? "High Accuracy"
//             : confidencePercentage >= 70
//                 ? "Moderate Accuracy"
//                 : "Low Accuracy";

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">

//             <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full relative overflow-hidden">

//                 {/* Background Decoration */}
//                 <div
//                     className={`absolute top-0 right-0 w-32 h-32 ${isMale ? "bg-blue-100" : "bg-pink-100"
//                         } rounded-full -translate-y-16 translate-x-16 opacity-50`}
//                 ></div>

//                 <div
//                     className={`absolute bottom-0 left-0 w-24 h-24 ${isMale ? "bg-blue-50" : "bg-pink-50"
//                         } rounded-full translate-y-12 -translate-x-12 opacity-50`}
//                 ></div>

//                 <div className="relative z-10">

//                     {/* Avatar Section */}
//                     <div className="text-center mb-6">

//                         <div
//                             className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4 ${isMale
//                                 ? "bg-gradient-to-br from-blue-400 to-blue-600"
//                                 : "bg-gradient-to-br from-pink-400 to-pink-600"
//                                 } shadow-lg`}
//                         >
//                             <User
//                                 className="w-12 h-12 text-white"
//                                 strokeWidth={1.5}
//                             />
//                         </div>

//                         <h1 className="text-3xl font-bold text-gray-800 mb-2 capitalize">
//                             {userData.name}
//                         </h1>

//                         <div
//                             className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${isMale
//                                 ? "bg-blue-100 border border-blue-200 text-blue-800"
//                                 : "bg-pink-100 border border-pink-200 text-pink-800"
//                                 }`}
//                         >
//                             <span
//                                 className={`w-2 h-2 rounded-full mr-2 ${isMale ? "bg-blue-500" : "bg-pink-500"
//                                     }`}
//                             ></span>

//                             {userData.gender
//                                 ? userData.gender.charAt(0).toUpperCase() +
//                                 userData.gender.slice(1)
//                                 : "Unknown"}
//                         </div>
//                     </div>

//                     {/* Confidence Section */}
//                     <div className="bg-gray-50 rounded-xl p-4 mb-4">

//                         <div className="flex items-center justify-between mb-2">

//                             <div className="flex items-center text-gray-600">
//                                 <Star className="w-4 h-4 mr-2" />
//                                 <span className="text-sm font-medium">
//                                     Confidence
//                                 </span>
//                             </div>

//                             <span className="font-bold text-gray-800">
//                                 {confidencePercentage.toFixed(0)}%
//                             </span>

//                         </div>

//                         <div className="w-full bg-gray-200 rounded-full h-3">
//                             <div
//                                 className={`h-3 rounded-full ${isMale ? "bg-blue-500" : "bg-pink-500"
//                                     }`}
//                                 style={{
//                                     width: `${confidencePercentage}%`,
//                                 }}
//                             ></div>
//                         </div>
//                     </div>

//                     {/* Data Sample Size */}
//                     <div className="bg-gray-50 rounded-xl p-4 mb-4">

//                         <div className="flex items-center justify-between">

//                             <div className="flex items-center text-gray-600">
//                                 <TrendingUp className="w-4 h-4 mr-2" />
//                                 <span className="text-sm font-medium">
//                                     Data Sample Size
//                                 </span>
//                             </div>

//                             <span className="font-bold text-gray-800">
//                                 {userData.count?.toLocaleString() ?? 0}
//                             </span>

//                         </div>
//                     </div>

//                     {/* Accuracy Section */}
//                     <div className="bg-green-50 border border-green-200 rounded-xl p-4">

//                         <div className="flex items-center text-green-800">

//                             <Users className="w-4 h-4 mr-2" />

//                             <span className="text-sm font-medium">
//                                 {accuracy}
//                             </span>

//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default DataFetchServer;


