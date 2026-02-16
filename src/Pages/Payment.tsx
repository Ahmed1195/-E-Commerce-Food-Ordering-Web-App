import { useLocation } from "react-router-dom";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { PaymentForm } from "../Components/Page/Payment";
import { OrderSummary } from "../Components/Page/Order";

const Payment = () => {
  /*
we used useLocation to extract state that we passed by useNavigate
this how to retrive data from state
*/
  const {
    state: { apiResult, userInput },
  } = useLocation();
  // console.log(apiResult);
  // console.log(userInput);

  const stripePromise = loadStripe(
    // here the puplishable key is not working
    "pk_test_51MG6xmDU3OjDrP4GJV8avgtFNNGxikOffHWtYgncDFkahat38KLX3foPPgFbk0JHNG2FmYhIpSNl2lqbnR3uEfRM00Bv0LptTW"
  );

  const options = {
    // passing the client secret obtained from the server
    clientSecret: apiResult.clientSecret,
  };

  return (
    <Elements stripe={stripePromise} options={options}>
      <div className="container m-5 p-5">
        <div className="row">
          <div className="col-md-7">
            <OrderSummary data={apiResult} userInput={userInput} />
          </div>
          <div className="col-md-4 offset-md-1">
            <h3 className="text-success">payment</h3>
            <div className="mt-5">
              <PaymentForm data={apiResult} userInput={userInput} />
            </div>
          </div>
        </div>
      </div>
    </Elements>
  );
};
export default Payment;

/*
when we adding strip in react project we have to use puplishable 
key which we will get when register with strip but we have to pass
client secret that we have to obtain from server
*/

/* 
puplishable key is the same like he used cause i'm using his api
pi_3Sr7wiLecO0syqM33atraY4d_secret_POU8ufS8mIQYwaraGigLbhF4s
*/
