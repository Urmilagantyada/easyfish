import "./moneychecking.css";

export const MoneyCheckingContainer = ({ cartList }) => {
  const totalPrice = cartList.reduce((acc, each) => acc + each.defaultPrice * each.quantity, 0);

  return (
    <div className="money-checking-container">
        <div className="title-container"><h4 className="title">Total Price</h4></div>
      
      <div className="price-container"><h4><strong className="price">₹{totalPrice}.00</strong></h4></div>
      </div>
  );
};
