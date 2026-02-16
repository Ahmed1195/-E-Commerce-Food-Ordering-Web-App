import { combineReducers } from "@reduxjs/toolkit";
import { withAuth } from "../../HOC";
import { useSelector } from "react-redux/es/hooks/useSelector";
import { RootState } from "../../Storage/Redux/store";
import { useGetAllOrdersQuery } from "../../apis/orderApi";
import { OrderList } from "../../Components/Page/Order";
import { MainLoader } from "../../Components/Page/Common";
const MyOrders = () => {
  const userId = useSelector((state: RootState) => state.userAuthStore.id);
  const { data, isLoading } = useGetAllOrdersQuery(userId);
  console.log(data);
  return (
    <>
      {isLoading && <MainLoader />}
      {!isLoading && (
        <OrderList orderData={data.result} isLoading={isLoading} />
      )}
    </>
  );
};

export default withAuth(MyOrders);
