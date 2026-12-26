import styles from './CV.module.css';

const CV_FILE_URL = "https://drive.google.com/file/d/1boHQIcW1cmBPau3yj72qeMbXb_mn6x-x";

function CV() {
    return (
        <div className={styles.container}>
            <iframe
                className={styles.viewer}
                src={`${CV_FILE_URL}/preview`}
                title="CV of Abdlhamid Bilal"
            />
            <a href={`${CV_FILE_URL}/view`} target="_blank" rel="noopener noreferrer">
                Open CV in a new tab
            </a>
        </div>
    )
}

export default CV
