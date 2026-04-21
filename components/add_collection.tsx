"use client"
import CreateCollection from "@/actions/create_collection"
import Plus from "@/public/icons/plus"
import Form from 'next/form'
import { useState } from "react"

export default function AddCollection() {

    const [isVisible, setIsVisible] = useState(false)

    const showForm = () => setIsVisible(true)
    const hideForm = () => setIsVisible(false)

    return (
        <>
            <div className={`${isVisible ? "opacity-50" : "opacity-0 -z-10"} absolute transition inset-0 w-full h-full bg-gray-300 dark:bg-gray-800`} onClick={hideForm}>
            </div>
            <Form action={CreateCollection}
                className={`${isVisible ? 'opacity-100 z-10' : 'opacity-0 -z-10'} transition fixed left-1/2 -translate-1/2 top-100 bg-(--background) items-center flex flex-col rounded-md p-8 w-full md:w-150 gap-5`}>
                <h2 className="text-2xl">Add Collection</h2>
                <input type="text" name="collection" id="collection" placeholder="Collection name" autoComplete="off"
                    className="w-full bg-(--fill-color) border-(--border-color) border-2 p-3 rounded-md focus:outline-none"
                />
                <div className="gap-5 flex">
                    <button type="submit"
                        className="bg-(--color2) text-(--foreground) px-4 py-2 rounded-sm hover:bg-(--border-color) transition cursor-pointer">
                        Save
                    </button>
                    <button type="button" onClick={hideForm}
                        className="bg-(--color2) text-(--foreground) px-4 py-2 rounded-sm hover:bg-(--border-color) transition cursor-pointer">
                        Cancel
                    </button>
                </div>
            </Form>
            <button onClick={showForm}
                className="flex flex-col items-center bg-(--color2) h-full rounded-2xl text-2xl justify-center gap-2 p-5 cursor-pointer">
                <Plus className="w-8" />Add new collection
            </button>
        </>
    )
}