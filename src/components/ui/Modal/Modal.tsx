"use client";

//ライブラリ
import { useState,useEffect,useRef } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";

//スタイル
import styles from "./Modal.module.scss";

type ModalProps = {
  trigger : React.ReactNode;
  content : React.ReactNode;
  className? : string;
  id? : string;
};

function Modal({trigger,content,className,id} : ModalProps){
  const [isOpen,setIsOpen] = useState(false);
  const [isMounted,setIsMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  //初回レンダリング後に、モーダルコンテンツ部分生成。
  useEffect(() => {
    setIsMounted(true);
  },[]);

  //ESCAPEキーで、モーダルを閉じられるようにする
  useEffect(() => {
    const handleKeyDown = (e:KeyboardEvent) => {
      if(e.key === "Escape"){
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown",handleKeyDown);
    return () => {
      window.removeEventListener("keydown",handleKeyDown);
    };
  },[]);

  //モーダル表示時の背景固定
  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  },[isOpen]);

  //開いたら閉じるボタンへ、閉じたら開くボタンへフォーカスを移動
  useEffect(() => {
    if(isOpen){
      const triggerElement = triggerRef.current;
      closeRef.current?.focus();
      return () => {
        triggerElement?.focus();
      };
    }
  },[isOpen]);

  //モーダル表示時、フォーカスがモーダル外に出ないよう固定
  useEffect(() => {
    if(isOpen){
      const handleKeyDown = (e:KeyboardEvent) => {
        if(e.key === "Tab"){
          const focusables = contentRef.current?.querySelectorAll<HTMLElement>("button,a[href]");
          if(!focusables || focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if(e.shiftKey){
            if(document.activeElement === first){
              e.preventDefault();
              last.focus();
            }
          }
          else{
            if(document.activeElement === last){
              e.preventDefault();
              first.focus();
            }
          }
        }
      };
      window.addEventListener("keydown",handleKeyDown);
      return () => {
        window.removeEventListener("keydown",handleKeyDown);
      };
    }
  },[isOpen]);

  return(
    <>
      <button ref={triggerRef} type="button" id={id} className={clsx(styles["modal-trigger"],className)} onClick={() => setIsOpen(true)}>{trigger}</button>

      {isMounted && createPortal(
        <div className={clsx(styles["modal"],isOpen === true ? styles["modal--active"] : "")}>
          <div className={styles["modal__overlay"]} onClick={() => setIsOpen(false)}></div>
          <div ref={contentRef} role="dialog" aria-modal="true" className={styles["modal__content"]}>
            <button ref={closeRef} type="button" className={styles["modal__content-close"]} onClick={() => setIsOpen(false)}><span className="u-sr-only">閉じる</span></button>
            <div className={styles["modal__content-in"]}>{content}</div>
          </div>
        </div>
      ,document.body)}
    </>
  );
}

export default Modal;