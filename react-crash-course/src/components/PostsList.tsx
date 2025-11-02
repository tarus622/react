import classes from "./PostsList.module.css";
import NewPost from "./NewPost";
import Modal from "./Modal";
import { useState, useEffect, type PropsWithChildren } from "react";
import Post from "./Post";

type PostData = {
  id?: string;
  text: string;
  author: string;
};

type PostsListProps = PropsWithChildren<{
  isPosting: boolean;
  onStopPosting: () => void;
}>;

function PostsList(props: PostsListProps) {
  const [postsData, setPostsData] = useState<PostData[]>([]);
  const [isFetching, setIsFetching] = useState(false);

  async function fetchPosts() {
    setIsFetching(true);
    const response = await fetch("http://localhost:8080/posts");
    const data = await response.json();
    setPostsData(data.posts);
    setIsFetching(false);
  }

  function addPostHandler(postData: PostData) {
    fetch("http://localhost:8080/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postData),
    });
    setPostsData((previousPosts) => [...previousPosts, postData]);
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <>
      {props.isPosting && (
        <Modal onClose={props.onStopPosting}>
          <NewPost onAddPost={addPostHandler} onCancel={props.onStopPosting} />
        </Modal>
      )}
      {!isFetching && postsData.length && (
        <ul className={classes.posts}>
          {postsData.map((post: PostData) => (
            <Post key={post.id} author={post.author} text={post.text} />
          ))}
        </ul>
      )}
      {!isFetching && !postsData.length && (
        <>
          <div style={{ textAlign: "center", color: "white" }}></div>
          <h2>There are no posts yet.</h2>
          <p>Start adding some!</p>
        </>
      )}
      {isFetching && (
        <div style={{ textAlign: "center", color: "white" }}>
          <p>Loading posts...</p>
        </div>
      )}
    </>
  );
}

export default PostsList;
