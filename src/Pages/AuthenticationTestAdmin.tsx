import React from "react";
import { withAdminAuth } from "../HOC";

const AuthenticationTestAdmin = () => {
  return (
    <div>the page can only be accessed if role of logged in user is admin</div>
  );
};

export default withAdminAuth(AuthenticationTestAdmin);
