'use client';

import { getCookie } from "@/lib";
import { useEffect, useState } from "react";

export default function useAuth() {
    const [isLoggedIn, setLoggedIn] = useState('waiting');
    useEffect(() => {
        const token = getCookie('session_token');
        if (token) {
            setLoggedIn('login');
        }
        else {
            setLoggedIn('logout')
        }
    }, [isLoggedIn]);
    return {
        isLoggedIn
    }
}