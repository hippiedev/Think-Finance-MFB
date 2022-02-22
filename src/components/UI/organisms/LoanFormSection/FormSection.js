import { useState } from "react";

import { Button } from "../../atoms/Button";
import { LoanInput } from "../../atoms/Input/Input";
import Logo from "../../atoms/Logo/Logo";
import FormProgress from "./FormProgress/FormProgress";
import styles from "./FormSection.module.css";

function FormSection() {
  const [formType, setFormType] = useState("client-info");
  const formStepHandler = (step) => {
    if (step === "first") {
      setFormType("client-info")
    }
    else if (step === "second") {
      setFormType("personal-info")
    }
    else if (step === "third") {
      setFormType("business-info")
    }
    else if (step === "fourth") {
      setFormType("kin-info")
    }
    else if (step === "fifth") {
      setFormType("other-info")
    }
  }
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
          transform:
            formType === "client-info"
              ? "translate(0%, 0%)"
              : "translate(-500%, 0%)",
          zIndex: formType === "client-info" ? 10 : -1,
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
        <Button clicked={() => setFormType("personal-info")}>
          Personal Information
        </Button>
      </div>

      <div
        style={{
          transform:
            formType === "personal-info"
              ? "translate(0%, 0%)"
              : "translate(-500%, 0%)",
          zIndex: formType === "personal-info" ? 10 : -1,
        }}
        className={[styles.FormGroup, styles.PersonalInfo].join(" ")}
      >
        <LoanInput placeholder="Placeholder" />
        <LoanInput placeholder="Placeholder" />
        <LoanInput placeholder="Placeholder" />
        <LoanInput placeholder="Placeholder" />
        <div className={styles.InputWrap}>
          <LoanInput placeholder="Placeholder" />
          <LoanInput placeholder="Placeholder" />
        </div>
        <Button clicked={() => setFormType("business-info")}>
          Business Information
        </Button>
      </div>

      <div
        style={{
          transform:
            formType === "business-info"
              ? "translate(0%, 0%)"
              : "translate(-500%, 0%)",
          zIndex: formType === "business-info" ? 10 : -1,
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
        <Button clicked={() => setFormType("kin-info")}>
          Spouse/Next of Kin Information
        </Button>
      </div>

      <div
        style={{
          transform:
            formType === "kin-info"
              ? "translate(0%, 0%)"
              : "translate(-500%, 0%)",
          zIndex: formType === "kin-info" ? 10 : -1,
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
        <Button clicked={() => setFormType("other-info")}>Other Information</Button>
      </div>

      <div
        style={{
          transform:
            formType === "other-info"
              ? "translate(0%, 0%)"
              : "translate(-500%, 0%)",
          zIndex: formType === "other-info" ? 10 : -1,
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
        <Button clicked={() => setFormType("client-info")}>Submit</Button>
      </div>
      </div>
    </div>
  );
}

export default FormSection;
