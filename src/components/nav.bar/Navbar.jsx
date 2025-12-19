import style from "./Navbar.module.css";

const Navbar = ({ title, navList }) => {
  return (
    <>
      <nav className={style.navbar}>
        <div>{title}</div>
        <div className={style.navcomponents}>
          {navList.map((item) => (
            <div key={item}>
              {" "}
              <button className={style.navbtns}>{item}</button>
            </div>
          ))}
        </div>
      </nav>
      ;
    </>
  );
};

export default Navbar;
