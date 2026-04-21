import { CollectionWithFirstImageUrl } from "@/actions/get_first_image_collection";
import Form from "next/form";
import Image from "next/image";
import Remove from "@/public/icons/remove"
import RemovePhotoFromCollection from "@/actions/remove_photo_from_collection";

type Props = {
    collections: CollectionWithFirstImageUrl[]
    id_photo: string
}


export default function CollectionList({ collections, id_photo }: Props) {
    
    
    if(collections.length > 0) return (
        <>
        {
            collections.map((collection) => (
                <Form action={RemovePhotoFromCollection} className="flex items-center justify-between mb-5 overflow-clip group hover:bg-(--color2) transition p-2 rounded-md" key={collection.id}>
                    <div className="flex gap-5 items-center">
                        <Image src={collection.firstImageUrl} alt='image' width={100} height={100} className="h-15 object-cover" />
                        <div>
                            <p>{collection.name}</p>
                            <p className="text-xs font-light">{collection.photos.length} photos</p>
                        </div>
                    </div>
                    <input type="hidden" name="id_collection" value={collection.id} />
                    <input type="hidden" name="id_photo" value={id_photo} />
                    <button type="submit"
                        className="flex xl:px-5 xl:py-3 text-sm items-center xl:text-(--background) rounded-md gap-2 cursor-pointer transition group-hover:text-(--foreground)">
                        <Remove width={25} height={25} className="hidden md:block" /><p className="text-ellipsis">Remove</p>
                    </button>
                </Form>
            )
            )
        }
        </>
    )
    return <h2 className="font-light">This image is not in any collection...</h2>
}