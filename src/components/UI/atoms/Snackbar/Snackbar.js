import styles from "./Snackbar.module.css";
import Snackbar from "@mui/material/Snackbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import nairaIcon from '../../../../assets/icons/naira.png';

export default function BreadCrumb(props) {

  return (
    <Snackbar
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      open={props.open}
      autoHideDuration={6000}
      onClose={props.handleClose}
      message={props.message}
    >
      <div className={styles.BreadCrumb}>
        <p>
            {`Total amount to be repaid on chosen amount on ${props.loanType} for ${props.duration} months is:`}
            
            <img src={nairaIcon} alt="" />
            <span> {props.message}</span>
        </p>
        <IconButton
          size="small"
          aria-label="close"
          color="inherit"
          onClick={props.handleClose}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </div>
    </Snackbar>
  );
}
