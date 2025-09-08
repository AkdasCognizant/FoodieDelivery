// export default class users
// {
//     UId ! : number
//     name! : string;
//     Email! : string;
//     password! : string;
//     address ! : string;
    
//     constructor(UId : number ,name : string, Email : string, password : String, address : string)
//     {
//         this.UId = UId;
//         this.name = name;
//         this.Email = Email;
//         this.password = 'mypassword'; // ✅ primitive string
//         this.address = address;
//     }
// }


export interface User {
  id?: number;      // json-server auto generates ID
  name: string;
  password: string;
  email: string;
  phone: string;
  address: string;
}