export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    const body = await request.json();

    const response = await fetch(`https://dummyjson.com/posts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      return Response.json(
        { error: "Failed to update post on DummyJSON" },
        { status: response.status },
      );
    }
    const updatedPost = await response.json();
    return Response.json(updatedPost, { status: 201 });
  } catch (error) {
    return Response.json({ error: "something went wrong" }, { status: 502 });
  }
}
export async function DELETE(request, { params }) {
  // Your implementation
  try {
    const { id } = await params;
    const response = await fetch(`https://dummyjson.com/posts/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      return Response.json(
        { error: "failed to Delete" },
        { status: response.status },
      );
    }
    const deletedPost = await response.json();
    return Response.json(deletedPost, { status: 200 });
  } catch (error) {
    return Response.json(
      { error: "unexpected error try again" },
      { status: 502 },
    );
  }
}
