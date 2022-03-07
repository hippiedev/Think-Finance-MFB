import styles from './TopSection.module.css'

const TopSection = (props) => {
    return (
        <div className={styles.TopSection}>
            <h1>{props.title}</h1>
        </div>
    )
}

export default TopSection
