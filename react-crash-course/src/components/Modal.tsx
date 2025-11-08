import { useNavigate } from "react-router-dom";
import type { PropsWithChildren } from "react";
import classes from "./Modal.module.css";

type ModalProps = PropsWithChildren;

function Modal(props: ModalProps) {
  const navigate = useNavigate();

  function closeHandler() {
    navigate("..");
  }

  return (
    <>
      <div className={classes.backdrop} onClick={closeHandler}></div>
      <dialog open className={classes.modal}>
        {props.children}
      </dialog>
    </>
  );
}

export default Modal;
