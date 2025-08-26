import clsx from "clsx";
import EditorHead from "../editor/head/EditorHead";
import EditorTool from "../editor/tool/EditorTool";
import styles from "./EditorLayout.module.css"
import EditorInput from "../editor/input/EditorInput";
import EditorPreview from "../editor/preview/EditorPreview";
import { useEffect, useRef, useState } from "react";

const EditorLayout = () => {
    const [markdown, setMarkdown] = useState('');
    const [cursorPosition, setCursorPosition] = useState({ start: 0, end: 0 });
    const [previews, setPreviews] = useState({});
    const editorRef = useRef(null);
    const previewRef = useRef(null);

    const handleCursorChange = (monacoEvent) => {
        const { position } = monacoEvent;
        const start = position.column;
        const end = position.column;

        setCursorPosition({
            start: start,
            end: end,
        });
    };


    const fetchMarkdown = async (fileName) => {
        try {
            const response = await fetch(`/templates/${fileName}`);
            if (!response.ok) {
                throw new Error(`Failed to fetch ${fileName}: ${response.status}`);
            }
            const text = await response.text();
            return text;
        } catch (error) {
            return null;
        }
    };

    const handleInsertFromFile = async (fileName, formatBefore, formatAfter) => {

        let textToInsert = '';

        if (previews[fileName]) {
            textToInsert = previews[fileName];
        } else {
            textToInsert = await fetchMarkdown(fileName);
        }

        const editor = editorRef.current;
        if (!editor) {
            return;
        }

        const selection = editor.getSelection();
        const model = editor.getModel();

        const startOffset = model.getOffsetAt(selection.getStartPosition());
        const endOffset = model.getOffsetAt(selection.getEndPosition());

        let newMarkdown = markdown;
        let newCursorOffset;

        if (startOffset !== endOffset) {
            const selectedText = markdown.substring(startOffset, endOffset);

            newMarkdown = markdown.substring(0, startOffset) + formatBefore + selectedText + formatAfter + markdown.substring(endOffset);
            newCursorOffset = startOffset + formatBefore.length + selectedText.length + formatAfter.length;

        } else {
            const cursorOffset = model.getOffsetAt(selection.getStartPosition());
            
            newMarkdown = markdown.substring(0, cursorOffset) + textToInsert + markdown.substring(cursorOffset);
            newCursorOffset = cursorOffset + textToInsert.length;
        }
        
        setMarkdown(newMarkdown);
        
        const newPosition = model.getPositionAt(newCursorOffset);

        setTimeout(() => {
            editor.setPosition(newPosition);
        }, 0);
    };

    useEffect(() => {
        const editorInstance = editorRef.current;
        const previewInstance = previewRef.current;

        if (editorInstance && previewInstance) {
            const disposable = editorInstance.onDidScrollChange(() => {
                const editorScrollTop = editorInstance.getScrollTop();
                const editorContentHeight = editorInstance.getContentHeight();
                const editorVisibleHeight = editorInstance.getLayoutInfo().height;

                const previewScrollHeight = previewInstance.scrollHeight;
                const previewClientHeight = previewInstance.clientHeight;

                if (editorContentHeight <= editorVisibleHeight) {
                    previewInstance.scrollTop = 0;
                    return;
                }

                const scrollRatio = editorScrollTop / (editorContentHeight - editorVisibleHeight);

                previewInstance.scrollTop = scrollRatio * (previewScrollHeight - previewClientHeight);
            });
            return () => disposable.dispose();
        }
    }, [editorRef.current, previewRef.current]);

    return (
        <>
            <div className={clsx(styles.main)}>
                <EditorHead />
                <div className={clsx(styles.container)}>
                    {/* <EditorTool
                        onInsert={handleInsertFromFile}
                        previews={previews}
                    /> */}
                    <div className={clsx(styles.editorcontainer)}>
                        <EditorInput
                            markdown={markdown}
                            setMarkdown={setMarkdown}
                            onCursorChange={handleCursorChange}
                            ref={editorRef}
                        />
                        <EditorPreview markdown={markdown} ref={previewRef} />
                    </div>
                </div>
            </div>
        </>
    );
}

export default EditorLayout;