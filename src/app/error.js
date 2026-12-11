"use client"; // Error components must be Client Components

export default function Error() {
  return (
    <div>
      <h2>Something went wrong! 222</h2>
      {/* <p>{error.message}</p> */}
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
