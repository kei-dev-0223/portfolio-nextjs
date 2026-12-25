import { FlatCompat } from "@eslint/eslintrc";

// eslint-config-nextは旧形式のため、変換して読み込む
const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

const eslintConfig = [
  {
    ignores: ["node_modules/**", ".next/**", "out/**", "next-env.d.ts"],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "react/no-unescaped-entities": "off", // 文章中の引用符をそのまま書くため
      "@next/next/no-img-element": "off", // 静的出力ではnext/imageの最適化が使えないため
    },
  },
];

export default eslintConfig;
