import styles from "./Snackbar.module.css";
import Snackbar from "@mui/material/Snackbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import nairaIcon from '../../../../assets/icons/naira.png';

export default function BreadCrumb(props) {

  return (
    <Snackbar
      anchorOrigin={{
        vertical: props.vertical || "bottom",
        horizontal: "center",
      }}
      open={props.open}
      autoHideDuration={props.vertical ? 8000 : 6000}
      onClose={props.handleClose}
      message={props.message}
    >
      <div className={styles.BreadCrumb}>
        
          {props.loanType ? (
            <p className={styles.message}>
              {`Total amount to be repaid on chosen amount on ${props.loanType} across ${props.duration} months is:`}{" "}
              <img src={nairaIcon} alt="" />
              <span> {props.message}</span>{" "}
            </p>
          ) : (
            props.message
          )}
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
