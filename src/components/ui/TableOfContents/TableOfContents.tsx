"use client";

//ライブラリ
import { useState,useEffect } from "react";
import clsx from "clsx";

//スタイル
import styles from "./TableOfContents.module.scss";

type TableOfContentsItem = {
  href : string;
  head : string;
}

type TableOfContentsProps = {
  items : TableOfContentsItem[];
  className? : string;
  id? : string;
}

function TableOfContents({items,className,id} : TableOfContentsProps) {
  const [activeHref,setActiveHref] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if(entry.isIntersecting){
          setActiveHref("#" + entry.target.id);
        }
      });
    },{rootMargin : "0px 0px -50% 0px"});

    items.forEach((item) => {
      const target = document.querySelector(item.href);
      if(target){
        observer.observe(target);
      }
    });

    return () => {
      observer.disconnect();
    };
  },[items]);

  return(
    <nav aria-label="目次" id={id} className={clsx(styles["table-of-contents"],className)}>
      <ul className={styles["table-of-contents__list"]}>
        {items.map((item) => (
          <li key={item.href} className={styles["table-of-contents__list-item"]}>
            <a className={clsx(styles["table-of-contents__list-link"], {[styles["table-of-contents__list-link--active"]] : activeHref === item.href})} href={item.href}>{item.head}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default TableOfContents;