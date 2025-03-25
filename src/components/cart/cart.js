import "./cart.css";
import { ImCross } from "react-icons/im";
import { Link } from "react-router-dom";

export const Cart = ({
  cartList,
  setIsCartOpened,
  setCartList,
  display,
  setDisplay,
  displayedList,
  setDisplayedList,
}) => {
  const onClickCross = () => {
    setIsCartOpened(false);
  };

  const onClickCheckout = () => {
    setIsCartOpened(false);
  };

  // Function to update quantity

  const onClickUpdatedQuantity = (e) => {
    const updatedCart = cartList.map((each) => {
      if (
        each.defaultWeightId === e.target.dataset.key &&
        each.id === e.target.id
      ) {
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
    setCartList(updatedCart);
  };
  const onClickReduceQuantity = (e) => {
    const updatedCart = cartList
      .map((each) => {
        if (
          each.id === e.target.id &&
          each.defaultWeightId === e.target.dataset.key
        ) {
          const updatedItem = {
            ...each,
            quantity: each.quantity - 1,
            quantityByWeight: each.quantityByWeight.map((weight) => {
              if (
                weight.weight === each.defaultWeight &&
                weight.id === each.defaultWeightId
              ) {
                return { ...weight, quantity: weight.quantity - 1 };
              } else {
                return weight;
              }
            }),
          };
          if (updatedItem.quantity === 0) {
            return null;
          } else {
            return updatedItem;
          }
        } else {
          return each;
        }
      })
      .filter((h) => h !== null);
    setCartList(updatedCart);
  };

  const totalPrice = cartList.reduce(
    (acc, each) => acc + each.quantity * each.defaultPrice,
    0
  );
  const needWeight = cartList.flatMap((each) =>
    each.quantityByWeight.filter(
      (weight) => weight.quantity > 0 && weight.weight === each.defaultWeight
    )
  );
  console.log(needWeight, "balu");
  return (
    <div className="cart-main-container">
      <div className="cart-container">
        <ImCross className="cross" onClick={onClickCross} />
        {cartList.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <>
            <table className="cart-table">
              <thead>
                <tr className="cart-header">
                  <th className="cart-cell">Image</th>
                  <th className="cart-cell">Name</th>
                  <th className="cart-cell">Price</th>
                  <th className="cart-cell">Weight</th>
                  <th className="cart-cell">Quantity</th>
                  <th className="cart-cell">Total Price</th>
                  <th className="cart-cell">Total Quantity</th>
                </tr>
              </thead>
              <tbody>
                {cartList.map((each, index) => (
                  <tr key={each.id} className="cart-row">
                    <td className="cart-cell">
                      <img
                        src={each.images[0]}
                        alt={each.name}
                        className="cart-img"
                      />
                    </td>
                    <td className="cart-cell">{each.name}</td>
                    <td className="cart-cell">₹{each.defaultPrice}</td>
                    <td className="cart-cell">{each.defaultWeight}</td>
                    <td className="cart-cell">
                      {each.quantityByWeight
                        .filter(
                          (data) =>
                            data.weight === each.defaultWeight &&
                            data.quantity > 0
                        )
                        .map((weight) => (
                          <strong>
                            {weight.quantity}
                          </strong>
                        ))}
                    </td>
                    <td className="cart-cell">
                      {each.defaultPrice * each.quantity}
                    </td>
                    <td className="cart-cell">
                      <div className="quantity-wrapper">
                        <button
                          className="quantity-btn"
                          onClick={onClickReduceQuantity}
                          id={each.id}
                          data-key={each.defaultWeightId}
                        >
                          -
                        </button>
                        <span>{each.quantity}</span>
                        <button
                          className="quantity-btn"
                          onClick={onClickUpdatedQuantity}
                          id={each.id}
                          data-key={each.defaultWeightId}
                        >
                          +
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Total Price & Checkout */}
            <div className="cart-total">Total Price: ₹{totalPrice}</div>
            <Link to="/order/success" onClick={onClickCheckout}>
              <button className="checkout-btn">Checkout</button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};
