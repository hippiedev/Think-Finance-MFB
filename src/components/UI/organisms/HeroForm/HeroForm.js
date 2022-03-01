import { useReducer, useState } from "react";
import { Button } from "../../atoms/Button";
import {
  FormInput,
  FormSelectInput,
} from "../../molecules/FormInput/FormInput";
import styles from "./HeroForm.module.css";
import { useFormik } from "formik";
import BreadCrumb from "../../atoms/Snackbar/Snackbar";

function reducer(state, action) {
const multiple = action.payload.duration
  switch (action.type) {
    case "Consumer Loan":
      return action.payload.amount + (action.payload.amount * ((4*multiple) / 100));
    case "Business Loan":
      return action.payload.amount + (action.payload.amount * ((6.5*multiple) / 100));
    case "Education Loan":
      return action.payload.amount + (action.payload.amount * ((3.333333333*multiple)) / 100);

    default:
      return state;
  }
}

const HeroForm = () => {
    const [open, setOpen] = useState(false);
  
    const handleClose = (event, reason) => {
      if (reason === 'clickaway') {
        return;
      }
  
      setOpen(false);
    };
  const selectOptions = {
    loanType: [
      "Consumer Loan",
      "Business Loan",
      "Education Loan",
    ],
    duration: [3, 6, 9, 12, 15, 18, 21, 24],
  };
  const initialValues = {
    amount: "",
    loanType: "",
    duration: "",
  };
  const onSubmit = (values) => {
    dispatch({
      type: values.loanType,
      payload: { amount: values.amount, duration: values.duration },
    });
    setOpen(true)
  };
  const formik = useFormik({
    initialValues,
    onSubmit,
  });
  
  console.log(formik.values.duration)
  const [result, dispatch] = useReducer(reducer, 0);

  return (
    <>
    <BreadCrumb open={open} handleClose={handleClose} loanType={formik.values.loanType} duration={formik.values.duration} message={Math.ceil(result).toLocaleString()} /> 
    <div className={styles.HeroForm}>
      <div className={styles.FormHeader}>
        <h1>How much do you want</h1>
        <p>Enter your preferred loan specifications below</p>
      </div>
      <div id={styles.Wrap}>
        <FormInput
          name="amount"
          value={formik.values.amount}
          label="amount (naira)"
          placeholder="Enter Amount here"
          type="number"
          onChange={formik.handleChange}
        />
      </div>
      <div id={styles.Wrap}>
        <FormSelectInput
          value={formik.values.loanType}
          handleChange={formik.handleChange}
          options={selectOptions.loanType}
          label="loan type"
          placeholder="Select Loan Type"
          selectType="loanType"
        />
      </div>
      <div id={styles.Wrap}>
        <FormSelectInput
          value={formik.values.duration}
          handleChange={formik.handleChange}
          options={selectOptions.duration}
          label="duration"
          placeholder="Select Duration"
          selectType="duration"
          duration
        />
      </div>
      <div id={styles.Wrap}>
        <Button clicked={formik.handleSubmit} type="submit">
          Calculate
        </Button>
      </div>
    </div>
    </>
  );
};

export default HeroForm;
