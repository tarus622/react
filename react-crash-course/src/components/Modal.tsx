import type { PropsWithChildren } from "react";
import classes from "./Modal.module.css";

type ModalProps = PropsWithChildren<{ onClose: () => void }>;

function Modal(props: ModalProps) {
  return (
    <>
      <div className={classes.backdrop} onClick={props.onClose}></div>
      <dialog open className={classes.modal}>
        {props.children}
      </dialog>
    </>
  );
}

export default Modal;
