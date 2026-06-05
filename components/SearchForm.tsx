"use strict";
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchForm({ defaultValue }: { defaultValue?: string }) {
  const router = useRouter();
  const [input, setInput] = useState(defaultValue || "");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) {
      router.push("/"); // Reset to ip if serch cleared
    } else {
      router.push(`/?city=${encodeURIComponent(input.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search for a city..."
        className="border p-2 rounded w-full max-w-md"
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Search
      </button>
    </form>
  );
}