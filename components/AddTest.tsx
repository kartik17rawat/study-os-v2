"use client";

import { useState } from "react";
import { Test } from "@/types/test";

interface AddTestProps {
  onAdd: (test: Test) => void;
}

export default function AddTest({
  onAdd,
}: AddTestProps) {
  const [name, setName] = useState("");
  const [physics, setPhysics] = useState(0);
  const [chemistry, setChemistry] = useState(0);
  const [maths, setMaths] = useState(0);
  const [percentile, setPercentile] = useState(0);
  const [accuracy, setAccuracy] = useState(0);

  function handleSubmit() {
    const total = physics + chemistry + maths;

    const test: Test = {
      id: crypto.randomUUID(),
      name,
      date: new Date().toISOString().split("T")[0],
      physics,
      chemistry,
      maths,
      total,
      percentile,
      accuracy,
      attempted: 0,
      correct: 0,
      wrong: 0,
      weakTopics: [],
      strongTopics: [],
      notes: "",
    };

    onAdd(test);

    setName("");
    setPhysics(0);
    setChemistry(0);
    setMaths(0);
    setPercentile(0);
    setAccuracy(0);
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-4">

      <h2 className="text-2xl font-bold">
        ➕ Add New Test
      </h2>

      <input
        className="w-full border rounded-lg p-3"
        placeholder="Test Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div className="grid grid-cols-3 gap-4">

        <input
          type="number"
          className="border rounded-lg p-3"
          placeholder="Physics"
          value={physics}
          onChange={(e) => setPhysics(Number(e.target.value))}
        />

        <input
          type="number"
          className="border rounded-lg p-3"
          placeholder="Chemistry"
          value={chemistry}
          onChange={(e) => setChemistry(Number(e.target.value))}
        />

        <input
          type="number"
          className="border rounded-lg p-3"
          placeholder="Maths"
          value={maths}
          onChange={(e) => setMaths(Number(e.target.value))}
        />

      </div>

      <div className="grid grid-cols-2 gap-4">

        <input
          type="number"
          className="border rounded-lg p-3"
          placeholder="Percentile"
          value={percentile}
          onChange={(e) => setPercentile(Number(e.target.value))}
        />

        <input
          type="number"
          className="border rounded-lg p-3"
          placeholder="Accuracy"
          value={accuracy}
          onChange={(e) => setAccuracy(Number(e.target.value))}
        />

      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-green-600 text-white rounded-lg py-3 font-bold"
      >
        Save Test
      </button>

    </div>
  );
}