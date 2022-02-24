import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

import { Button } from "../../atoms/Button";
import { LoanInput, SelectDate, SelectInput } from "../../atoms/Input/Input";
import Logo from "../../atoms/Logo/Logo";
import FormProgress from "./FormProgress/FormProgress";
import styles from "./FormSection.module.css";

function FormSection() {
  const [formType, setFormType] = useState("personal-info");

  const inputData = {
    gender: ['Male', 'Female', 'Other'],
    maritalStatus: ['Married', 'Widowed', 'Divorced', 'Seperated', 'Single'],
    educationLevel: ['Graduate', 'Technical', 'Secondary', 'Primary', 'None'],
    howDidYouKnowAboutTF: ['Recommendation', 'Advertisement', 'Loan Officer Visit', 'Brochures', 'Other']
  }

  const initialValues = {
    firstname: "",
    othernames: "",
    nationality: "",
    stateOfOrigin: "",
    dateOfBirth: null,
    gender: "",
    maritalStatus: "",
    educationLevel: "",
    occupation: "",
    howDidYouKnowAboutTF: "",

  }

  const onSubmit = (values) => {
    setFormType('personal-info')
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("invalid email format")
      .required("This is a required field"),
    password: Yup.string().required("No password provided."),
  });

  const formik = useFormik({
    initialValues,
    onSubmit,
    validationSchema,
  });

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
            <LoanInput
              type="text"
              name="firstname"
              value={formik.values.firstname}
              onChange={formik.handleChange}
              placeholder="First Name"
            />
            <LoanInput
              type="text"
              name="othernames"
              value={formik.values.othernames}
              onChange={formik.handleChange}
              placeholder="Middle Name & Last Name"
            />
          </div>
          <div className={styles.InputWrap}>
            <LoanInput
              type="text"
              id="nationality"
              name="nationality"
              value={formik.values.nationality}
              onChange={formik.handleChange}
              placeholder="Nationality"
            />
            <LoanInput
              type="text"
              name="stateOfOrigin"
              value={formik.values.stateOfOrigin}
              onChange={formik.handleChange}
              placeholder="State of Origin"
            />
          </div>
          <SelectDate
            value={formik.values.dateOfBirth}
            placeholder="Date of Birth"
            name="dateOfBirth"
            handleChange={formik.handleChange}
          />
          <SelectInput
            value={formik.values.gender}
            placeholder="Gender"
            selectType="gender"
            options={inputData.gender}
            handleChange={formik.handleChange}
          />
          <SelectInput
            value={formik.values.maritalStatus}
            placeholder="Marital Status"
            selectType="maritalStatus"
            handleChange={formik.handleChange}
            options={inputData.maritalStatus}
          />
          <SelectInput
            value={formik.values.educationLevel}
            placeholder="Education Level"
            selectType="educationLevel"
            options = {inputData.educationLevel}
            handleChange={formik.handleChange}
          />
          <LoanInput
            onChange={formik.handleChange}
            value={formik.values.occupation}
            placeholder="Occupation"
            name="occupation"
          />
          <SelectInput
            value={formik.values.howDidYouKnowAboutTF}
            options={inputData.howDidYouKnowAboutTF}
            placeholder="How Did You Know About Think Finance?"
            handleChange={formik.handleChange}
            selectType="howDidYouKnowAboutTF"
          />
          <Button
            clicked={() => {
              window.scrollTo(0, 0);
              setFormType("residential-info");
            }}
          >
            Residential Information
          </Button>
        </div>

        <div
          style={{
            zIndex: formType === "residential-info" ? 10 : -1,
            transform:
              formType === "residential-info" ? "scale(1)" : "scale(0)",
          }}
          className={[styles.FormGroup, styles.PersonalInfo].join(" ")}
        >
          <LoanInput
            type="text"
            name="address"
            placeholder="Full Residential Address"
          />

          <div style={{ display: "flex" }}>
            <div className={styles.SelectWrap}>
              <SelectInput
              options={inputData.gender}
                value={formik.values.firstname}
                placeholder="Nationality"
                handleChange={formik.handleChange}
              />
            </div>
            <div className={styles.SelectWrap}>
              <SelectInput
              options={inputData.gender}
                value={formik.values.firstname}
                placeholder="State of Origin"
                handleChange={formik.handleChange}
              />
            </div>
          </div>
          <LoanInput type="text" name="landmark" placeholder="Landmark" />
          <SelectInput
            value={formik.values.firstname}
            options={inputData.gender}
            placeholder="Type of House"
            handleChange={formik.handleChange}
          />
          <div>
            <SelectDate
              style={{ marginRight: "3%", width: "48.5%" }}
              value={formik.values.dateOfBirth}
              type="month-year"
              placeholder="Living Since When?"
              handleChange={formik.handleChange}
            />
            <LoanInput
              style={{ width: "48.5%" }}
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
          <LoanInput
            type="text"
            name="business"
            placeholder="Name of Business"
          />
          <div style={{ display: "flex" }}>
            <div className={styles.SelectWrap}>
              <SelectInput
                value={formik.values.firstname}
                options={inputData.gender}
                placeholder="Business Type"
                handleChange={formik.handleChange}
              />
            </div>
            <div className={styles.SelectWrap}>
              <SelectInput
                value={formik.values.firstname}
                options={inputData.gender}
                placeholder="Economic Sector"
                handleChange={formik.handleChange}
              />
            </div>
          </div>
          <SelectInput
            value={formik.values.firstname}
            options={inputData.gender}
            placeholder="Business Type"
            handleChange={formik.handleChange}
          />
          <SelectInput
            value={formik.values.firstname}
            options={inputData.gender}
            placeholder="Type of Establishment"
            handleChange={formik.handleChange}
          />
          <LoanInput
            type="text"
            name="address"
            placeholder="Business Full Address"
          />

          <SelectDate
            value={formik.values.dateOfBirth}
            type="month-year"
            placeholder="Age of Business"
            handleChange={formik.handleChange}
          />
          <LoanInput
            name="phone"
            type="tel"
            pattern="[0-9]{4}-[0-9]{3}-[0-9]{4}"
            placeholder="Business Phone Number"
            required
          />
          <Button
            clicked={() => {
              window.scrollTo(0, 0);
              setFormType("documents");
            }}
          >
            Documents Upload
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
            Finish
          </Button>
        </div>
      </div>
    </div>
  );
}

export default FormSection;
