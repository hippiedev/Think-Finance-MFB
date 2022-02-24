import styles from "./Input.module.css";
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import * as React from 'react';
import TextField from '@mui/material/TextField';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import DatePicker from '@mui/lab/DatePicker';

export const SelectDate = (props) => {
  const {handleChange, value, placeholder} = props

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DatePicker
        disableFuture
        views={props.type === "month-year" ? ['year', 'month'] : ['year', 'month', 'day']}
        label={placeholder}
        value={value}
        openTo="year"
        onChange={(newValue) => {handleChange(newValue)}}
        renderInput={(params) => <TextField {...props} size="small" className={styles.DateInput} {...params} />}
      />
    </LocalizationProvider>
  );
}

export const SelectInput = (props) => {
  const {handleChange, value, placeholder} = props

  return (
    <div>
      <FormControl size="small" style={{width: "100%", marginBottom: "36px", padding: 0}}>
        <InputLabel id={styles.SelectLabel}>{placeholder}</InputLabel>
        <Select
          className={styles.LoanSelect}
          labelId="select"
          id="select"
          value={value}
          label={placeholder}
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}

export const Input = (props) => {
  return <input className={styles.Input} {...props} />;
};

export const LoanInput = (props) => {
  return <input className={styles.LoanInput} {...props} />;
};
