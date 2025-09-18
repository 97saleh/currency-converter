import type { Route } from "./+types/home";
import Converter from "~/components/Converter";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "مبددل دلار به ریال" },
    { name: "description", content: "مبدّل سریع دلار به ریال و برعکس، با امکان تنظیم نرخ تبدیل و ورودی عددی فرمت‌ شده." },
  ];
}

export default function Home() {
  return (
    <>
      <div className="flex justify-center items-center h-dvh min-h-screen px-4 sm:px-6 md:px-8">
        <Converter />
      </div>
    </>
  );
}
