import { useState } from "react";
import { useFormik } from "formik";
// import * as Yup from "yup";

import { Button } from "../../atoms/Button";
import { LoanInput, SelectDate, SelectInput } from "../../atoms/Input/Input";
import Logo from "../../atoms/Logo/Logo";
import FormProgress from "./FormProgress/FormProgress";
import styles from "./FormSection.module.css";

function FormSection() {
  const [formType, setFormType] = useState("personal-info");
  const [date, setDate] = useState({dateOfBirth: null, livingSinceWhen: null, ageOfBusiness: null});
  const handleDateChange = (value) => {
        setDate({...date, dateOfBirth: value})
  }
  const dateChangeHandler = (value) => {
        setDate({...date, livingSinceWhen: value})
  }
  const changeDateHandler = (value) => {
        setDate({...date, ageOfBusiness: value})
        console.log(date)
  }

  const selectOptions = {
    gender: ['Male', 'Female', 'Other'],
    maritalStatus: ['Married', 'Widowed', 'Divorced', 'Seperated', 'Single'],
    educationLevel: ['Graduate', 'Technical', 'Secondary', 'Primary', 'None'],
    howDidYouKnowAboutTF: ['Recommendation', 'Advertisement', 'Loan Officer Visit', 'Brochures', 'Other'],
    typeOfHouse: ['Rented', 'Family', 'Mortgaged', 'Own House', 'Others'],
    businessType: ['Sole Proprietorship', 'Enterprise', 'Patnership', 'Cooperate'],
    economicSector: ['Trade/Retail', 'Service', 'Manufacturing', 'Mixed'],
    typeOfEstablishment: ['Market', 'ShoppingComplex', 'Regular Temporary Market', 'Association', 'Independent Establishment']
  }

  const initialValues = {
    firstname: "",
    othernames: "",
    nationality: "",
    stateOfOrigin: "",
    gender: "",
    maritalStatus: "",
    educationLevel: "",
    occupation: "",
    howDidYouKnowAboutTF: "",
    address: "",
    country: "",
    state: "",
    landmark: "",
    typeOfHouse: "",
    phone: "",
    businessName: "",
    businessType: "",
    economicSector: "",
    typeOfEstablishment: "",
    businessAddress: "",
    businessPhone: "",
  }

  const onSubmit = (values) => {
    const submitValues = {...values, ...date}
    console.log(submitValues);
    setFormType('personal-info')
  };
  
  const formik = useFormik({
    initialValues,
    onSubmit,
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
            value={date.dateOfBirth}
            placeholder="Date of Birth"
            name="dateOfBirth"
            handleChange={handleDateChange}
          />
          <SelectInput
            value={formik.values.gender}
            placeholder="Gender"
            selectType="gender"
            options={selectOptions.gender}
            handleChange={formik.handleChange}
          />
          <SelectInput
            value={formik.values.maritalStatus}
            placeholder="Marital Status"
            selectType="maritalStatus"
            handleChange={formik.handleChange}
            options={selectOptions.maritalStatus}
          />
          <SelectInput
            value={formik.values.educationLevel}
            placeholder="Education Level"
            selectType="educationLevel"
            options={selectOptions.educationLevel}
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
            options={selectOptions.howDidYouKnowAboutTF}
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
            value={formik.values.address}
            onChange={formik.handleChange}
          />

          <div className={styles.InputWrap}>
            <LoanInput
              type="text"
              name="country"
              value={formik.values.country}
              onChange={formik.handleChange}
              placeholder="Country"
            />
            <LoanInput
              type="text"
              name="state"
              value={formik.values.state}
              onChange={formik.handleChange}
              placeholder="State"
            />
          </div>
          <LoanInput
            type="text"
            value={formik.values.landmark}
            onChange={formik.handleChange}
            name="landmark"
            placeholder="Landmark"
          />
          <SelectInput
            value={formik.values.typeOfHouse}
            placeholder="Type of House"
            handleChange={formik.handleChange}
            selectType="typeOfHouse"
            options={selectOptions.typeOfHouse}
          />
          <div>
            <SelectDate
              style={{ marginRight: "3%", width: "48.5%" }}
              value={date.livingSinceWhen}
              type="month-year"
              placeholder="Living Since When?"
              handleChange={dateChangeHandler}
            />
            <LoanInput
              style={{ width: "48.5%" }}
              value={formik.values.phone}
              onChange={formik.handleChange}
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
        onSubmit={formik.handleSubmit}
          style={{
            zIndex: formType === "business-info" ? 10 : -1,
            transform: formType === "business-info" ? "scale(1)" : "scale(0)",
          }}
          className={[styles.FormGroup, styles.BusinessInfo].join(" ")}
        >
          <LoanInput
            type="text"
            name="businessName"
            value={formik.values.businessName}
            onChange={formik.handleChange}
            placeholder="Name of Business"
          />
          <div style={{ display: "flex" }}>
            <div className={styles.SelectWrap}>
              <SelectInput
                value={formik.values.businessType}
                options={selectOptions.businessType}
                placeholder="Business Type"
                handleChange={formik.handleChange}
                selectType="businessType"
              />
            </div>
            <div className={styles.SelectWrap}>
              <SelectInput
                value={formik.values.economicSector}
                options={selectOptions.economicSector}
                placeholder="Economic Sector"
                handleChange={formik.handleChange}
                selectType="economicSector"
              />
            </div>
          </div>
          <SelectInput
            value={formik.values.typeOfEstablishment}
            options={selectOptions.typeOfEstablishment}
            placeholder="Type of Establishment"
            handleChange={formik.handleChange}
            selectType="typeOfEstablishment"
          />
          <LoanInput
            type="text"
            value={formik.values.businessAddress}
            onChange={formik.handleChange}
            name="businessAddress"
            placeholder="Business Full Address"
          />

          <SelectDate
            value={date.ageOfBusiness}
            type="month-year"
            placeholder="Age of Business"
            handleChange={changeDateHandler}
          />
          <LoanInput
            name="businessPhone"
            type="tel"
            value={formik.values.businessPhone}
            onChange={formik.handleChange}
            pattern="[0-9]{4}-[0-9]{3}-[0-9]{4}"
            placeholder="Business Phone Number"
            required
          />
          <Button
            clicked={formik.handleSubmit}
            type="submit"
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
