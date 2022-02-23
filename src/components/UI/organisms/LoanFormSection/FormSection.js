import { useState } from "react";

import { Button } from "../../atoms/Button";
import { LoanInput, SelectDate, SelectInput } from "../../atoms/Input/Input";
import Logo from "../../atoms/Logo/Logo";
import FormProgress from "./FormProgress/FormProgress";
import styles from "./FormSection.module.css";

function FormSection() {
  const [formType, setFormType] = useState("client-info");

  const [value, setValue] = useState({
    age: {
      value: ""
    },
    date: {
      value: null
    }
  });

  const handleDateChange = (event) => {
    setValue({...value, date: {value: event}})
  }

  const handleChange = (event) => {
    setValue({...value, age: {value: event.target.value}});
  };

  const formStepHandler = (step) => {
    if (step === "first") {
      setFormType("client-info");
    } else if (step === "second") {
      setFormType("personal-info");
    } else if (step === "third") {
      setFormType("business-info");
    } else if (step === "fourth") {
      setFormType("kin-info");
    } else if (step === "fifth") {
      setFormType("other-info");
    }
  };
  let formTitle;
  let formInfo;

  switch (formType) {
    case "client-info":
      formTitle = "Client Information";
      formInfo =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pretium nulla facilisi varius lobortis amet tincidunt massa amet molestie.";
      break;
    case "personal-info":
      formTitle = "Personal Info";
      formInfo =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pretium nulla facilisi varius lobortis amet tincidunt massa amet molestie.";
      break;
    case "business-info":
      formTitle = "Business Info";
      formInfo =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pretium nulla facilisi varius lobortis amet tincidunt massa amet molestie.";
      break;
    case "kin-info":
      formTitle = "Spouse / Next of Kin Information";
      formInfo =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pretium nulla facilisi varius lobortis amet tincidunt massa amet molestie.";
      break;
    case "other-info":
      formTitle = "Other Information";
      formInfo =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pretium nulla facilisi varius lobortis amet tincidunt massa amet molestie.";
      break;
    default:
      return null;
  }

  return (
    <div className={styles.FormSection}>
      <Logo />
      <FormProgress handleSteps={formStepHandler} formStep={formType} />

      <div className={styles.FormDetails}>
        <h2>{formTitle}</h2>
        <p>{formInfo}</p>
      </div>
      <div className={styles.FormWrap}>
        <div
          style={{
            zIndex: formType === "client-info" ? 10 : -1,
            transform: formType === "client-info" ? "scale(1)" : "scale(0)",
          }}
          className={[styles.FormGroup, styles.BusinessInfo].join(" ")}
        >
          <div className={styles.InputWrap}>
            <LoanInput type="text" id="firstname" name="firstname" placeholder="First Name" />
            <LoanInput type="text" name="midname" placeholder="Middle Name & Last Name" />
          </div>
          <div style={{display: "flex"}}>
          <div style={{float: "left"}} className={styles.SelectWrap}>
            <SelectInput
              value={value.age.value}
              setValue={setValue}
              placeholder="Nationality"
              handleChange={handleChange}
            />
          </div>
          <div style={{float: "right"}} className={styles.SelectWrap}>
            <SelectInput
              value={value.age.value}
              setValue={setValue}
              placeholder="State of Origin"
              handleChange={handleChange}
            />
          </div>
          </div>
          <SelectDate value={value.date.value} placeholder="Date of Birth" handleChange={handleDateChange} />
          <SelectInput
            value={value.age.value}
            setValue={setValue}
            placeholder="Type of House"
            handleChange={handleChange}
          />
          <SelectInput
            value={value.age.value}
            setValue={setValue}
            placeholder="placeholder"
            handleChange={handleChange}
          />
          <SelectInput
            value={value.age.value}
            setValue={setValue}
            placeholder="placeholder"
            handleChange={handleChange}
          />
          <LoanInput placeholder="Placeholder" />
          <SelectInput
            value={value.age.value}
            setValue={setValue}
            placeholder="placeholder"
            handleChange={handleChange}
          />
          <Button
            clicked={() => {
              window.scrollTo(0, 0);
              setFormType("personal-info");
            }}
          >
            Personal Information
          </Button>
        </div>

        <div
          style={{
            zIndex: formType === "personal-info" ? 10 : -1,
            transform: formType === "personal-info" ? "scale(1)" : "scale(0)",
          }}
          className={[styles.FormGroup, styles.PersonalInfo].join(" ")}
        >
          <LoanInput placeholder="Placeholder" />

          <div className={styles.InputWrap}>
            <LoanInput placeholder="Placeholder" />
            <LoanInput placeholder="Placeholder" />
          </div>
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
          <div className={styles.InputWrap}>
            <LoanInput placeholder="Placeholder" />
            <LoanInput placeholder="Placeholder" />
          </div>
          <Button
            clicked={() => {
              window.scrollTo(0, 0);
              setFormType("business-info");
            }}
          >
            Business Information
          </Button>
        </div>

        <div
          style={{
            zIndex: formType === "business-info" ? 10 : -1,
            transform: formType === "business-info" ? "scale(1)" : "scale(0)",
          }}
          className={[styles.FormGroup, styles.BusinessInfo].join(" ")}
        >
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
          <div className={styles.InputWrap}>
            <LoanInput placeholder="Placeholder" />
            <LoanInput placeholder="Placeholder" />
          </div>
          <Button
            clicked={() => {
              window.scrollTo(0, 0);
              setFormType("kin-info");
            }}
          >
            Spouse/Next of Kin Information
          </Button>
        </div>

        <div
          style={{
            zIndex: formType === "kin-info" ? 10 : -1,
            transform: formType === "kin-info" ? "scale(1)" : "scale(0)",
          }}
          className={[styles.FormGroup, styles.BusinessInfo].join(" ")}
        >
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
          <div className={styles.InputWrap}>
            <LoanInput placeholder="Placeholder" />
            <LoanInput placeholder="Placeholder" />
          </div>
          <Button
            clicked={() => {
              window.scrollTo(0, 0);
              setFormType("client-info");
            }}
          >
            Other Information
          </Button>
        </div>
      </div>
    </div>
  );
}

export default FormSection;
