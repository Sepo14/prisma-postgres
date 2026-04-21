import { SearchKeyword } from "@/actions/search_keyword"
import Image from "next/image"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function Page({
  params,
}: {
  params: Promise<{ keyword: string }>
}) {
  const { keyword } = await params
  const photos = await SearchKeyword(keyword)
  return (
    <>
      <div className="bg-[url(/gradiend-bg@2x.png)] h-25"></div>
      <div className="min-h-screen bg-(--background) gap-5 flex flex-col pb-20 items-center px-8">
        <form action={async (formData) => {
          "use server";
          const keyword = formData.get("search") as string;
          if (keyword === "") {
            return
          }
          redirect(`/search/${keyword}`);
        }} className="relative w-9/10 lg:w-5/10 xl:w-1/3 -mt-8" autoComplete="off">
          <input type="text" name="search" id="search" defaultValue={keyword} placeholder="Enter your keywords..."
            className="w-full bg-(--fill-color) border-(--border-color) border-2 p-5 rounded-2xl focus:outline-none" />
          <button type="submit" className="cursor-pointer">
            <Image src={'/Search.svg'} alt='Search' width={30} height={30} className="absolute top-4 right-4" />
          </button>
        </form>
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4">
          {photos.map(photo => (
            <Link key={photo.id} href={`/image/${photo.id}`}>
              <Image
                src={photo.urls.small}
                alt={photo.alt_description ?? ""}
                width={350}
                height={350}
                loading="eager"
                className="mb-4 rounded-md h-auto"
              />
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}