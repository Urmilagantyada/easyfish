import "./customer-review-writing.css"
import {useState,useEffect} from "react"
export const CustomerReviewWriting = () => {
    const [index,setIndex]=useState(0)
    const images=[
        "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466488/fish-1_xw1n6l.jpg",
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
    ]
    useEffect(()=>{
        const image=()=>{
            if (index<images.length-1){
                setIndex(prev=>prev+1)
            }
            else{
                setIndex (0)
            }
        }
        const interval=setInterval(image,1000)
        return ()=>clearInterval(interval)
    },[index])

    return (
      <div className="review-container-customer">
        <div className="review-image-wrapper">
          <img
            src={images[index]}
            alt="Review"
            className="review-image"
          />
        </div>
        <div className="review-form-wrapper">
          <h2 className="review-heading">Please Write Review</h2>
          {/* <label className="review-label">
            Name:
            <input type="text" className="review-input" />
          </label> */}
          <textarea className="review-textarea" rows="5" cols="30" />
          <button className="review-submit-btn">Submit</button>
        </div>
      </div>
    );
  };
  