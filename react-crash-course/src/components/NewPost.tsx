import type { PropsWithChildren } from "react";
import { useState } from "react";
import classes from "./NewPost.module.css";

type PostData = {
  id?: string;
  text: string;
  author: string;
};

type NewPostProps = PropsWithChildren<{
  onCancel: () => void;
  onAddPost: (postData: PostData) => void;
}>;

function NewPost(props: NewPostProps) {
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");

  function textChangeHandler(event: React.ChangeEvent<HTMLTextAreaElement>) {
    setText(event.target.value);
  }

  function authorChangeHandler(event: React.ChangeEvent<HTMLInputElement>) {
    setAuthor(event.target.value);
  }

  function submitHandler(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const postData: PostData = {
      text,
      author,
    };
    props.onAddPost(postData);
    props.onCancel();
  }

  return (
    <form className={classes.form} onSubmit={submitHandler}>
      <p>
        <label htmlFor="body">Text</label>
        <textarea id="body" required rows={3} onChange={textChangeHandler} />
      </p>
      <p>
        <label htmlFor="author">Author</label>
        <input
          type="text"
          id="author"
          value={author}
          onChange={authorChangeHandler}
          required
        />
      </p>
      <p className={classes.actions}>
        <button type="button" onClick={props.onCancel}>
          Cancel
        </button>
        <button>Submit</button>
      </p>
    </form>
  );
}

export default NewPost;
