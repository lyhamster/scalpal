import { useEffect } from "react";
import Block from "../components/Block";
import Form from "./Form";
import PortalDecoration from "./PortalDecoration";
import logo from "@/images/logo.svg";

const LoginPage = () => {
    
    useEffect(() => {
        const token = window.localStorage.getItem("token");
        const cleanToken = token?.replaceAll('"', '');
        const auth =  `Bearer ${cleanToken}`;
        
        fetch('https://dummyjson.com/user/me', {
        method: 'GET',
        headers: {
            'Authorization': auth, // Pass JWT via Authorization header
        },
        credentials: 'include' // Include cookies (e.g., accessToken) in the request
        })
        .then(res => {
            if (res.ok) {
                location.assign("/dashboard");
            } 
        })
    }, []);

    return (
        <div className="flex flex-col relative h-dvh bg-creme justify-between lg:flex-row">
            <div className="hidden p-[30px] md:p-[30px] lg:flex lg:w-[40%] lg:p-[30px] 2xl:p-[60px]">
                <PortalDecoration />
            </div>
            <div className="px-[60px] py-[120px] md:py-[60px] md:px-[30px] md:pr-[60px] 2xl:p-(--xxl-padding) 2xl:flex-1 ">
                <div className="flex flex-col 2xl:gap-[32px] gap-4 lg:gap-2">
                    <div className="flex w-[88px] h-auto p-2 rounded-[15px] radialDecorationLogo lg:hidden">
                        <img src={logo} alt="logo" />
                    </div>
                    <div className="max-lg:hidden">
                        <img src={logo} alt="logo" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <h1 className="text-(--color-green-700) text-3xl ">Sign into your existing account</h1>
                        <p className="text-green-700 text-xs">Access your dashboard, patients details and manage your schedule.</p>
                    </div>
                    <Form />
                    <div className="flex justify-center gap-[2.5px] text-sm text-(--color-green-700) 2xl:gap-[5px] 2xl:text-lg">Don't have an account ? <a className="text-lime-400 decoration-1 underline" href="">Sign in</a></div>
                    <Block styling="hidden lg:block" content="** ELECTED BEST MEDICAL APPLICATION OF 2026 ** ELECTED BEST MEDICAL APPLICATION OF 2026 ** ELECTED BEST MEDICAL APPLICATION OF 2026 **" />
                </div>    
            </div>
            <Block styling="text-nowrap rounded-none text-xs overflow-hidden radialDecorationBanner lg:hidden" content="** ELECTED BEST MEDICAL APPLICATION OF 2026 ** ELECTED BEST MEDICAL APPLICATION OF 2026 ** ELECTED BEST MEDICAL APPLICATION OF 2026 **" />
        </div>
    )
}

export default LoginPage;