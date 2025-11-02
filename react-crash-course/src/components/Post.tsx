import classes from "./Post.module.css";

function Post(props: { author: string; text: string }) {
  return (
    <li className={classes.post}>
      <p className={classes.author}>{props.author}</p>
      <p className={classes.text}>{props.text}</p>
    </li>
  );
}

export default Post;
