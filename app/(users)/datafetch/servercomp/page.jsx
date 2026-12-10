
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


