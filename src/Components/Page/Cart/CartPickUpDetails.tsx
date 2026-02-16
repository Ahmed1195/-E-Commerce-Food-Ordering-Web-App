import { useSelector } from "react-redux";
import { RootState } from "../../../Storage/Redux/store";
import { apiResponse, cartItemModel } from "../../../Interfaces";
import React, { useEffect, useState } from "react";
import { inputHelper } from "../../../Helper";
import { MiniLoader } from "../Common";
import { useInitiatePaymentMutation } from "../../../apis/paymentApi";
import { useNavigate } from "react-router-dom";
const CartPickUpDetails = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const shoppingCartFromStore: cartItemModel[] = useSelector(
    // ?? if => null return => empty []
    (state: RootState) => state.shoppingCartStore.cartItems ?? []
  );
  const userData = useSelector((state: RootState) => state.userAuthStore);
  let totalItems = 0;
  let grandTotal = 0;

  const initialUser = {
    name: userData.fullName,
    email: userData.email,
    phoneNumber: "",
  };
  {
    shoppingCartFromStore?.map((cartItem: cartItemModel) => {
      totalItems += cartItem.quantity ?? 0;
      grandTotal += (cartItem.menuItem?.price ?? 0) * (cartItem.quantity ?? 0);
    });
  }
  const [userInput, setUserInput] = useState(initialUser);
  const [initiatePayment] = useInitiatePaymentMutation();
  const handleUserInput = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const tempData = inputHelper(e, userInput);
    setUserInput(tempData);
    //  (tempData);
  };

  useEffect(() => {
    setUserInput({
      name: userData.fullName,
      email: userData.email,
      phoneNumber: "",
    });
  }, [userData]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const { data }: apiResponse = await initiatePayment(userData.id);
    // const orederSummary = { grandTotal, totalItems };
    console.log(data);
    navigate("/payment", {
      state: { apiResult: data?.result, userInput },
    });
  };
  return (
    <div className="border pb-5 pt-3">
      <h1 style={{ fontWeight: "300" }} className="text-center text-success">
        Pickup Details
      </h1>
      <hr />
      <form onSubmit={handleSubmit} className="col-10 mx-auto">
        <div className="form-group mt-3">
          Pickup Name
          <input
            type="text"
            value={userInput.name}
            className="form-control"
            placeholder="name..."
            /* to use input helper we should have the 
proprity of nameand value of name should be the same 
like key in object of initialUser*/
            name="name"
            required
            onChange={handleUserInput}
          />
        </div>
        <div className="form-group mt-3">
          Pickup Email
          <input
            value={userInput.email}
            type="email"
            className="form-control"
            placeholder="email..."
            name="email"
            required
            onChange={handleUserInput}
          />
        </div>

        <div className="form-group mt-3">
          Pickup Phone Number
          <input
            value={userInput.phoneNumber}
            name="phoneNumber"
            type="number"
            className="form-control"
            placeholder="phone number..."
            required
            onChange={handleUserInput}
          />
        </div>
        <div className="form-group mt-3">
          <div className="card p-3" style={{ background: "ghostwhite" }}>
            <h5>Grand Total : ${grandTotal.toFixed(2)}</h5>
            <h5>No of items : {totalItems}</h5>
          </div>
        </div>
        <button
          type="submit"
          className="btn btn-lg btn-success form-control mt-3"
          disabled={loading}
        >
          {loading ? <MiniLoader /> : "Looks Good? Place Order!"}
        </button>
      </form>
    </div>
  );
};

export default CartPickUpDetails;
