import AddCollection from "@/components/add_collection"
import ImageDisplayCollections from "@/components/image_display_collection";
import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {

    const collections = await prisma.collection.findMany({ orderBy: { name: "asc" } })

    return (
        <div className=" bg-(--background) gap-5 flex flex-col py-20 items-center px-8 md:px-15">
            <h1 className="text-5xl text-transparent bg-[url('/gradiend-bg@2x.png')] bg-cover bg-center bg-clip-text">Collections</h1>
            <p className="text-center max-w-100 font-light">Explore the world through collections of beautiful photos free to use under the Unsplash License.</p>
            <div className="grid-cols-1 md:grid-cols-2 xl:grid-cols-3 grid gap-5 w-full items-center mt-5">
                <AddCollection />
                {collections.map(collection => (
                    <Link key={collection.id} href={`/collections/${collection.id}`}
                        className="flex flex-col rounded-t-2xl max-h-80 text-2xl gap-2 overflow-hidden ">
                        <ImageDisplayCollections photos={collection.photos} />
                        <p className="text-xl">{collection.name}</p>
                        <p className="text-sm font-light">{collection.photos.length} photos</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}