import { GetImage } from "@/actions/get_image"
import Image from "next/image"
import DownArrow from "@/public/icons/down_arrow"
import AddToCollection from "@/components/add_to_collection"
import prisma from "@/lib/prisma"
import { collection } from "@/prisma/generated/client"
import GetFirstImageCollection from "@/actions/get_first_image_collection"
import CollectionList from "@/components/collection_list"
import Link from "next/link"

export default async function Page({
    params
}: {
    params: Promise<{ id_image: string }>
}) {
    const { id_image } = await params
    const photo = await GetImage(id_image)
    const date = new Date(photo.created_at);
    const data: collection[] = await prisma.collection.findMany({ orderBy: { name: "asc" } })
    const collectionForAddTo = await GetFirstImageCollection(data)
    const dataList = await prisma.collection.findMany({ where: { photos: { has: id_image } } })
    const collectionForList = await GetFirstImageCollection(dataList)

    const formattedDate = date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    return (
        <div className="bg-(--background) gap-5 flex flex-col xl:flex-row justify-center sm:p-15 p-5 items-center">
            <div className="relative xl:h-[90vh] xl:flex-2 h-[40vh] md:h-[50vh] lg:h-[70vh] w-full rounded-2xl overflow-hidden">
                <Image
                    src={photo.urls.regular}
                    alt={photo.alt_description ?? ""}
                    quality={100}
                    fill
                    loading="eager"
                    className="object-contain rounded-2xl"
                />
            </div>
            <div className="flex flex-col xl:flex-1 self-start w-full gap-5">
                <div className="flex items-center gap-5">
                    <Image src={photo.user.profile_image.medium} alt='user image' loading="eager" width={50} height={50} className="rounded-full" />
                    <p>{photo.user.name}</p>
                </div>
                <p className="text-xs font-light">published on {formattedDate}</p>
                <div className="flex md:items-center md:flex-row gap-2 text-(--foreground) flex-col items-start">
                    <AddToCollection collections={collectionForAddTo} id_photo={id_image} />
                    
                        <Link href={`/api/download/${id_image}`} download 
                            className="flex px-5 py-3 bg-(--color2) rounded-md gap-2 cursor-pointer transition hover:bg-(--border-color)">
                            <DownArrow width={25} height={25} />Download
                        </Link>
                    
                </div>
                <h2 className="mt-5 text-2xl">Collections</h2>
                <div>
                    <CollectionList collections={collectionForList} id_photo={id_image} />
                </div>
            </div>

        </div>
    )
}