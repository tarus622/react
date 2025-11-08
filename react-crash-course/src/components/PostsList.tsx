import { useLoaderData } from "react-router-dom";
import classes from "./PostsList.module.css";
import Post from "./Post";

type PostData = {
  id?: string;
  text: string;
  author: string;
};

function PostsList() {
  const postsData = useLoaderData();

  return (
    <>
      {postsData.length && (
        <ul className={classes.posts}>
          {postsData.map((post: PostData) => (
            <Post key={post.id} author={post.author} text={post.text} />
          ))}
        </ul>
      )}
      {!postsData.length && (
        <>
          <div style={{ textAlign: "center", color: "white" }}></div>
          <h2>There are no posts yet.</h2>
          <p>Start adding some!</p>
        </>
      )}
    </>
  );
}

export default PostsList;
