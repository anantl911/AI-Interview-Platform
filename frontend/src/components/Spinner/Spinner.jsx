import styles from "./spinner_style.module.css";

const Spinner = ( {postSpinnerText, isLoading}) => {
    return <div className="w-full justify-center relative top-1 text-md flex">
    { isLoading && (<span className={styles.loader} />)}
    <p className="relative bottom-1 left-2 text-md">{postSpinnerText}</p>
    </div>
};

export default Spinner;
