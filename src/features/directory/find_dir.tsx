import { useEffect } from "react";
import { Link } from "react-router";
import { useDirectory } from "./model/directory_context"; 

export function FindDirectories() {
    const { entries, find_directory } = useDirectory();

    useEffect(() => {
        entries.map((dir) => {
            find_directory(dir.directory_id);
        })
    }, [])

    return (
        <>
            <section className="">
                {entries.map((dir) => (
                    <div className="" key={dir.directory_id}>
                        <Link to="" className="">
                            {dir.directory_name}
                        </Link>
                    </div>
                ))}
            </section>
        </>
    )
}