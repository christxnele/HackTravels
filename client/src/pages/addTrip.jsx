import styles from "../styles/TripForm.module.css";

const AddTrip = () => {
  return (
    <div className={styles.container}>
      <h2>Add a Trip</h2>
<<<<<<< HEAD
      {/* Add your form here with .tripForm as className */}
      <form className={styles.tripForm}>
        <label htmlFor="destination">Destination:</label>
        <input type="text" name="destination" required />
        <button type="submit">Add Trip</button>
       </form>

        <label htmlFor="startDate">Start Date:</label>
        <input
        type="date"
        name="start date"
        required
        />
         
         <label htmlFor="endDate">End Date:</label>
        <input
        type="date"
        name="end date"
        required
        />

        <label htmlFor="Journal Entry">Journal Entry:</label>
        <textarea name ="entry"
        
        required
        />    
      
=======
      <form className={styles.tripForm}>
        <label htmlFor="destination">Destination:</label>
        <input type="text" name="destination" required />

        <label htmlFor="startDate">Start Date:</label>
        <input type="date" name="startDate" required />

        <label htmlFor="endDate">End Date:</label>
        <input type="date" name="endDate" required />

        <label htmlFor="entry">Journal Entry:</label>
        <textarea name="entry" required></textarea>

        <button type="submit">Add Trip</button>
      </form>
>>>>>>> upstream/part4
    </div>

  )
};

export default AddTrip;
