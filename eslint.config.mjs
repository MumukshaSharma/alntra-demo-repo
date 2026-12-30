import rules from "eslint-config-next/core-web-vitals";
export default [
  ...rules,
  { rules: { "react-hooks/immutability": "off", "react-hooks/purity": "off" } },
];
