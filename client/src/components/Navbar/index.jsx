import Image from "next/image";
import Link from "next/link";
import styles from "./style.module.css";

const Navbar = () => {
  return (
    <div className={styles.navbar}>
      <div className ={styles.title}>
        <div className={styles.tripBox}>
        <link href="/">HackTravels</link>
          </div>
          <div className={styles.navButtons}>
            <Link href="/addtrip">Add Trip</Link>
            <Link href="/addactivity">Add Activity</Link>
          </div>
        
      </div>
    </div>
  )


  // Return your navbar code here
  // Hint: use your navbar from the HTML workshop
  // Bonus: you can add an image in the .title div for a logo
};

export default Navbar;
