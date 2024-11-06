// Import Navbar from the components folder
<<<<<<< HEAD

=======
import Navbar from "@/components/Navbar";
>>>>>>> upstream/part4
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <div>
      <Navbar />
      <Component {...pageProps} />
    </div>
  );
}
