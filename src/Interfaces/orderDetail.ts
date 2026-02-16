import MenuItemModel from "./menuItemModel";

export default interface orderDetailModel {
  orderDetailId?: number;
  orderHeaderId?: number;
  menuItemId?: number;
  menuItem?: MenuItemModel;
  quantity?: number;
  itemName?: string;
  price?: number;
}
