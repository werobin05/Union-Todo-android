import { Outlet } from "react-router";

export function MainContent() {
    return (
        <>
            <main>
                <Outlet />
            </main>
        </>
    )
}