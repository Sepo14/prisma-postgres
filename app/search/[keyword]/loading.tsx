import Image from "next/image";
export default function Page() {
  return (
    <>
      <div className="bg-[url(/gradiend-bg@2x.png)] h-25"></div>
      <div className="min-h-screen bg-(--background) gap-5 flex flex-col pb-20 items-center px-8">
        <form action={"/"} className="relative w-9/10 lg:w-5/10 xl:w-1/3 -mt-8" autoComplete="off">
          <input type="text" name="search" id="search" placeholder="Loading..."
            className="w-full bg-(--fill-color) border-(--border-color) border-2 p-5 rounded-2xl focus:outline-none" />
          <button type="submit" className="cursor-pointer">
            <Image src={'/Search.svg'} alt='Search' width={30} height={30} className="absolute top-4 right-4" />
          </button>
        </form>
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4">
        </div>
      </div>
    </>
  )
}