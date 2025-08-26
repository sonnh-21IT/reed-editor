import styles from "./EditorTool.module.css"
import clsx from "clsx";
import { BiCodeBlock } from "react-icons/bi";
import { FaBold, FaCode, FaHeading, FaItalic, FaLink, FaList, FaRegImages, FaTable, FaTextSlash} from "react-icons/fa6";
import ToolButton from "./button/ToolButton"

const markdownButtons = [
  { file: 'heading.md', icon: <FaHeading />, formatBefore: '# ', formatAfter: '' },
  { file: 'bold.md', icon: <FaBold />, formatBefore: '**', formatAfter: '**' },
  { file: 'italic.md', icon: <FaItalic />, formatBefore: '*', formatAfter: '*' },
  { file: 'textslash.md', icon: <FaTextSlash />, formatBefore: '~~', formatAfter: '~~' },
  { file: 'list.md', icon: <FaList />, formatBefore: '- ', formatAfter: '' },
  { file: 'images.md', icon: <FaRegImages />, formatBefore: '![Alt text](', formatAfter: ')' },
  { file: 'link.md', icon: <FaLink />, formatBefore: '[Link text](', formatAfter: ')' },
  { file: 'table.md', icon: <FaTable />, formatBefore: '', formatAfter: '' }, // Bảng có logic phức tạp hơn
  { file: 'codeinline.md', icon: <FaCode />, formatBefore: '`', formatAfter: '`' },
  { file: 'codeblock.md', icon: <BiCodeBlock />, formatBefore: '```\n', formatAfter: '\n```' },
];

const EditorTool = ({ onInsert }) => {
    return (
        <>
            <div className={clsx(styles.tools)}>
                {markdownButtons.map((button, index) => (
                    <ToolButton
                      key={index}
                      icon={button.icon}
                      file={button.file}
                      onInsert={onInsert}
                      formatBefore={button.formatBefore}
                      formatAfter={button.formatAfter}
                    />
                ))}
            </div>
        </>
    );
}

export default EditorTool;