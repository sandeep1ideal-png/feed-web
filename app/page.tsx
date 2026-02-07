import type { Metadata } from "next";
import { Counter } from "./components/counter/Counter";
import MswExample from "@/app/MswExample";
// import Login from "./components/Login";

export default function IndexPage() {
  return <MswExample />
  return <Counter />;
}

export const metadata: Metadata = {
  title: "Redux Toolkit",
};
