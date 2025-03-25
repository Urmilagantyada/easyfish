import { fishProducts } from "../home-page/home-page";
import { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowRight } from "react-icons/fa6";
import "./bestseller.css";
import { RiSubtractFill } from "react-icons/ri";
import { IoMdAdd } from "react-icons/io";

const settings = {
  dots: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: false,
};
export const BestSeller = (props) => {
  const {
    setCartList,
    cartList,
    isAvailable,
    display,
    setDisplay,
    displayedList,
    setDisplayedList,
  } = props;

  const [isCompleted, setIsCompleted] = useState(false);
  const scrollRef = useRef(null);
  const onClickLeftButton = () => {
    scrollRef.current.scrollLeft -= 220;
  };
  const onClickRightButton = () => {
    scrollRef.current.scrollLeft += 220;
  };
  const onCheckScrollPosition = () => {
    const { scrollWidth, offsetWidth, scrollLeft } = scrollRef.current;
    if (scrollLeft + offsetWidth >= scrollWidth - 10) {
      setIsCompleted(true);
    } else {
      setIsCompleted(false);
    }
  };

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
    const updatedBestSeller = display.map((each) => {
      if (each.id === e.target.id) {
        return {
          ...each,
          quantity: each.quantity + 1,
          quantityByWeight: each.quantityByWeight.map((weight) => {
            if (weight.id === each.defaultWeightId) {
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

    setDisplayedList(updatedQuantity);
    setDisplay(updatedBestSeller);
  };

  const onClickAddToCart = (e) => {
    const updatedQuantity = displayedList.map((each) => {
      if (
        each.id === e.target.id &&
        each.defaultWeight === e.target.dataset.key
      ) {
        return {
          ...each,
          quantity: 0,
          defaultWeight:"0.5kg"
          // quantityByWeight: each.quantityByWeight.map((weight) =>
          //   weight.id === each.defaultWeightId
          //     ? { ...weight, quantity: 0 }
          //     : weight
          // ),
        };
      }
      return each;
    });
    const updatedBestSeller = display.map((each) => {
      if (each.id === e.target.id) {
        return { ...each, quantity: 0, defaultWeight: "0.5kg" };
      } else {
        return each;
      }
    });

    const isItemInCart = cartList.find(
      (each) =>
        each.id === e.target.id && each.defaultWeight === e.target.dataset.key
    );
    const isItemInUpdated = displayedList.find(
      (each) =>
        each.id === e.target.id && each.defaultWeight === e.target.dataset.key
    );
    console.log("up", updatedQuantity);
    console.log("lol", isItemInUpdated);

    console.log(
      "Searching for ID:",
      e.target.id,
      "Weight:",
      e.target.dataset.key
    );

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
      setCartList((prev) =>
        prev.map((each) => {
          if (
            each.id === isItemInCart.id &&
            each.defaultWeight === e.target.dataset.key
          ) {
            return {
              ...each,
              quantity: isItemInCart.quantity + isItemInUpdated.quantity,
              quantityByWeight: each.quantityByWeight.map((weight) => {
                if (
                  weight.id === each.defaultWeightId &&
                  weight.weight === e.target.dataset.key
                ) {
                  return {
                    ...weight,
                    quantity: weight.quantity + isItemInUpdated.quantity,
                  };
                } else {
                  return weight;
                }
              }),
            };
          } else {
            return each;
          }
        })
      );
    } else {
      const isItemInProduct = displayedList.find(
        (each) =>
          each.id === e.target.id && each.defaultWeight === e.target.dataset.key
      );
      setCartList((prev) => [...prev, isItemInProduct]);
    }

    setDisplayedList(updatedQuantity);
    setDisplay(updatedBestSeller);
  };
  const onClickSub = (e) => {
    const updatedQuantity = displayedList.map((each) => {
      if (each.id === e.target.id && each.quantity > 0) {
        return {
          ...each,
          quantity: each.quantity - 1,
          quantityByWeight: each.quantityByWeight.map((weight) => {
            if (weight.id === each.defaultWeightId) {
              return { ...weight, quantity: weight.quantity - 1 };
            } else {
              return weight;
            }
          }),
        };
      } else {
        return each;
      }
    });
    const updatedBestSeller = display.map((each) => {
      if (each.id === e.target.id && each.quantity > 0) {
        return {
          ...each,
          quantity: each.quantity - 1,
          quantityByWeight: each.quantityByWeight.map((weight) => {
            if (weight.id === each.defaultWeightId) {
              return { ...weight, quantity: weight.quantity - 1 };
            } else {
              return weight;
            }
          }),
        };
      } else {
        return each;
      }
    });
    setDisplayedList(updatedQuantity);
    setDisplay(updatedBestSeller);
  };
  console.log(display);
  useEffect(() => {
    const topRatedProducts = displayedList.filter((each) => each.ratings >=4.5);
    setDisplay(topRatedProducts);
    console.log(isCompleted);
  }, [isCompleted]);
  return (
    <>
      <h2>Best Sellers</h2>
      <div className="slider-container">
        <button className="nav-btn" onClick={onClickLeftButton}>
          &lt;
        </button>
        <div
          className="fish-cards-container"
          ref={scrollRef}
          onScroll={onCheckScrollPosition}
        >
          {(display || []).map((each, index) => (
            <div className="item-card" key={index}>
              <div>
                <Slider {...settings}>
                  {each.images.map((each, index) => (
                    <img src={each} alt={index} />
                  ))}
                </Slider>
              </div>

              <h4 className="item-name">
                <strong className="item-name">{each.name}</strong>
              </h4>
              {/* <h4>Category: <strong>{category}</strong></h4> */}

              <div className="fish-details-container">
                <h4>
                  Price: <strong>₹{each.defaultPrice}.00/kg</strong>
                </h4>
                <select
                  id={each.id}
                  onChange={onClickWeight}
                  value={each.defaultWeight}
                >
                  {each.quantityByWeight.map((weight) => (
                    <option value={weight.price} id={weight.id}>
                      {weight.weight}
                    </option>
                  ))}
                </select>
                <h4>Total Price: <strong> ₹{each.quantity * each.defaultPrice * (each.defaultWeight?parseFloat(each.defaultWeight.match(/[\d.]+/)):0)}.00</strong></h4>
                <h4>
                  Weight: <strong>{each.defaultWeight}</strong>
                </h4>
              </div>
              <div className="quantity-container">
                <div className="button-container">
                  <RiSubtractFill id={each.id} onClick={onClickSub} />
                </div>
                <h4>
                  <strong>{each.quantity}</strong>
                </h4>
                <div className="button-container">
                  <IoMdAdd id={each.id} onClick={onClickAdd} />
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
          ))}
          {!isCompleted && (
            <div>
              <FaArrowRight className="right-arrow" />
            </div>
          )}
        </div>
        <button className="nav-btn" onClick={onClickRightButton}>
          &gt;
        </button>
      </div>
    </>
  );
};
