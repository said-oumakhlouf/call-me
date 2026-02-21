import Button from "@/components/Button";
import { FcCallback } from "react-icons/fc";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <Image src={"/hero.png"} alt="hero" width={200} height={200}/>
      <h1 className="text-5xl font-bold flex items-center gap-5">Call Me
      <FcCallback />
      </h1>
      <p className="mt-4">On se fait un restau !</p>
      <Button />
    </div>
  );
}
