import Image from "next/image";
import { GetImage } from "@/actions/get_image";

export default async function ImageDisplayCollections({ photos }: { photos: string[] }) {
    if (photos.length === 0) {
        return (
            <div className="relative h-[35vh] w-full rounded-2xl overflow-hidden">
                <Image
                    src="/no image.jpg"
                    alt="No images available"
                    fill
                    objectFit="cover"
                />
            </div>
        );
    }

    const photoPromises = photos.slice(0, 3).map(id => GetImage(id));
    const photoData = await Promise.all(photoPromises);

    return (
        <div className="flex h-[35vh] w-full rounded-2xl overflow-hidden">
            {photoData.map((data, index) => (
                <div key={index} className="relative flex-1">
                    <Image
                        src={data.urls.small}
                        alt={`Photo ${index + 1}`}
                        fill
                        objectFit="cover"
                    />
                </div>
            ))}
        </div>
    );
}