/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TravelPackage {
  id: string;
  title: string;
  type: 'Umrah' | 'Haji' | 'Wisata Religi';
  price: string;
  duration: string;
  description: string;
  image: string;
  features: string[];
  isFeatured?: boolean;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  category: 'Ibadah' | 'Fasilitas' | 'Wisata';
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}
