import { redirect, type ActionFunctionArgs } from "react-router-dom";

export async function createPostAction({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const postData = Object.fromEntries(formData);

  await fetch("http://localhost:8080/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData),
  });

  return redirect("/");
}
