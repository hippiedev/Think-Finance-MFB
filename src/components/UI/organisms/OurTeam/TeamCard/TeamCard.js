import styles from './TeamCard.module.css';
import image from '../../../../../assets/images/teamimage.png';

const TeamCard = () => {
    return (
        <div className={styles.TeamCard}>
            <img src={image} alt="team member" />
            <h2>Name</h2>
            <p className={styles.Position}>Position</p>
            <p>short description</p>
        </div>
    )
}

export default TeamCard
