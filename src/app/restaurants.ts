export interface Restaurant {
  restaurantid?: number; // json-server will auto-generate this
  name: string;
  email: string;
  password : string;
  phone: string;
  address: string;
  cuisineType: string;

}
