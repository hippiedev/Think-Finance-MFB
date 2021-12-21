import styles from "./OurStory.module.css";

function OurStory() {
  return (
    <div className={styles.OurStory}>
      <h3 className={styles.Title}>Our Story</h3>
      <div className={styles.Wrapper}>
        <p className={styles.Content}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae iaculis
          ridiculus a in dolor varius vitae, in a. Ut sed eget amet, elementum.
          Tincidunt mauris et netus dignissim nisl, pellentesque penatibus
          turpis fringilla. Imperdiet sit neque nibh netus leo sociis. Tristique
          sed velit nullam eu aliquam porttitor imperdiet fames. Et urna, <br />
          <br />
          Netus quis sed massa sit. Augue cras nunc suspendisse vestibulum
          venenatis dui lectus dolor nisl. Feugiat lorem non nunc, imperdiet.
          Sed cras posuere odio ultrices posuere integer auctor. Quis ac eu
          tellus egestas. Felis est sed mi etiam ante. Interdum amet erat nulla
          tellus consectetur egestas sagittis consequat sapien. Eu fermentum{" "}
          <br />
          <br />
          Sodales gravida purus leo bibendum sed ac consectetur neque, dui. Est
          mauris arcu, blandit gravida neque fames ligula aenean ac. Viverra
          tincidunt lorem convallis sit a in quisque. Erat consequat pretium
          maecenas ac facilisi dis lacinia. Maecenas eget morbi.
        </p>
        <div className={styles.StatsWrap}>
            <div className={styles.Stat}>
                <p>Licensed in</p>
                <h3>2017</h3>
            </div>
            <div className={styles.Stat}>
                <p>Currently banked</p>
                <h3>16,000+</h3>
                <p>Customers</p>
            </div>
            <div className={styles.Stat}>
                <p>Over</p>
                <h3>165Million</h3>
                <p>Loans Disbursed</p>
            </div>
            <div className={styles.Stat}>
                <p>Over</p>
                <h3>165Million</h3>
                <p>Loans Disbursed</p>
            </div>
        </div>
      </div>
    </div>
  );
}

export default OurStory;
