
import { User, Users, Star, TrendingUp } from "lucide-react";

const DataCard = async ({ userName }) => {

    const res = await fetch(
        `https://api.genderize.io/?name=${encodeURIComponent(userName)}`
    );

    const userData = await res.json();

    console.log(userData);

    const isMale = userData.gender === "male";
    const confidencePercentage = userData.probability * 100;

    await new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, 3000);
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">

            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full relative overflow-hidden">


                <div
                    className={`absolute top-0 right-0 w-32 h-32 ${isMale ? "bg-blue-100" : "bg-pink-100"
                        } rounded-full -translate-y-16 translate-x-16`}
                ></div>

                <div
                    className={`absolute bottom-0 left-0 w-32 h-32 ${isMale ? "bg-blue-50" : "bg-pink-50"
                        } rounded-full translate-y-16 -translate-x-16`}
                ></div>


                <div className="relative z-10">

                    <div className="flex justify-center mb-6">

                        <div
                            className={`p-5 rounded-full ${isMale
                                    ? "bg-blue-100 text-blue-600"
                                    : "bg-pink-100 text-pink-600"
                                }`}
                        >
                            {isMale ? (
                                <User size={45} />
                            ) : (
                                <Users size={45} />
                            )}
                        </div>

                    </div>

                    <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
                        Gender Prediction
                    </h2>

                    <p className="text-gray-500 text-center mb-8">
                        Based on the name you entered
                    </p>


                    <div className="bg-gray-50 rounded-xl p-4 mb-4 text-center">

                        <p className="text-sm text-gray-500 mb-1">
                            Name
                        </p>

                        <h3 className="text-2xl font-bold text-gray-800 capitalize">
                            {userData.name}
                        </h3>

                    </div>


                    <div
                        className={`rounded-xl p-5 mb-4 text-center ${isMale
                                ? "bg-blue-50"
                                : "bg-pink-50"
                            }`}
                    >

                        <p className="text-sm text-gray-500 mb-2">
                            Predicted Gender
                        </p>

                        <h3
                            className={`text-3xl font-bold capitalize ${isMale
                                    ? "text-blue-600"
                                    : "text-pink-600"
                                }`}
                        >
                            {userData.gender || "Unknown"}
                        </h3>

                    </div>


                    <div className="bg-gray-50 rounded-xl p-4 mb-4">

                        <div className="flex justify-between items-center mb-3">

                            <span className="text-gray-600 font-medium">
                                Confidence Level
                            </span>

                            <span className="font-bold text-gray-800">
                                {confidencePercentage}%
                            </span>

                        </div>

                        <div className="w-full bg-gray-200 rounded-full h-3">

                            <div
                                className={`h-3 rounded-full ${isMale
                                        ? "bg-blue-500"
                                        : "bg-pink-500"
                                    }`}
                                style={{
                                    width: `${confidencePercentage}%`
                                }}
                            ></div>

                        </div>

                    </div>


                    <div className="grid grid-cols-2 gap-3">

                        <div className="bg-purple-50 p-4 rounded-xl text-center">

                            <Users className="mx-auto text-purple-600 mb-2" size={24} />

                            <p className="text-sm text-gray-500">
                                Count
                            </p>

                            <h3 className="text-xl font-bold text-purple-700">
                                {userData.count}
                            </h3>

                        </div>

                        <div className="bg-amber-50 p-4 rounded-xl text-center">

                            <Star className="mx-auto text-amber-500 mb-2" size={24} />

                            <p className="text-sm text-gray-500">
                                Accuracy
                            </p>

                            <h3 className="text-xl font-bold text-amber-600">
                                {confidencePercentage.toFixed(0)}%
                            </h3>

                        </div>

                    </div>

                    <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-400">

                        <TrendingUp size={18} />

                        <p>
                            Powered by Genderize API
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default DataCard;
