import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaShoppingCart } from "react-icons/fa"; // Import icons
import "./header.css"; // Import CSS file
import Cookies from "js-cookie";


const routesList = [
  { name: "My Profile", path: "/my/profile" },
  { name: "MY Orders", path: "/my/orders" },
];
export const Header = (props) => {
  const { setIsCartOpened, setIsSignup, username, setusername,isLogin,setIsLogin } = props;
  // const [username,setusername]=useState("")
  const onClickLogin=()=>{
    setIsLogin(true)
  }
  const [isListOpened, setIsListOpened] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const onClickCart = () => {
    setIsCartOpened(true);
  };
  const navigate = useNavigate();

  const myIcon = () => {
    setIsListOpened(true);
  };
  const onClicklist = () => {
    setIsListOpened(false);
  };
  const jwtToken = Cookies.get("jwtToken");

  useEffect(() => {
    const getDetails = async () => {
      if (jwtToken) {
        const url = "http://localhost:3003/fetch/customer/details";
        const options = {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${jwtToken}`,
          },
        };
        const response = await fetch(url, options);
        try {
          if (response.ok) {
            const output = await response.json();
            setusername(output[0].customer_name);
          } else {
            console.log("Not Found");
          }
        } catch (e) {
          console.log(e.message);
        }
      } else {
        setusername("");
      }
    };
    getDetails();
  }, [jwtToken]);
  const onClickIcon = () => {
    setIsSignup(true);
  };
  const onClickLogout = () => {
    Cookies.remove("jwtToken");
    setusername("");
    navigate("/customer/login");
    setIsListOpened(false);
  };

  return (
    <header className="header-container">
      <Link to="/" className="link logo-container">
        <img
          src="https://res.cloudinary.com/ddjsaoac6/image/upload/v1742194773/easy-fish-logo-removebg-preview_voa4zc.png"
          alt="logo"
          className="easy-fish-logo"
        />
        
      </Link>

      {/* <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
                ☰
            </div> */}
      <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
        <Link to="/" className="nav-item">
          Home
        </Link>
        <Link to="/cart" className="nav-item">
          Products
        </Link>
      </nav>
      <div className="header-icons">
        <div className="user-icon-container">
          {username ? (
            <FaUser className="user-icon" onClick={myIcon} />
          ) : (
            <FaUser onClick={onClickIcon} className="user-icon" />
          )}

          {username && (
            <p>
              <strong className="user-name"> Welcome {username}</strong>
            </p>
          )}
          {isListOpened && (
            <ul className="routes-list">
              {routesList.map((each) => (
                <Link
                  to={`${each.path}`}
                  onClick={onClicklist}
                  className="list-link"
                >
                  <li className="list">
                    <strong>{each.name}</strong>
                  </li>
                </Link>
              ))}
              <button className="logout-btn" onClick={onClickLogout}>
                logout
              </button>
            </ul>
          )}
        </div>

        <FaShoppingCart className="icon" onClick={onClickCart} />
        <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
      </div>
    </header>
  );
};
