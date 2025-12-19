import styles from "./page.module.css";
import Navbar from "@/components/nav.bar/Navbar";
import Footer from "@/components/footer/Footer";

const navList = ["Home", "About", "Contact", "Cart"];
const socialLinks = ["Facebook", "Linkedin", "Viber", "YouTube", "Email"];

export default function Home() {
  return (
    <div>
      <div>
        <Navbar title={"Navigation"} navList={navList} />
      </div>
      <div>
        <Footer title={"Contact Us"} socialLinks={socialLinks} />
      </div>
    </div>
  );
}
