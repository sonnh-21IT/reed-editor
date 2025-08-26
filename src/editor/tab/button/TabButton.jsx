import clsx from "clsx";
import styles from "./TabButton.module.css"

const TabButton = ({ icon, onClick, isInputButton}) => {
  return (
    <>
      <button
        onClick={onClick}
        className={clsx(styles.button, isInputButton ? styles.input : styles.preview)} >
        {icon}
      </button>
    </>
  );
};

export default TabButton;