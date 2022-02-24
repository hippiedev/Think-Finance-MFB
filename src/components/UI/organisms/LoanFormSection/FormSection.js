import { useState } from "react";

import { Button } from "../../atoms/Button";
import { LoanInput, SelectDate, SelectInput } from "../../atoms/Input/Input";
import Logo from "../../atoms/Logo/Logo";
import FormProgress from "./FormProgress/FormProgress";
import styles from "./FormSection.module.css";

function FormSection() {
  const [formType, setFormType] = useState("personal-info");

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
      setFormType("personal-info");
    } else if (step === "second") {
      setFormType("residential-info");
    } else if (step === "third") {
      setFormType("business-info");
    } else if (step === "fourth") {
      setFormType("documents");
    }
  };
  let formTitle;
  let formInfo;

  switch (formType) {
    case "personal-info":
      formTitle = "Personal Information";
      formInfo =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pretium nulla facilisi varius lobortis amet tincidunt massa amet molestie.";
      break;
    case "residential-info":
      formTitle = "Residential Information";
      formInfo =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pretium nulla facilisi varius lobortis amet tincidunt massa amet molestie.";
      break;
    case "business-info":
      formTitle = "Business Information";
      formInfo =
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pretium nulla facilisi varius lobortis amet tincidunt massa amet molestie.";
      break;
    case "documents":
      formTitle = "Documents Upload";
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
            zIndex: formType === "personal-info" ? 10 : -1,
            transform: formType === "personal-info" ? "scale(1)" : "scale(0)",
          }}
          className={[styles.FormGroup, styles.BusinessInfo].join(" ")}
        >
          <div className={styles.InputWrap}>
            <LoanInput type="text" id="firstname" name="firstname" placeholder="First Name" />
            <LoanInput type="text" name="midname" placeholder="Middle Name & Last Name" />
          </div>
          <div style={{display: "flex"}}>
          <div  className={styles.SelectWrap}>
            <SelectInput
              value={value.age.value}
              setValue={setValue}
              placeholder="Nationality"
              handleChange={handleChange}
            />
          </div>
          <div className={styles.SelectWrap}>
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
            placeholder="Gender"
            handleChange={handleChange}
          />
          <SelectInput
            value={value.age.value}
            setValue={setValue}
            placeholder="Marital Status"
            handleChange={handleChange}
          />
          <SelectInput
            value={value.age.value}
            setValue={setValue}
            placeholder="Education Level"
            handleChange={handleChange}
          />
          <LoanInput placeholder="Occupation" />
          <SelectInput
            value={value.age.value}
            setValue={setValue}
            placeholder="How did you know about Think Finance?"
            handleChange={handleChange}
          />
          <Button
            clicked={() => {
              window.scrollTo(0, 0);
              setFormType("residential-info");
            }}
          >
            Personal Information
          </Button>
        </div>

        <div
          style={{
            zIndex: formType === "residential-info" ? 10 : -1,
            transform: formType === "residential-info" ? "scale(1)" : "scale(0)",
          }}
          className={[styles.FormGroup, styles.PersonalInfo].join(" ")}
        >
          <LoanInput type="text" name="address" placeholder="Full Residential Address" />

          <div style={{display: "flex"}}>
          <div  className={styles.SelectWrap}>
            <SelectInput
              value={value.age.value}
              setValue={setValue}
              placeholder="Nationality"
              handleChange={handleChange}
            />
          </div>
          <div className={styles.SelectWrap}>
            <SelectInput
              value={value.age.value}
              setValue={setValue}
              placeholder="State of Origin"
              handleChange={handleChange}
            />
          </div>
          </div>
          <LoanInput type="text" name="landmark" placeholder="Landmark" />
          <SelectInput
              value={value.age.value}
              setValue={setValue}
              placeholder="Type of House"
              handleChange={handleChange}
            />
          <div style={{display: "flex", flexDirection: 'row'}}>
            <SelectDate
              style={{marginRight: '3%', width: "50%"}}
              value={value.date.value}
              type="month-year"
              placeholder="Living Since When?"
              handleChange={handleDateChange}
            />
            <LoanInput
              name="phone"
              type="tel"
              pattern="[0-9]{4}-[0-9]{3}-[0-9]{4}"
              placeholder="Phone Number"
              required
            />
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
              setFormType("documents");
            }}
          >
            Spouse/Next of Kin Information
          </Button>
        </div>

        <div
          style={{
            zIndex: formType === "documents" ? 10 : -1,
            transform: formType === "documents" ? "scale(1)" : "scale(0)",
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
              setFormType("personal-info");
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
