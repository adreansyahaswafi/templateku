'use client';

import { useEffect } from 'react';
import useAuth from '@/hooks/useAuthorized';
import { useRouter } from 'next/navigation';

export default function RedirectTo() {
    const router = useRouter();
    const { isLoggedIn } = useAuth();
    useEffect(() => {
            if (isLoggedIn === "logout") {
                router.push('/login');
            }
            else {
                router.push('/dashboard');
            }
    }, []);
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="w-8 h-8 border-1 bg-gradient-to-r from-pink-500 to-violet-500 border-cyan-300  rounded-full animate-spin" />
        </div>
    )

}