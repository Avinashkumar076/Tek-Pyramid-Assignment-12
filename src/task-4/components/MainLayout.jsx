import { useEffect } from "react";
import "../utils/polyfills";
import DebounceInput from "./DebounceInput";
import ThrottleScroll from "./ThrottleScroll";
import { User } from "../utils/User";

export default function MainLayout() {
  useEffect(() => {

    const numbers = [10, 20, 30];
    const multiplied = numbers.myMap((num) => num * 2);
    console.log("myMap Output:", multiplied);

    const dev = new User("Avinash");
    console.log(dev.greet());
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">

      <div className="max-w-3xl mx-auto text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Task 4: Performance + Polyfills
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          Debounce, Throttle, Polyfills & Prototypes
        </p>
      </div>

      <div className="flex flex-col gap-6 items-center">
        <DebounceInput />
        <ThrottleScroll />
      </div>


      <div className="max-w-md mx-auto mt-10 p-5 bg-white rounded-xl shadow border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-700 mb-2">
          Part 3 & 4: Console Output
        </h2>
        <p className="text-sm text-gray-500">
          Check browser console for <span className="font-medium text-gray-700">myMap</span> and{" "}
          <span className="font-medium text-gray-700">User prototype</span> logs.
        </p>
      </div>

    </div>
  );
}
