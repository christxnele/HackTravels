import styles from "@/styles/Home.module.css";

const Home = () => {
  return (
    <div className={styles.main}>
      <div className={styles.tripsContainer}>
      <div className={styles.tripBox}>
        <h3>Trips</h3>
        <div className={styles.tripBox}>
          <h3>Activities</h3>

        <div>
          <img src="./travel.png"/>
       </div>

          </div>
        </div>
      </div>
    </div>
  );
};



export default Home;

