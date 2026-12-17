"use client";
import { useState } from "react";

export default function Home() {
  const [counter, setCounter] = useState<number>(0);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-bold">Counter App</h1>
        <h4 className="text-lg font-medium">Click the button to increment the counter</h4>
        <p className="text-2xl font-bold">Counter: {counter}</p>
        <div className="flex gap-4">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full" onClick={() => setCounter(counter - 1)}>
            -
          </button>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full" onClick={() => setCounter(counter + 1)}>
            +
          </button>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full" onClick={() => setCounter(0)}>
            Reset
          </button>
        </div>
      </main>
    </div>
  );
}
