import prisma from "@/lib/prisma"
import Link from "next/link"
import Image from "next/image"
import { GetImage } from "@/actions/get_image"

export default async function Page({
    params,
}: {
    params: Promise<{ id_collection: string }>
}) {

    const { id_collection } = await params
    const data_collection = await prisma.collection.findUnique({ where: { id: id_collection } })
    const photos = await Promise.all(
        (data_collection?.photos ?? []).map(id => GetImage(id))
    )

    return (
        <div className=" bg-(--background) gap-5 flex flex-col py-20 items-center px-8 md:px-15">
            <h1 className="text-5xl text-transparent bg-[url('/gradiend-bg@2x.png')] bg-cover bg-center bg-clip-text">{data_collection?.name}</h1>
            <p className="text-center max-w-100 font-light">{data_collection?.photos.length} Photos</p>
            <div className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 grid gap-5 w-full mt-5 justify-items-center">
                {photos.map(photo => (
                    <Link key={photo.id} href={`/image/${photo.id}`}>
                        <Image
                            src={photo.urls.small}
                            alt={photo.alt_description ?? ""}
                            width={350}
                            height={350}
                            className="mb-4 rounded-md"
                        />
                    </Link>
                ))}
            </div>
        </div>
    )
}