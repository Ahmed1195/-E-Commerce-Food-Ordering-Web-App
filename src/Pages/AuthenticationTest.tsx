import { withAuth } from "../HOC";

const AuthenticationTest = () => {
  return <div>the page is accessed by any logged in user </div>;
};

export default withAuth(AuthenticationTest);
