import clsx from "clsx";
import styles from "./ToolButton.module.css"

const ToolButton = ({ icon, file, onInsert, formatBefore, formatAfter }) => {
  return (
    <>
      <button
        onClick={() => onInsert(file, formatBefore, formatAfter)}
        className={clsx(styles.button)} >
        {icon}
      </button>
    </>
  );
};

export default ToolButton;