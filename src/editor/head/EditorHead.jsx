import clsx from "clsx";
import styles from "./EditorHead.module.css"
import {FaCode, FaPlus} from "react-icons/fa6";
import HeadButton from "./button/HeadButton";

const EditorHead = () => {   
    return (
        <>
            <div className={clsx(styles.head)}>
                <HeadButton icon={<FaPlus />} onClick={() => console.log("click")} />
                <HeadButton icon={<FaCode />} onClick={() => console.log("click")}/>
            </div>
        </>
    );
}

export default EditorHead;