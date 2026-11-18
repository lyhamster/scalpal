// import { useEffect, useState } from "react";
// import type { UserData } from "../types/user";
// import type { Post } from "../types/post";
// import type { MailContent } from "../mail/MailPage";
import { useSomeContext } from "@/patients/PatientsPage";
import MailPreview from "./MailPreview";

useSomeContext;

const RecentMails = () => {
    const {patients, patientsPostContents} = useSomeContext();
    const splicedPosts = patientsPostContents?.posts.toSpliced(3, 2);
    
    return <div className="flex flex-col rounded-[20px] p-2 colorMixGreen text-lime-accent font-bold lg:h-[100%] xl:text-xs 2xl:p-3 2xl:gap-2 gap-1">
        <p className="relative z-1">Recent mails</p>
        <hr />
        {splicedPosts?.map((mail) => {
            const index = patients.findIndex(user => user.id === mail.userId);
            return <MailPreview key={mail.id} name={patients[index]?.firstName} mailObj={mail.title}/>
        })}
    </div>
}

export default RecentMails;