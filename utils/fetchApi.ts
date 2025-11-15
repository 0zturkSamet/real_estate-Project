import axios from "axios";

export const baseUrl = "https://bayut.p.rapidapi.com";

export interface PropertyPhoto {
  id: number;
  url: string;
  title?: string;
}

export interface Agency {
  id: number;
  name: string;
  logo?: {
    id: number;
    url: string;
  };
}

export interface Property {
  id: number;
  externalID: string;
  title: string;
  price: number;
  rentFrequency?: string;
  rooms: number;
  baths: number;
  area: number;
  agency: Agency;
  isVerified: boolean;
  coverPhoto?: PropertyPhoto;
  photos?: PropertyPhoto[];
  description?: string;
  phoneNumber?: {
    mobile: string;
    phone: string;
  };
  amenities?: Array<{
    text: string;
  }>;
  purpose: string;
  furnishingStatus?: string;
  type?: string;
  geography?: {
    lat: number;
    lng: number;
  };
}

export interface ApiResponse {
  hits: Property[];
  nbHits: number;
  page: number;
  nbPages: number;
  hitsPerPage: number;
}

export const fetchApi = async <T = ApiResponse>(url: string): Promise<T> => {
  try {
    const { data } = await axios.get<T>(url, {
      headers: {
        "x-rapidapi-host": process.env.RAPIDAPI_HOST || "bayut.p.rapidapi.com",
        "x-rapidapi-key": process.env.NEXT_PUBLIC_RAPIDAPI_KEY || "",
      },
    });

    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("API Error:", error.response?.data || error.message);
      throw new Error(error.response?.data?.message || "Failed to fetch data from API");
    }
    throw error;
  }
};
