export interface Address {
  state: string;
  city: string;
  country: string;
}

export interface Offers {
  bed: string;
  shower: string;
  occupants: string;
}

export interface Review {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}
export interface PropertyProps {
  name: string;
  rating: number;
  address: {
    city: string;
    country: string;
  };
  image: string;
  gallery?: string[];
  description: string;
  category: string[];
  price: number;
  reviews: Review[];
}
