"use server"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export default async function AddPhotoToCollection(formData:FormData) {
    const id_collection = formData.get("id_collection")?.toString()
    const id_photo = formData.get("id_photo")?.toString()

    if (!id_collection || !id_photo) return

    await prisma.collection.update({
        where:{
            id:id_collection
        },
        data:{
            photos:{
                push:id_photo
            }
        }
    })
    revalidatePath(`/image/${id_photo}`)
}