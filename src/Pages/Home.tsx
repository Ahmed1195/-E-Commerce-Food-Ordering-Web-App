import { MenuItemList } from "../Components/Page/Home";
import { Banner } from "../Components/Page/Common";
const Home = () => {
  return (
    <div>
      <Banner />
      <div className="container p-2">
        <MenuItemList />
      </div>
    </div>
  );
};

export default Home;
