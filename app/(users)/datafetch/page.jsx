const DataFetch = async () => {
    return (
        <h1>Data Fetching</h1>
    )
}
export default DataFetch;



// import { Suspense } from "react";
// import DataCard from "./servercomp/DataCard";
// // import DataCard from "./DataCard";

// const DataFetchServer = async ({ searchParams }) => {

//     const params = await searchParams;
//     const userName = params.name;

//     if (!userName) {
//         return (
//             <div className="min-h-screen flex items-center justify-center">
//                 <h2>No Name Provided!</h2>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

//             {/* LEFT SIDE - Renders immediately */}
//             <div className="bg-[#0d0d0d] text-white flex items-center justify-center p-10">

//                 <h2 className="text-lg leading-relaxed">
//                     Hi, I am 1st component. In Loading.jsx I have to wait
//                     but in Suspense I don't. I support partial rendering.
//                     This means you can show a fallback UI for specific
//                     components while the rest of your application renders
//                     and remains interactive.
//                 </h2>

//             </div>

//             {/* RIGHT SIDE - Suspense */}
//             <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-6">

//                 <Suspense fallback={
//                     <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-sm text-center">
//                         <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>

//                         <h2 className="text-gray-700 font-semibold">
//                             Loading {userName}'s information...
//                         </h2>
//                     </div>
//                 }>

//                     <DataCard userName={userName} />

//                 </Suspense>

//             </div>

//         </div>
//     );
// };

// export default DataFetchServer;




// // import { Suspense } from "react";
// // import DataCard from "./DataCard";

// // const DataFetchServer = async ({ searchParams }) => {

// //     const params = await searchParams;
// //     const userName = params.name;

// //     if (!userName) {
// //         return <h2>No Name Provided!</h2>;
// //     }

// //     return (
// //         <div className="min-h-screen grid grid-cols-2">

// //             {/* Left Component */}
// //             <div className="bg-[#0d0d0d] text-white flex items-center justify-center p-10">

// //                 <h2 className="text-lg">
// //                     I am 1st component. In Loading.jsx I have to wait
// //                     but in Suspense I don't. I support partial rendering.
// //                     This means you can show a fallback UI while the
// //                     rest of your application renders.
// //                 </h2>

// //             </div>

// //             {/* Right Component */}
// //             <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">

// //                 <Suspense fallback={
// //                     <h2 className="text-black text-xl">
// //                         Loading Data...
// //                     </h2>
// //                 }>
// //                     <DataCard userName={userName} />
// //                 </Suspense>

// //             </div>

// //         </div>
// //     );
// // };

// // export default DataFetchServer;




// // import { Suspense } from "react";
// // import DataCard from "./DataCard";

// // const DataFetchServer = async (props) => {

// //     const searchParams = await props.searchParams;
// //     const userName = searchParams.name;

// //     if (!userName) {
// //         return (
// //             <div className="flex justify-center items-center h-full">
// //                 <h2 className="text-xl font-bold">
// //                     No Name Provided!
// //                 </h2>
// //             </div>
// //         );
// //     }

// //     return (
// //         <div className="grid grid-cols-2 gap-3 h-full">

// //             <div className="h-full flex justify-center items-center">
// //                 <h2>
// //                     Hii, I am 1st component. In Loading.jsx I have to wait
// //                     but in Suspense I don't. I support partial rendering.
// //                     This means you can show a fallback UI (like a loading
// //                     spinner or skeleton) for specific components while the
// //                     rest of your application renders and remains interactive.
// //                 </h2>
// //             </div>
// //             <Suspense>
// //                 <DataCard userName={userName} />
// //             </Suspense>
// //         </div>
// //     );
// // };

// // export default DataFetchServer;



