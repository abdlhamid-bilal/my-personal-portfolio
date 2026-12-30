import styles from './CV.module.css';

const CV_FILE_URL = "/CV_Abdlhamid_Bilal.pdf";

function CV() {
    return (
        <div className={styles.container}>
            {/* Browsers without a built-in PDF viewer (Android) show the picture instead */}
            <object
                className={styles.viewer}
                data={CV_FILE_URL}
                type="application/pdf"
                aria-label="CV of Abdlhamid Bilal"
            >
                <a href={CV_FILE_URL}>
                    <img className={styles.fallback} src="/assets/cv.webp" alt="CV of Abdlhamid Bilal" />
                </a>
            </object>
            <a href={CV_FILE_URL} target="_blank" rel="noopener noreferrer">
                Open CV in a new tab
            </a>
        </div>
    )
}

export default CV
