"use client"

import Plus from "@/public/icons/plus"
import Form from "next/form"
import { useState } from "react"
import AddPhotoToCollection from "@/actions/add_photo_to_collection"
import { CollectionWithFirstImageUrl } from "@/actions/get_first_image_collection"
import Image from "next/image"

type Props = {
    collections: CollectionWithFirstImageUrl[]
    id_photo: string
}

export default function AddToButton({ collections, id_photo }: Props) {

    const [isVisible, setIsVisible] = useState(false)

    const showForm = () => setIsVisible(true)
    const hideForm = () => setIsVisible(false)

    return (
        <>
            <div className={`${isVisible ? "opacity-50" : "opacity-0 -z-10"} absolute transition inset-0 w-full h-full bg-gray-300 dark:bg-gray-800`} onClick={hideForm}>
            </div>
            <div
                className={`${isVisible ? 'opacity-100 z-10' : 'opacity-0 -z-10'} overflow-auto transition fixed left-1/2 top-95 max-h-145 md:max-h-120 xl:max-h-250 -translate-1/2 bg-(--background) items-center flex flex-col rounded-md p-4 w-full md:w-150 gap-5`}>
                <div className="flex justify-between w-full items-center">
                    <h2 className="text-2xl">Add to collection</h2>
                    <div className="p-3 hover:bg-(--color2) rounded-full cursor-pointer" onClick={hideForm}>
                        <Plus width={25} height={25} className="rotate-45" />
                    </div>
                </div>
                <div className="w-full">
                    <p className="text-xs font-light mb-3">
                        {collections.length} Collections
                    </p>
                    {collections.map((collection) => (
                        <Form action={AddPhotoToCollection} className="flex items-center justify-between mb-5 overflow-clip group hover:bg-(--color2) transition p-2 rounded-md" key={collection.id}>
                            <div className="flex gap-5 items-center">
                                <Image src={collection.firstImageUrl} alt='image' width={100} height={100} className="h-15 object-cover" />
                                <div className="hidden md:block">
                                    <p>{collection.name}</p>
                                    <p className="text-xs font-light">{collection.photos.length} photos</p>
                                </div>
                            </div>
                            <input type="hidden" name="id_collection" value={collection.id} />
                            <input type="hidden" name="id_photo" value={id_photo} />
                            <div className="flex flex-col gap-2">
                                <div className="items-center justify-between gap-2 flex md:hidden">
                                    <p>{collection.name}</p>
                                    <p className="text-xs font-light">{collection.photos.length} photos</p>
                                </div>
                                <button type="submit"
                                    className="flex xl:px-5 xl:py-3 text-sm items-center xl:text-(--background) bg-(--color2) p-2 md:p-0 md:bg-(--background) rounded-md gap-2 cursor-pointer transition group-hover:text-(--foreground) group-hover:bg-(--color2)">
                                    <Plus width={25} height={25} className="hidden md:block" /><p className="text-ellipsis">Add to Collection</p>
                                </button>
                            </div>
                        </Form>
                    )
                    )}
                </div>
            </div>
            <button onClick={showForm} className="flex px-5 py-3 bg-(--color2) rounded-md gap-2 cursor-pointer transition hover:bg-(--border-color)">
                <Plus width={25} height={25} /><p className="text-nowrap">Add to Collection</p>
            </button>
        </>
    )
}