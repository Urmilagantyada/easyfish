import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhone } from "react-icons/fa";
import "./myprofile.css";
import {ToastContainer,toast} from "react-toastify"
import { CustomerReviewWriting } from "../customer-review-writing/customer-review-writing";
import { IoMdHome } from "react-icons/io";

const MyProfile = ({ setusername }) => {
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    profilePicture: "",
    address:"",
    state:"",
    city:"",
    pinCode:""
  });

  const navigate = useNavigate();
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
        if (response.ok) {
          const output = await response.json();
          setUserDetails({
            name: output[0].customer_name,
            email: output[0].customer_email || "Your email address",
            phoneNumber: output[0].phone_number,
            profilePicture: output[0].customer_image_url,
            address:output[0].address,
            state:output[0].state,
            city:output[0].city,
            pinCode:output[0].zipcode

          });
        }
      }
    };
    getDetails();
  }, [jwtToken]);
  console.log(userDetails)
  useEffect(()=>{
    const displayToast=setTimeout(()=>toast("wellcome to my orders",{
      position:"top-center",
      style:{
        background:"green",
        color:"white"
      }
    }),5000)
    return ()=>clearTimeout(displayToast)
  })

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img
          src={
            userDetails.profilePicture
              ? `http://localhost:3003${userDetails.profilePicture}`
              : "https://via.placeholder.com/100"
          }
          alt="Profile"
          className="profile-img"
        />
        <h2 className="profile-name">{userDetails.name}</h2>
      </div>

      <div className="profile-details">
        <div className="detail-row">
          <div className="name-container">
          <FaUser className="icon" />
          <div className="paragraph-container">
            <p className="detail-label">NAME</p>
            <p className="detail-value">{userDetails.name}</p>
          </div>
          </div>
          <span className="edit">EDIT</span>
        </div>

        <div className="detail-row">
          {/* <FaEnvelope className="icon" /> */}
          <div className="name-container">
          <FaEnvelope className="icon" />
          <div className="paragraph-container">
            <p className="detail-label">MAIL ID</p>
            <p className="detail-value">{userDetails.email}</p>
            </div>
          </div>
          <span className="edit">EDIT</span>
        </div>

        <div className="detail-row">
          <div className="name-container">
          <FaPhone className="icon" />
          <div className="paragraph-container">
            <p className="detail-label">MOBILE NUMBER</p>
            <p className="detail-value">{userDetails.phoneNumber}</p>
            </div>
          </div>
        </div>
        <div className="detail-row">
          <div className="name-container">
          <IoMdHome className="icon" />
          <div className="paragraph-container">
            <p className="detail-label">ADDRESS</p>
            <p className="detail-value">{userDetails.address},{userDetails.city},{userDetails.state}-{userDetails.pinCode}</p>
            </div>
          </div>
        </div>
      </div>
      
      <ToastContainer/>
      <CustomerReviewWriting/>
      
    </div>
  );
};

export default MyProfile;
