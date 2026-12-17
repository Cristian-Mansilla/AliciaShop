import Image from "next/image";
// styles
import style from "./navbar.module.css";
// assets
import logo from "./assets/logo.png";
import login from "./assets/login.ico";
import cart from "./assets/cart.ico";

const Navbar: React.FC = (): React.ReactElement => {
  return (
    <>
      <section className={`text-xl text-black ${style.navbar}`}>
        <div className={style.container}>
          <Image className={style.logo} src={logo} alt="logo" />

          <nav className={style.navElements}>
            <a>Tienda</a>
            <a>Contacto</a>
            <a>Historial</a>
          </nav>

          <div className={style.navUtilityBotton}>
            <button className={style.ico}>
              <Image src={login} alt="login" />
            </button>
            <button className={style.ico}>
              <Image src={cart} alt="cart" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Navbar;
