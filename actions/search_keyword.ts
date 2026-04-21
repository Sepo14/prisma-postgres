"use server"
import { UnsplashPhoto, UnsplashSearchResponse } from "@/app/types"

export async function SearchKeyword(keyword:string): Promise<UnsplashPhoto[]> {

    const res = await fetch(`https://api.unsplash.com/search/photos?client_id=Pi4TygkCbQU5oTQnQSVZ_KrZcq9OTIEEZM2M8eDckiw&page=1&per_page=30&query=${keyword}`)
    
    if(!res.ok){
        throw new Error("Error fetchin Unsaplash API")
    }

    const data : UnsplashSearchResponse = await res.json()
    return data.results
}