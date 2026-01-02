export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-2xl fontn-bold">
        링크 오약 & 자동 폴더 정리
      </h1>

      <input
        className="border p-2 mt-4 w-full"
        placeholder="요약할 링크를 입력하세요"
      />

      <button className="mt-4 px-4 py-2 bg-black text-white">
        요약하기
      </button>
    </main>
  );
}