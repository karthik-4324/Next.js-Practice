import RefreshButton from "./RefreshButton";
export default async function DataFetchingPage() {
  console.log("Server Component executed!");
  const response = await fetch("https://dummyjson.com/posts");

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const data = await response.json();

  return (
    <main>
      <h1>Data Fetching Exercise</h1>

      {data.posts.map((post) => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </article>
      ))}
      <RefreshButton />
    </main>
  );
}
