import { useState, useRef } from "react";
import { debounce } from "../utils/helpers";

export default function DebounceInput() {
  const [inputValue, setInputValue] = useState("");

  const logValue = useRef(
    debounce((value) => {
      console.log(value);
    }, 500)
  ).current;

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    logValue(value);
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-2xl shadow-md border border-gray-200">
      
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Part 1: Debounce Input
      </h2>

      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder="Type something..."
        className="
          w-full px-4 py-2 
          border border-gray-300 
          rounded-lg 
          text-sm 
          outline-none
          transition-all duration-200
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        "
      />

      <p className="mt-3 text-xs text-gray-500">
        Open console to see debounced output
      </p>
    </div>
  );
}
