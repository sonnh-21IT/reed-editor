import { useRef, useEffect, forwardRef, useState } from "react";
import clsx from "clsx";
import Editor from "@monaco-editor/react";
import styles from "./EditorInput.module.css";
import TabHead from "../tab/head/TabHead";
import HeadButton from "../head/button/HeadButton"
import { FaAngleRight, FaClipboardCheck, FaCopy, FaDownload, FaExpand} from "react-icons/fa6";
import MarkdownPreview from "../markdown/MarkdownPreview";
import { FaSearch } from "react-icons/fa";

const EditorInput = forwardRef(({ markdown, setMarkdown, onCursorChange }, ref) => {
  const monacoEditorRef = useRef(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isExpand, setIsExpand] = useState(false);
  const [isToolsShow, setToolsShow] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [templates, setTemplates] = useState([]);

  const handleEditorDidMount = (editor) => {
    monacoEditorRef.current = editor;

    if (ref) {
      ref.current = editor;
    }

    editor.onDidChangeCursorPosition((e) => {
      if (onCursorChange) {
        onCursorChange({
          position: e.position,
          model: editor.getModel(),
        });
      }
    });
  };

  const handleEditorChange = (value) => {
    setMarkdown(value);
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'readme.md';
    document.body.appendChild(link);
    
    link.click();
    
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (monacoEditorRef.current && monacoEditorRef.current.getValue() !== markdown) {
      monacoEditorRef.current.setValue(markdown);
    }
  }, [markdown]);

  const markdownTemplates = [
    {   id: 1,
        title: 'Headings',
        desc: 'Headings',
        fileName: 'heading.md',
    },
    {   
        id: 2,
        title: 'Text Emphasis',
        desc: 'Headings',
        fileName: 'text-emphasis.md',
    }
  ];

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

  useEffect(() => {
    const loadTemplates = async () => {
        const loadedTemplates = await Promise.all(
            markdownTemplates.map(async (template) => {
                const content = await fetchMarkdown(template.fileName);
                return { ...template, content };
            })
        );
        setTemplates(loadedTemplates.filter(t => t.content !== null));
    };
    loadTemplates();
  }, []);

  const handleCopy = async (text) => {
      try {
          await navigator.clipboard.writeText(text);
          setIsCopied(true);
          setTimeout(() => setIsCopied(false), 2000); 
      } catch (err) {
          setIsCopied(false);
      }
  };


  const tabActions = [
    {
      icon: <FaCopy />,
      onClick: () => {handleCopy(markdown)},
      isInputButton: true,
    },
    {
      icon: <FaDownload />,
      onClick: handleDownload,
      isInputButton: true,
    },
    {
      icon: <FaExpand />,
      onClick: () => setIsExpand(!isExpand),
      isInputButton: true,
    },
  ];

  const handleToolsClick = () => {
    setRotation(prevRotation => prevRotation === 0 ? (-360) : 0);
    setToolsShow(!isToolsShow);
  };

  return (
    <div className={clsx(styles.inputcontainer, { [styles.expand] : isExpand })}>
      { isCopied && 
        <div className={clsx(styles.toast)}>
          <FaClipboardCheck />
          <span>Đã sao chép</span>
        </div>
      }
      <div className={clsx(styles.toolslide, {[styles.show] : isToolsShow})}>
        {templates.map((template) => (
            <MarkdownPreview
                key={template.id}
                title={template.title}
                desc={template.desc}
                markdownContent={template.content}
                onCopy={() => handleCopy(template.content)}
            />
        ))}
      </div>
      <div className={clsx(styles.head)}>
        <div className={clsx(styles.tools)} style={{ transform: `rotate(${rotation}deg)` }}>
          <HeadButton icon={<FaSearch />} onClick={() => handleToolsClick()} />
          <div className={clsx(styles.searchbar)}>
            <input type="text" />
            <FaSearch />
          </div>
        </div>
        <TabHead actions={tabActions} isPreviewHead={false}/>
      </div>
      <Editor
        className={clsx(styles.editor)}
        language="markdown"
        theme="vs" //vs-dark, vs-light, hc-black
        value={markdown}
        onMount={handleEditorDidMount}
        onChange={handleEditorChange}
        options={{
          minimap: { 
            enabled: false 
          },
          stickyScroll: {
              enabled: false
          },
          scrollbar: {
            vertical: 'hidden',
            horizontal: 'hidden'
          },
          padding: {
            top: 0,
            bottom: 0,
          },
          lineNumbers: 'off',
          wordWrap: 'on',
          selectOnLineNumbers: true,
          renderLineHighlight: 'all',
          contextmenu: false,
          quickSuggestions: false,
          wordBasedSuggestions: false,
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  );
});

export default EditorInput;