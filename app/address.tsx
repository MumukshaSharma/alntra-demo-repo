import { company as c } from "./data";
export function ContactInfo() {
  return (
    <address>
      <a href={"mailto:" + c.email}>{c.email}</a>
      <a href="tel:+97126749782">{c.phone}</a>
      <p>{c.address}</p>
      <a href={c.linkedin}>LinkedIn ↗</a>
    </address>
  );
}
