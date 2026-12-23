//ライブラリ
import Link from "next/link";

//スタイル
import styles from "./TopLinks.module.scss";

type TopLinksItem = {
  href : string;
  head : string;
  body : string;
};

type TopLinksProps = {
  items : TopLinksItem[];
};

function TopLinks({items} : TopLinksProps) {
  return (
    <nav className={styles["top-links"]} aria-label="ページ一覧">
      <ul className={styles["top-links__list"]}>
        {items.map((item) => (
          <li className={styles["top-links__list-item"]} key={item.href}>
            <Link className={styles["top-links__list-link"]} href={item.href}>
              <span className={styles["top-links__list-link-head"]}>{item.head}</span>
              <span className={styles["top-links__list-link-body"]}>{item.body}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default TopLinks;
