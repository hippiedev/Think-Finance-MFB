import styles from './LoanProcess.module.css'

function LoanProcess(props) {
    const {numberOfSteps} = props;
    const arrayItems = Array.from(Array(numberOfSteps).keys());
    return (
      <div className={styles.LoanProcess}>
        <p>{numberOfSteps || "#"} steps in getting your loan approved</p>
        <div className={styles.ProgressBar}>
          {arrayItems.map((item) => {
            const itemNum = item + 1;
            return (
              <span
                key={itemNum}
                className={styles.arrayItem}
                data-item={"step " + itemNum}
              ></span>
            );
          })}
        </div>
        <div className={styles.StepInfo}>
          <h3>Provide Personal Details</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Semper
            euismod ultrices quam tempor adipiscing amet lorem phasellus. Ac
            pretium id dui duis mi nunc sem auctor. Risus rutrum odio tortor.
          </p>
        </div>
      </div>
    );
}

export default LoanProcess
