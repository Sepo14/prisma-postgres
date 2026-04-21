
import Image from "next/image";
import { redirect } from "next/navigation";

export default function Home() {

  return (
    <div className="bg-(--background) flex">
      <div className="relative w-full h-screen flex-1 md:flex-3 xl:flex-5">
        <Image src={'/hero-left.png'} alt='bg-left' fill sizes="(max-width: 768px) 20vw, (max-width: 1280px) 37.5 vw, 50vw" loading="eager" className="object-cover object-right" />
      </div>
      <div className="flex flex-10 flex-col w-full items-center gap-5 py-20 md:py-50 px-5">
        <h1 className="text-4xl font-extrabold text-[--foregraound]">Search</h1>
        <p className="text-center">Search high-resolution images from Unsplash</p>
        <form action={async (formData) => {
          "use server";
          const keyword = formData.get("search") as string;
          if (keyword === "") {
            return
          }
          redirect(`/search/${keyword}`);
        }} className="relative w-full" autoComplete="off">
          <input type="text" name="search" id="search" placeholder="Enter your keywords..."
            className="w-full bg-(--fill-color) border-(--border-color) border-2 p-5 rounded-2xl focus:outline-none" />
          <button type="submit" className="cursor-pointer">
            <Image src={'Search.svg'} alt='/Search' width={30} height={30} className="absolute top-4 right-4" />
          </button>
        </form>
      </div>
      <div className="relative w-full h-screen flex-1 md:flex-3 xl:flex-5">
        <Image src={'/hero-right.png'} alt='bg-right' fill sizes="(max-width: 768px) 20vw, (max-width: 1280px) 37.5 vw, 50vw" loading="eager" className="object-cover object-left" />
      </div>
    </div>
  );
}