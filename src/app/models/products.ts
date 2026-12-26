export interface Products {
  id:number;
  tilte:string;
  description:string;
  price:number;
  discountPercentage:number;
  stock:number;
  tags:string[];
  image:string;
  thumbnail:string;
}

export interface Reviews {
  rating:number;
  comment:string;
  date:Date;
  reviewName:string;
  email:string;
}
