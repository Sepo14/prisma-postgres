"use server"
import { redirect } from "next/navigation"

export async function DownloadImage(idImage:string) {
    
    redirect(`https://api.unsplash.com/photos/${idImage}/download?client_id=Pi4TygkCbQU5oTQnQSVZ_KrZcq9OTIEEZM2M8eDckiw`)
}