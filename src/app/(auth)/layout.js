"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import './style.css';

const navLinks = [
    { name: "Register", href: "/register" },
    { name: "Login", href: "/login" },
    { name: "Forgot Password", href: "/forgot-password" },
]

export default function AuthLayout({ children }) {

    const [input, setInput] = useState("");
    const pathname = usePathname();

    return (
        <div>
            <div>
                <input value={input} onChange={(e)=> setInput(e.target.value)} />
            </div>
            {
                navLinks.map((link) => {
                    const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/");
                    return (
                        <Link className={isActive?"bold nav":"nav"} key={link.name} href={link.href}>
                            {link.name}
                        </Link>
                    )
                })
            }
            {children}
        </div>
    )
}