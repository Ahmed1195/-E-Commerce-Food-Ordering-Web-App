const withAuth = (WrappedComponent: any) => {
  return (props: any) => {
    // this one to make sure that it will render first
    // console.log("HOC Called");
    const accessToken = localStorage.getItem("token");
    if (!accessToken) {
      window.location.replace("/login");
      return null;
    }
    // لو مسجل دخول هيشغل الكومبونت اللي حاوطها
    return <WrappedComponent {...props} />;
  };
};

export default withAuth;
/*
A Higher-Order Component (HOC) is an advanced technique in React
for reusing component logic. it is a function that 
takes a component as an argument and returns a new, "enhanced" 
component with additional props, state, or behavior. 
*/

/*
i gave this component ShoppingCart Component as a argument 
and i return props that is in WrappedComponent to other component
that wrapped with auth.
هنا هيشوف لازم المسخدم يكون مسجل دخول عشان يقدر يفتح 
shoppingcart and AuthenticationTest
*/
