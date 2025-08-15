'use client';
import useAuth from "@/hooks/useAuthorized";
import Header from "../Header/Header";
import SidebarComponent from "../Sidemenu";
import { useState } from "react";

export default function AuthWrapper({ children }: {
    children: any
}) {
    const [bgCollapse, setbgCollapse] = useState<boolean>(false);
    const { isLoggedIn } = useAuth();
    console.log(isLoggedIn)
    if (isLoggedIn === 'logout')
        return (
            <main className="w-full flex-1">
                {children}
            </main>)
    if (isLoggedIn === 'login')
        return (
            <div>
                <Header />
                <div className="w-full flex">
                    <div className={`ml-3 my-10 relative transition-all duration-300 ${bgCollapse ? 'w-[15rem]' : 'w-[4rem]'} pb-10`}>
                        <div className="fixed">
                            <SidebarComponent setbgCollapse={setbgCollapse} bgCollapse={bgCollapse} />
                        </div>
                    </div>
                    <main className="w-full flex-1 ">
                        <div className="flex-1 h-screen flex gap-4 flex-col mt-8 ml-9 pr-5  rounded-2xl">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        )
}