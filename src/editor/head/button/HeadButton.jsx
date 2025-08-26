import clsx from "clsx";
import styles from "./HeadButton.module.css"

const HeadButton = ({ icon, onClick}) => {
  return (
    <>
      <button
        onClick={onClick}
        className={clsx(styles.button)} >
        {icon}
      </button>
    </>
  );
};

export default HeadButton;