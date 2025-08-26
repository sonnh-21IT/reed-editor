import clsx from "clsx";
import styles from "./EditorPreview.module.css"
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import 'github-markdown-css/github-markdown.css';
import { forwardRef, useState } from "react";
import TabHead from "../tab/head/TabHead";
import { FaExpand } from "react-icons/fa6";

const EditorPreview = forwardRef(({ markdown }, ref) => {
    const [isExpand, setIsExpand] = useState(false);
    const tabActions = [
        {
            icon: <FaExpand />,
            onClick: () => {setIsExpand(!isExpand)},
            isInputButton: false
        }
    ];
    return (
        <>  
            <div className={clsx(styles.prevcontainer, { [styles.expand]: isExpand })}>
                <div className={clsx(styles.head)}>
                    <TabHead actions={tabActions} isPreviewHead={true}/>
                </div>
                <div
                    ref={ref}
                    className={clsx("markdown-body", styles.preview)}>
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {markdown}
                    </ReactMarkdown>
                </div>
            </div>
        </>
    );
});

export default EditorPreview;