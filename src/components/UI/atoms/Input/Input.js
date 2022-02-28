import styles from "./Input.module.css";
import { makeStyles } from "@mui/styles";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import DatePicker from '@mui/lab/DatePicker';
import { FormHelperText } from "@mui/material";

const useStyles = makeStyles({
  root: {
    outline: 'none',
    border: 'none',
    fontFamily: 'IBM Plex Sans'
  }
})

export const SelectDate = (props) => {
  const {handleChange, value, placeholder} = props;
  const classes = useStyles();

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DatePicker
        disableFuture
        views={props.type === "month-year" ? ['year', 'month'] : ['year', 'month', 'day']}
        label={placeholder}
        value={value}
        openTo="year"
        onChange={(newValue) => {handleChange(newValue)}}
        renderInput={(params) => <TextField style={props.style} size="small" className={[styles.DateInput, classes.root].join(' ')} {...params} />}
      />
    </LocalizationProvider>
  );
}

export const SelectInput = (props) => {
  const {handleChange, value, placeholder, options, selectType} = props

  const classes = useStyles()

  return (
    <div>
      <FormControl error={props.error} className={classes.root} size="small" style={{width: "100%", marginBottom: "36px", padding: 0}}>
        <InputLabel id={styles.SelectLabel}>{placeholder}</InputLabel>
        <Select
          className={[styles.LoanSelect, classes.root].join(' ')}
          labelId="select"
          id={selectType}
          name={selectType}
          value={value}
          label={placeholder}
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          {options.map(option => {
            return <MenuItem id={styles.SelectLabel} key={Math.random()} value={option}>{option}</MenuItem>
          })}
        </Select>
        {props.helper ? <em sx={styles.HelperText}>{props.helper}</em> : null}
      </FormControl>
    </div>
  );
}

export const Input = (props) => {
  return <input className={styles.Input} {...props} />;
};

export const LoanInput = (props) => {
  return (
    <div className={styles.InputWrap}>
      <input className={styles.LoanInput} style={{border: props.error ? "1px solid red" : null}} {...props} />
      {props.helper? <em className={styles.HelperText}>{props.helper}</em> : null}
    </div>
  );
};
