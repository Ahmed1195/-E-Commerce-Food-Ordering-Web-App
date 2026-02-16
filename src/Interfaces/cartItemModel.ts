import MenuItemModel from "./menuItemModel";

export interface cartItemModel {
  id: number;
  menuItemId: number;
  menuItem: MenuItemModel;
  quantity: number;
  shoppingCartId: number;
}
