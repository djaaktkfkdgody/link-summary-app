"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleSummarize = async () => {
    const res = await fetch("http://localhost:8000/summarize", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url }),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <main className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        링크 오약 & 폴더 정리
      </h1>

      <input
        className="border p-2 w-full"
        placeholder="요약할 링크를 입력하세요"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button
        onClick={handleSummarize}
        className="mt-4 px-4 py-2 bg-black text-white"
      >
        요약하기
      </button>

      {result && (
        <div className="mt-6 border p-4">
          <h2 className="font-bold">{result.title}</h2>
          <p className="mt-2">{result.summary}</p>
          <span className="text-sm text-gray-500">
            카테고리 : {result.category}
          </span>
        </div>
      )}
    </main>
  );
}