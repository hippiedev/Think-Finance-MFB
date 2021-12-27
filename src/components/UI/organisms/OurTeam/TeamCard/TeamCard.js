import styles from './TeamCard.module.css';
import image from '../../../../../assets/images/teamimage.png';
import teamimage1 from '../../../../../assets/images/teamimage1.png';

const TeamCard = (props) => {
    return (
        <div className={styles.TeamCard}>
            <img src={teamimage1} alt="team member" />
            <h2>Name</h2>
            <p className={styles.Position}>Position</p>
            <p>short description</p>
        </div>
    )
}

export default TeamCard
