import style from "./Footer.module.css";
const Footer = ({ socialLinks, title }) => {
  return (
    <>
      <footer className={style.footer}>
        <div className={style.footerconent}>
          <div>{title}</div>
          <div className={style.footercomponents}>
            {socialLinks.map((item) => (
              <div key={item}>
                {" "}
                <a href="#">{item}</a>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
