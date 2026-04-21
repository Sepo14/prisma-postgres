"use server"

import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";


export default async function CreateCollection(formData: FormData) {
    const name = formData.get("collection")?.toString().trim();
    
    if (!name || name.length > 50) throw new Error("Collection name invalid");
    
    await prisma.collection.create({
        data: { name }
    });
    
    redirect("/collections");
}