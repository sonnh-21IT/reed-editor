import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import 'github-markdown-css/github-markdown.css';
import clsx from 'clsx';
import styles from './MarkdownPreview.module.css'
import { FaCopy } from 'react-icons/fa6';

const MarkdownPreview = ({markdownContent, title, desc, onCopy}) => {
    return (
        <>
            <div className={clsx(styles.container)}>
                <div className={clsx(styles.head)}>
                    <div className={clsx(styles.title)}>
                        <div>{title}</div>
                        <div>{desc}</div>
                    </div>
                    <button onClick={onCopy}>
                        <FaCopy />
                    </button>
                </div>
                <div className={clsx(styles.body)}>
                    <div className={clsx(styles.code)}>
                        <pre>
                            {markdownContent}
                        </pre>
                    </div>
                    <div className={clsx("markdown-body", styles.demo)}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {markdownContent}
                        </ReactMarkdown>
                    </div>
                </div>
            </div>
        </>
    );
}

export default MarkdownPreview;