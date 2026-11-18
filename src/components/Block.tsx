const Block = ({content, styling} : {content : string, styling: string}) => {
    return <div className={`bg-black text-creme 2xl:text-base text-xs rounded-[8px] p-[10px] font-futura ${styling}`}>
        {content}
    </div>
}

export default Block;