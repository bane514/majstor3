import type { ServiceCategory } from './categories';

export interface MajstorProfile {
  id: string;
  full_name: string;
  slug: string;
  bio: string | null;
  phone: string | null;
  category: ServiceCategory;
  address: string | null;
  city: string | null;
  is_verified: boolean;
  view_count: number;
  rating: number;
  distance_meters?: number;
}

// Mock data for initial development
export const mockMajstori: MajstorProfile[] = [
  {
    id: '1',
    full_name: 'Marko Petrović',
    slug: 'marko-petrovic-vodoinstalater-beograd',
    bio: 'Profesionalni vodoinstalater sa 15 godina iskustva. Specijalizovan za popravku curenja, instalaciju bojlera i renoviranje kupatila.',
    phone: '+381 64 123 4567',
    category: 'vodoinstalater',
    address: 'Knez Mihailova 15',
    city: 'Beograd',
    is_verified: true,
    view_count: 234,
    rating: 4.8,
    distance_meters: 1200,
  },
  {
    id: '2',
    full_name: 'Nikola Jovanović',
    slug: 'nikola-jovanovic-elektricar-novi-sad',
    bio: 'Ovlašćeni električar za sve vrste električnih instalacija. Brza dijagnostika i popravka.',
    phone: '+381 63 987 6543',
    category: 'elektricar',
    address: 'Bulevar Oslobođenja 42',
    city: 'Novi Sad',
    is_verified: true,
    view_count: 189,
    rating: 4.9,
    distance_meters: 2500,
  },
  {
    id: '3',
    full_name: 'Stefan Nikolić',
    slug: 'stefan-nikolic-moler-beograd',
    bio: 'Kvalitetno i brzo farbanje stanova i poslovnih prostora. Dekorativne tehnike i postavljanje tapeta.',
    phone: '+381 62 555 1234',
    category: 'moler',
    address: 'Vojvode Stepe 88',
    city: 'Beograd',
    is_verified: false,
    view_count: 67,
    rating: 4.5,
    distance_meters: 3800,
  },
  {
    id: '4',
    full_name: 'Milan Stojanović',
    slug: 'milan-stojanovic-keramicar-nis',
    bio: 'Keramičarski radovi za kupatila i kuhinje. Precizno postavljanje pločica svih dimenzija.',
    phone: '+381 65 222 3333',
    category: 'keramicar',
    address: 'Cara Dušana 25',
    city: 'Niš',
    is_verified: true,
    view_count: 145,
    rating: 4.7,
    distance_meters: 5200,
  },
  {
    id: '5',
    full_name: 'Dragan Ilić',
    slug: 'dragan-ilic-stolar-kragujevac',
    bio: 'Izrada nameštaja po meri i popravka postojećeg. Kuhinje, plakari i police.',
    phone: '+381 69 444 5555',
    category: 'stolar',
    address: 'Kralja Petra I 12',
    city: 'Kragujevac',
    is_verified: false,
    view_count: 89,
    rating: 4.3,
    distance_meters: 8500,
  },
  {
    id: '6',
    full_name: 'Aleksandar Đorđević',
    slug: 'aleksandar-djordjevic-klimatizacija-beograd',
    bio: 'Montaža i servisiranje klima uređaja svih proizvođača. Brza intervencija.',
    phone: '+381 60 777 8888',
    category: 'klimatizacija',
    address: 'Bulevar Kralja Aleksandra 156',
    city: 'Beograd',
    is_verified: true,
    view_count: 312,
    rating: 4.9,
    distance_meters: 1800,
  },
];
export const mockMajstori: MajstorProfile[] = [
  // ... tvoji postojeći majstori
  {
    id: '7',
    full_name: 'Petar Brkić',
    slug: 'petar-brkic-automehanicar-cacak',
    bio: 'Specijalizovan servis za japanska i nemačka vozila. Kompjuterska dijagnostika, servis kočnica i mali/veliki servis.',
    phone: '+381 32 333 444',
    category: 'automehanicar',
    address: 'Bulevar Oslobodilaca 102',
    city: 'Čačak',
    is_verified: true,
    view_count: 156,
    rating: 5.0,
    distance_meters: 900,
  },
];

export const mockServices = [
  { id: '1', profile_id: '1', service_name: 'Popravka curenja', price_estimate: 'od 2000 RSD' },
  { id: '2', profile_id: '1', service_name: 'Instalacija bojlera', price_estimate: 'od 5000 RSD' },
  { id: '3', profile_id: '1', service_name: 'Renoviranje kupatila', price_estimate: 'po dogovoru' },
  { id: '4', profile_id: '2', service_name: 'Zamena osigurača', price_estimate: 'od 1500 RSD' },
  { id: '5', profile_id: '2', service_name: 'Nova električna instalacija', price_estimate: 'po dogovoru' },
];
