import { collection } from "@/prisma/generated/client";
import { GetImage } from "./get_image";

export type CollectionWithFirstImageUrl = collection & {
    firstImageUrl: string;
};

export default async function GetFirstImageCollection(collections: collection[]): Promise<CollectionWithFirstImageUrl[]> {
    const collections_with_images = await Promise.all(
        collections.map(async (collection) => {
            if (collection.photos.length > 0) {
                try {
                    const imageData = await GetImage(collection.photos[0]);
                    return { ...collection, firstImageUrl: imageData.urls.thumb };
                } catch (error) {
                    console.error("Error fetching image:", error);
                    return { ...collection, firstImageUrl: "/no image.jpg" };
                }
            } else {
                return { ...collection, firstImageUrl: "/no image.jpg" };
            }
        })
    )
    return collections_with_images
}