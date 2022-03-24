import styles from './TeamCard.module.css';
import noimage from '../../../../../assets/images/noimage.webp';
import bamidele from '../../../../../assets/images/bambam.jpeg';
import Efeurhobo from '../../../../../assets/images/Efeurhobo-1.webp';
import alab from '../../../../../assets/images/martin-alabson.jpg';
import kes from '../../../../../assets/images/kes.jpg';
import efe from '../../../../../assets/images/eferhubo.jpg';
import temibod from '../../../../../assets/images/temibod.jpg';

const TeamCard = (props) => {
    let name, position, description, image;
    switch (props.boardMember) {
        case "manager":
          name = "Otaloghene Austin Efeurhubo";
          position = "Managing Director"
          description =
            "He is an Entrepreneur with a niche for product development for the underbanked and unbanked.";
            image = efe
          break;
        case "chairman":
          name = "Bamidele Obafemi Olufela";
          position = "Chairman"
          description =
            "An experienced Investment Banker, he started his professional career with an internship with Procter & Gamble Nigeria Ltd in 2005.";
            image = bamidele
          break;
        case "non-executive":
          name = "Godfrey Efeurhobo";
          position = "Non-Executive Director"
          description =
            "Currently the Chief Commercial Officer in Airtel Nigeria, after moving from Smile Communications Nigeria Limited as their Managing Director.";
            image = Efeurhobo;
          break;
        case "non-executive-2":
          name = "Adegbuyi Taiwo Kesington";
          position = "Non-Executive Director"
          description =
            "Kesington is an experienced Business Manager with over seventeen years’ experience in the Banking and Finance Industry.";
            image = kes;
          break;
        case "non-executive-3":
          name = "Alabson Martin";
          position = "Non-Exectuive Director"
          description =
            "He is a Management and Accounting professional. He started his professional career at United Bank for Africa (UBA) in 2004, and rose to the position of Branch Operation Manager.";
            image = alab;
          break;
        case "non-executive-4":
          name = "Temitope Iyabo Ajayi";
          position = "Non-Executive Director";
          description =
            "She is a very sound banker with over eleven years of experience in the banking industry. She started her banking profession in 2003 with Omega Bank Plc before moving to Ecobank Nigeria Plc.";
            image = temibod;
          break;
        case "non-executive-5":
          name = "Babatunde Paul";
          position = "Non-Executive Director";
          description =
            "An experienced Accountant with a very strong background in finance and years of experience in Banking and Taxation. He started is professional career with Oceanic Bank before moving to Federal Inland Revenue Service (FIRS).";
            image  = noimage
          break;
        default:
          return null;
      }
    return (
        <div className={styles.TeamCard}>
            <img src={image} alt={name} />
            <h2>{name}</h2>
            <p className={styles.Position}>{position}</p>
            <p>{description}</p>
        </div>
    )
}

export default TeamCard
