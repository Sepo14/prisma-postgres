"use server"
import { UnsplashPhoto } from "@/app/types"

export async function GetImage(idImage:string): Promise<UnsplashPhoto> {

    const res = await fetch(`https://api.unsplash.com/photos/${idImage}?client_id=Pi4TygkCbQU5oTQnQSVZ_KrZcq9OTIEEZM2M8eDckiw`)
    
    if(!res.ok){
        throw new Error("Error fetchin Unsaplash API")
    }

    const data : UnsplashPhoto = await res.json()
    return data
}