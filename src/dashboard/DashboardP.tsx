import Button from "../components/Button";
import NextAppointMent from "./NextAppointment";
import RecentMails from "./RecentMails";

const specialBttn = {
    background: "black",
    color: "--color-lime-400",
}

const DashboardP = () => {
    return <div className="flex flex-col bg-black p-(--base-padding) rounded-[20px] border border-white w-[100%] 2xl:p-(--xl-padding) 2xl:gap-3 gap-1">
        <h1 className="2xl:text-4xl text-2xl font-bold text-lime-accent relative">Dashboard</h1>
        <h2 className="text-lime-accent font-bold 2xl:text-4xl text-2xl relative">Hi, Lyanne.</h2>
        <div className="relative flex flex-row 2xl:gap-3 gap-1 h-[100dvh]">
            <div className="flex flex-col gap-1 grow justify-between 2xl:gap-3">
                <div className="flex flex-col gap-1">
                    <NextAppointMent />
                    <RecentMails />
                </div>
                <div className="flex flex-col">
                    <Button label="Make a new appointment" onClick={() => console.log("hello")} />
                    <Button label="Send bills" bgColor={specialBttn} onClick={() => ""} />      
                </div>
              
            </div>
            <div className="hiden radialDashboardBg lg:bg-lime-400 lg:grow lg:rounded-[20px]"></div>
        </div>
    </div>    
}

export default DashboardP;