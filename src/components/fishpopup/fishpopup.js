import { useState, useEffect } from "react";
import { RiSubtractFill } from "react-icons/ri";
import { IoMdAdd } from "react-icons/io";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./fishpopup.css";
// import { fishProducts } from "../home-page/home-page";
import { ImCross } from "react-icons/im";
import { MoneyCheckingContainer } from "../moneycheckingcontainer/moneychecking";

const settings = {
    dots: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
};

export const FishPopup = ({ cartList, setCartList, setIsPopupOpened, displayedList, setDisplayedList, display, setDisplay }) => {
    const [enterCategory, setEnterCategory] = useState("");
    

    useEffect(() => {
        if (enterCategory) {
            const updatedList = displayedList.filter(each =>
                each.name.toLowerCase().includes(enterCategory.toLowerCase())
            );
            setDisplayedList(updatedList);
        } else {
            setDisplayedList(displayedList);
        }
    }, [enterCategory]);

    const totalPrice = cartList.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const onClickIcon = () => setIsPopupOpened(false);

    const onClickWeight = (e) => {
      // e.target.value=e.target.options[e.target.selectedIndex].weight
      const updatedPrice = displayedList.map((each) => {
        if (each.id === e.target.id) {
          return {
            ...each,
            
            defaultWeight: e.target.options[e.target.selectedIndex].textContent,
            defaultWeightId: parseInt(e.target.options[e.target.selectedIndex].id),
          };
        } else {
          return each;
        }
      });
      const updatedBestSeller=display.map(each=>{
        if (each.id===e.target.id){
          return {...each,defaultWeight:e.target.options[e.target.selectedIndex].textContent,defaultWeightId:e.target.options[e.target.selectedIndex].id}
        }
        else{
          return each
        }
      })
  
      setDisplayedList(updatedPrice);
      setDisplay(updatedBestSeller)
    };
  
    const onClickAdd = (e) => {
        const updatedQuantity = displayedList.map((each) => {
          if (each.id === e.target.id) {
            return {
              ...each,
              quantity: each.quantity + 1,
              quantityByWeight: each.quantityByWeight.map((weight) => {
                if (
                  weight.weight === each.defaultWeight &&
                  weight.id === each.defaultWeightId
                ) {
                  return { ...weight, quantity: weight.quantity + 1 };
                } else {
                  return weight;
                }
              }),
            };
          } else {
            return each;
          }
        });
        const updatedBestSeller=display.map(each=>{
          if (each.id===e.target.id){
            return {...each,quantity:each.quantity+1,quantityByWeight:each.quantityByWeight.map(weight=>{
              if (weight.id===each.defaultWeightId){
                return {...weight,quantity:weight.quantity+1}
              }
              else{
                return weight
              }
            })}
          }
          else{
            return each
          }
        })
    
        
        
        setDisplayedList(updatedQuantity);
        setDisplay(updatedBestSeller)
      };
      
      
    
      //   const quantityUpdate = displayedList.map((each) => {
      //     if (each.id === e.target.id) {
      //       return {
      //         ...each,
      //         defaultWeight: "1kg",
      //         quantity: 0,
      //         quantityByWeight: each.quantityByWeight.map((weight) => {
      //           if (weight.weight !== each.defaultWeight) {
      //             return { ...weight, quantity: 0 };
      //           } else {
      //             return weight;
      //           }
      //         }),
      //       };
      //     } else {
      //       return each;
      //     }
      //   });
      //   setDisplayedList(quantityUpdate);
      //   const isItemInCart = (cartList || []).find((each) => {
      //     if (
      //       each.id === e.target.id &&
      //       each.defaultWeight === e.target.dataset.key
      //     ) {
      //       return each;
      //     }
      //     return null;
      //   });
      //   if (isItemInCart) {
      //     const updatedCart = cartList.map((each) => {
      //       if (each.id === isItemInCart.id) {
      //         return {
      //           ...each,
      //           quantity:isItemInCart.map(weight=>{if (weight.id===each.defaultWeightId){
      //             return {...weight,quantity:weight.quantity+1}
      //         }
      //         else{
      //             return weight
      //         }
      //         }),
      //           quantityByWeight: each.quantityByWeight.map((weight) => {
      //             if (weight.weight === each.defaultWeight) {
      //               return { ...weight, quantity: weight.quantity + 1 };
      //             } else {
      //               return weight;
      //             }
      //           }),
      //         };
      //       }
      //     });
      //     setCartList(updatedCart);
      //   } else {
      //     const addNewItemToCart = displayedList.find(
      //       (each) => each.id === e.target.id
      //     );
      //     console.log(addNewItemToCart, "hi");
      //     if (addNewItemToCart) {
      //       setCartList((prev) => [...prev, addNewItemToCart]);
      //     }
      //   }
      // };
      const onClickAddToCart = (e) => {
        const updatedQuantity = displayedList.map((each) => {
          if (each.id === e.target.id && each.defaultWeight === e.target.dataset.key) {
            return {
              ...each,
              quantity: 0,
              // defaultWeight: "500gm",
              // quantityByWeight: each.quantityByWeight.map((weight) =>
              //   weight.id === each.defaultWeightId
              //     ? { ...weight, quantity: 0 }
              //     : weight
              // ),
            };
          }
          return each;
        });
        const updatedBestSeller=display.map(each=>{
          if (each.id===e.target.id){
            return {...each,quantity:0,defaultWeight:"500gm"
              
            }}
          
          else{
            return each
          }
        })
      
        const isItemInCart = cartList.find(
          (each) => each.id === e.target.id && each.defaultWeight === e.target.dataset.key
    
        );
        const isItemInUpdated=displayedList.find(each=>each.id===e.target.id && each.defaultWeight===e.target.dataset.key)
        console.log("up",updatedQuantity)
        console.log("lol",isItemInUpdated)
        
    console.log("Searching for ID:", e.target.id, "Weight:", e.target.dataset.key);
    
      
        if (isItemInCart) {
          // const updatedCart = cartList.map((each) => {
          //   if (each.id === e.target.id && each.defaultWeight === e.target.dataset.key) {
          //     return {
          //       ...each,
          //       quantity: isItemInCart.quantity+1,
          //       quantityByWeight: isItemInCart.quantityByWeight.map((weight) =>
          //         weight.id === isItemInCart.defaultWeightId && weight.weight===e.target.dataset.key
          //           ? { ...weight, quantity: weight.quantity+each.quantity }
          //           : weight
          //       ),
          //     };
          //   }
          //   return each;
          // });
          // setCartList(updatedCart);
        setCartList(prev=>prev.map(each=>{
          if (each.id===isItemInCart.id && each.defaultWeight===e.target.dataset.key){
            return {
              ...each,
              quantity:isItemInCart.quantity+isItemInUpdated.quantity,
              quantityByWeight:each.quantityByWeight.map(weight=>{
                if (weight.id===each.defaultWeightId && weight.weight===e.target.dataset.key){
                  return {
                    ...weight,quantity:weight.quantity+isItemInUpdated.quantity
                  }
                }
                else{
                  return weight
                }
              })
            }
          }
          else{
            return each
          }
        }))
        } else {
          const isItemInProduct = displayedList.find(
            (each) => each.id === e.target.id && each.defaultWeight === e.target.dataset.key
          
          );
          setCartList(prev=>[...prev,isItemInProduct])
      
          
        }
      
        setDisplayedList(updatedQuantity);
        setDisplay(updatedBestSeller)
      
      };
      const onClickSub=(e)=>{
        const updatedQuantity=displayedList.map(each=>{
          if (each.id===e.target.id && each.quantity>0){
            return {...each,quantity:each.quantity-1,quantityByWeight:each.quantityByWeight.map(weight=>{
              if (weight.id===each.defaultWeightId){
                return {...weight,quantity:weight.quantity-1}
              }
              else{
                return weight
              }
            })}
          }
          else{
            return each
    
          }
        })
        const updatedBestSeller=display.map(each=>{
          if (each.id===e.target.id && each.quantity>0){
            return {...each,quantity:each.quantity-1,
              quantityByWeight:each.quantityByWeight.map(weight=>{
                if (weight.id===each.defaultWeightId){
                  return {...weight,quantity:weight.quantity-1}
                }
                else{
                  return weight
                }
              })
            }
          }
          else{
            return each
          }
        })
        setDisplayedList(updatedQuantity)
        setDisplay(updatedBestSeller)
      }

    return (
        <div className="popup-container">
            <div className="popup-block">
                <div className="popup-search-container">
                    <input
                        type="text"
                        className="popup-search-input"
                        placeholder="Search for fish..."
                        value={enterCategory}
                        onChange={e => setEnterCategory(e.target.value)}
                    />
                    <ImCross className="imcross" onClick={onClickIcon} />
                </div>
                {displayedList.map((each, index) => (
                    <div className="item-card-1" key={index} id={each.id}>
                        <div className="item-image">
                            <Slider {...settings}>
                                {each.images.map((img, index) => (
                                    <img key={index} src={img} alt={each.name} className="item-image" />
                                ))}
                            </Slider>
                        </div>
                        <h4 className="item-name"><strong>{each.name}</strong></h4>

                        <div className="fish-details-container">
                            <h4>Price: <strong>₹{each.defaultPrice}.00/kg</strong></h4>
                            <select onChange={onClickWeight} id={each.id} value={each.defaultWeight}>
                                {each.quantityByWeight.map(weight => (
                                    <option value={weight.price} id={weight.id} key={weight.weight}>
                                        {weight.weight}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="fish-details-container">
                            <h4>Total Price: <strong> ₹{each.quantity * each.defaultPrice * (each.defaultWeight?parseFloat(each.defaultWeight.match(/[\d.]+/)):0)}.00</strong></h4>
                            <h4>Weight: <strong>{each.defaultWeight}</strong></h4>
                        </div>

                        <div className="quantity-item-item-container">
                            <div className="quantity-container">
                                <div className="button-container">
                                    <RiSubtractFill onClick={onClickSub} id={each.id} />
                                </div>
                                <h4 className="quantity-heading"><strong>{each.quantity}</strong></h4>
                                <div className="button-container">
                                    <IoMdAdd onClick={onClickAdd} id={each.id} />
                                </div>
                            </div>
                            <button
                                className="add-to-cart"
                                id={each.id}
                                data-key={each.defaultWeight}
                                onClick={onClickAddToCart}
                            >
                                Add To Cart
                            </button>
                        </div>
                    </div>
                ))}
                <div className="money-container">
                    <MoneyCheckingContainer cartList={cartList} totalPrice={totalPrice} />
                </div>
            </div>
        </div>
    );
};

