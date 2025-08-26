import clsx from "clsx";
import styles from "./TabHead.module.css"
import TabButton from "../button/TabButton";
import { FaCopy, FaDownload, FaExpand } from "react-icons/fa6";

const TabHead = ({actions, isPreviewHead}) => {
    return (
        <> 
            <div className={clsx(styles.head, isPreviewHead ? styles.preview : '')}>
                {actions.map((action, index) => (
                        <TabButton key={index} icon={action.icon} onClick={action.onClick} isInputButton={action.isInputButton}/>
                    ))}
            </div>
        </>
    );
}

export default TabHead;