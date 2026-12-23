//コンポーネント
import Hero from "./Hero/Hero";
import TopLinks from "./TopLinks/TopLinks";

//スタイル
import layout from "@/styles/layout.module.scss";

export default function Home() {
  return (
    <main className={layout["container-top"]}>
      <Hero title={"KEI"} subTitle={"PORTFOLIO"} accentText={"SITE"} />
      <TopLinks
        items={[
          { href: "/about/", head: "ABOUT", body: "自己紹介" },
          { href: "/site-architecture/", head: "SITE ARCHITECTURE", body: "設計の考え方" },
          { href: "/components/", head: "COMPONENTS", body: "パーツ集" },
          { href: "/weather/", head: "WEATHER", body: "天気アプリ" },
        ]}
      />
    </main>
  );
}