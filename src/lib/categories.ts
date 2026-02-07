export type ServiceCategory = 
  | 'vodoinstalater'
  | 'elektricar'
  | 'stolar'
  | 'bravar'
  | 'moler'
  | 'keramicar'
  | 'parketar'
  | 'klimatizacija'
  | 'krovopokrivac'
  | 'selidbe'
  | 'cistenje'
  | 'bastar'
  | 'ostalo'
  | 'automehanicar';
  
   

export interface CategoryInfo {
  id: ServiceCategory;
  name: string;
  icon: string;
  description: string;
}

export const categories: CategoryInfo[] = [
  { id: 'vodoinstalater', name: 'Vodoinstalater', icon: '🔧', description: 'Popravka i instalacija vodovoda' },
  { id: 'elektricar', name: 'Električar', icon: '⚡', description: 'Električne instalacije i popravke' },
  { id: 'stolar', name: 'Stolar', icon: '🪚', description: 'Izrada i popravka nameštaja' },
  { id: 'bravar', name: 'Bravar', icon: '🔐', description: 'Brave, kapije i metalne konstrukcije' },
  { id: 'moler', name: 'Moler', icon: '🎨', description: 'Farbanje i dekoracija zidova' },
  { id: 'keramicar', name: 'Keramičar', icon: '🧱', description: 'Postavljanje pločica i keramike' },
  { id: 'parketar', name: 'Parketar', icon: '🪵', description: 'Podovi i laminati' },
  { id: 'klimatizacija', name: 'Klimatizacija', icon: '❄️', description: 'Klime i ventilacija' },
  { id: 'krovopokrivac', name: 'Krovopokrivač', icon: '🏠', description: 'Krovovi i limarski radovi' },
  { id: 'selidbe', name: 'Selidbe', icon: '📦', description: 'Selidbe i transport' },
  { id: 'cistenje', name: 'Čišćenje', icon: '🧹', description: 'Profesionalno čišćenje' },
  { id: 'bastar', name: 'Baštar', icon: '🌿', description: 'Uređenje dvorišta i bašti' },
  { id: 'ostalo', name: 'Ostalo', icon: '🛠️', description: 'Ostale usluge' },
  { id: 'automehanicar', name: 'Automehaničar', icon: '🚗', description: 'Popravka i servis vozila' }
];

export const getCategoryBySlug = (slug: string): CategoryInfo | undefined => {
  return categories.find(c => c.id === slug);
};

export const getCategoryName = (id: ServiceCategory): string => {
  return categories.find(c => c.id === id)?.name || 'Nepoznato';
};
