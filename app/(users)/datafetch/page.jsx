
import { Suspense } from "react";
import DataCard from "./DataCard";

const DataFetchServer = async (props) => {

    const searchParams = await props.searchParams;
    const userName = searchParams.name;

    if (!userName) {
        return (
            <div className="flex justify-center items-center h-full">
                <h2 className="text-xl font-bold">
                    No Name Provided!
                </h2>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-3 h-full">

            <div className="h-full flex justify-center items-center">
                <h2>
                    Hii, I am 1st component. In Loading.jsx I have to wait
                    but in Suspense I don't. I support partial rendering.
                    This means you can show a fallback UI (like a loading
                    spinner or skeleton) for specific components while the
                    rest of your application renders and remains interactive.
                </h2>
            </div>
            <Suspense>
                <DataCard userName={userName} />
            </Suspense>
        </div>
    );
};

export default DataFetchServer;



