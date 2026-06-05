export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface Address {
  streetAddress?: string;
  addressLine2?: string;
  locality?: string;
  metro?: string;
  region?: string;
  postalCode?: string;
  country?: string;
  continent?: string;
  geo?: GeoCoordinates;
}
