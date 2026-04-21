"use server"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export default async function RemovePhotoFromCollection(formData:FormData) {
    const id_collection = formData.get("id_collection")?.toString()
    const id_photo = formData.get("id_photo")?.toString()

    if (!id_collection || !id_photo) return

    const collection = await prisma.collection.findUnique({
        where:{id:id_collection},
        select:{photos: true}
    })

    if (!collection) return

    await prisma.collection.update({
        where:{
            id:id_collection
        },
        data:{
            photos:{
                set: collection.photos.filter(photo => photo !== id_photo),
            }
        }
    })
    revalidatePath(`/image/${id_photo}`)
}