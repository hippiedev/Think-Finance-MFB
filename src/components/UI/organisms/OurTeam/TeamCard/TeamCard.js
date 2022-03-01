import styles from './TeamCard.module.css';
import teamimage1 from '../../../../../assets/images/teamimage1.png';

const TeamCard = (props) => {
    let name, position, description;
    switch (props.boardMember) {
        case "chairman":
          name = "Bamidele Obafemi Olufela";
          position = "Chairman"
          description =
            "An experienced Investment Banker, he started his professional career with an internship with Procter & Gamble Nigeria Ltd in 2005.";
          break;
        case "non-executive":
          name = "Godfrey Efeurhobo";
          position = "Non-Executive Director"
          description =
            "Currently the Chief Commercial Officer in Airtel Nigeria, after moving from Smile Communications Nigeria Limited as their Managing Director.";
          break;
        case "non-executive-2":
          name = "Adegbuyi Taiwo Kesington";
          position = "Non-Executive Director"
          description =
            "Kesington is an experienced Business Manager with over seventeen years’ experience in the Banking and Finance Industry.";
          break;
        case "non-executive-3":
          name = "Alabson Martin";
          position = "Non-Exectuive Director"
          description =
            "He is a Management and Accounting professional. He started his professional career at United Bank for Africa (UBA) in 2004, and rose to the position of Branch Operation Manager.";
          break;
        case "non-executive-4":
          name = "Temitope Iyabo Ajayi";
          position = "Non-Executive Director";
          description =
            "She is a very sound banker with over eleven years of experience in the banking industry. She started her banking profession in 2003 with Omega Bank Plc before moving to Ecobank Nigeria Plc.";
          break;
        case "non-executive-5":
          name = "Babatunde Paul";
          position = "Non-Executive Director";
          description =
            "An experienced Accountant with a very strong background in finance and years of experience in Banking and Taxation. He started is professional career with Oceanic Bank before moving to Federal Inland Revenue Service (FIRS).";
          break;
        default:
          return null;
      }
    return (
        <div className={styles.TeamCard}>
            <img src={teamimage1} alt="team member" />
            <h2>{name}</h2>
            <p className={styles.Position}>{position}</p>
            <p>{description}</p>
        </div>
    )
}

export default TeamCard
