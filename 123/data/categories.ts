export interface SubCategory {
  id: string;
  name: string;
  description: string;
  itemCount: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  subCategories: SubCategory[];
  color: string;
}

export const categories: Category[] = [
  {
    id: 'moc-tests',
    name: 'MOC Tests',
    icon: 'clipboard-list',
    description: 'Full-length mock tests for CLAT preparation',
    color: '#f59e0b',
    subCategories: [
      { id: 'moc-2024', name: 'MOC 2024 Series', description: 'Complete mock test series for 2024', itemCount: 45 },
      { id: 'moc-2023', name: 'MOC 2023 Archive', description: 'Previous year mock tests', itemCount: 52 },
      { id: 'moc-2022', name: 'MOC 2022 Archive', description: 'Archive mock test series', itemCount: 48 },
      { id: 'speed-tests', name: 'Speed Tests', description: 'Time-based quick tests', itemCount: 30 },
    ],
  },
  {
    id: 'sectionals',
    name: 'Sectionals',
    icon: 'layers',
    description: 'Subject-wise sectional tests',
    color: '#fbbf24',
    subCategories: [
      { id: 'legal', name: 'Legal Aptitude', description: 'Legal reasoning sectionals', itemCount: 25 },
      { id: 'english', name: 'English Language', description: 'English comprehension tests', itemCount: 30 },
      { id: 'gk', name: 'Current Affairs & GK', description: 'General knowledge sectionals', itemCount: 40 },
      { id: 'logical', name: 'Logical Reasoning', description: 'Critical reasoning tests', itemCount: 35 },
      { id: 'quant', name: 'Quantitative Techniques', description: 'Math and data interpretation', itemCount: 28 },
    ],
  },
  {
    id: 'monthly-magazines',
    name: 'Monthly Magazines',
    icon: 'book-open',
    description: 'Monthly current affairs compendium',
    color: '#d97706',
    subCategories: [
      { id: 'mag-2024', name: '2024 Magazines', description: 'Complete 2024 collection', itemCount: 12 },
      { id: 'mag-2023', name: '2023 Archive', description: '2023 monthly editions', itemCount: 12 },
      { id: 'mag-2022', name: '2022 Archive', description: '2022 monthly editions', itemCount: 12 },
      { id: 'special-editions', name: 'Special Editions', description: 'Budget, Economic Survey editions', itemCount: 8 },
    ],
  },
  {
    id: 'topic-tests',
    name: 'Topic Tests',
    icon: 'target',
    description: 'Micro tests on specific topics',
    color: '#f97316',
    subCategories: [
      { id: 'constitution', name: 'Constitution', description: 'Constitutional law topics', itemCount: 20 },
      { id: 'contracts', name: 'Contracts', description: 'Contract law fundamentals', itemCount: 15 },
      { id: 'torts', name: 'Torts', description: 'Tort law essentials', itemCount: 12 },
      { id: 'criminal', name: 'Criminal Law', description: 'IPC and CrPC topics', itemCount: 18 },
      { id: 'vocabulary', name: 'Vocabulary', description: 'Word power and synonyms', itemCount: 25 },
    ],
  },
  {
    id: 'other-materials',
    name: 'Other Materials',
    icon: 'folder-open',
    description: 'Additional study resources',
    color: '#eab308',
    subCategories: [
      { id: 'pyqs', name: 'Previous Year Questions', description: 'CLAT past papers (2008-2024)', itemCount: 16 },
      { id: 'legal-glossary', name: 'Legal Glossary', description: 'Legal terms and definitions', itemCount: 1 },
      { id: 'gk-compendium', name: 'GK Compendium', description: 'Static GK resources', itemCount: 5 },
      { id: 'formula-sheets', name: 'Formula Sheets', description: 'Quick reference guides', itemCount: 8 },
    ],
  },
  {
    id: 'lectures',
    name: 'Lectures',
    icon: 'video',
    description: 'Video lectures and recordings',
    color: '#ca8a04',
    subCategories: [
      { id: 'live-recordings', name: 'Live Class Recordings', description: 'Recorded live sessions', itemCount: 120 },
      { id: 'concept-videos', name: 'Concept Videos', description: 'Topic explanation videos', itemCount: 85 },
      { id: 'marathons', name: 'Marathon Sessions', description: 'Long revision sessions', itemCount: 24 },
      { id: 'doubt-sessions', name: 'Doubt Sessions', description: 'Interactive doubt clearing', itemCount: 40 },
    ],
  },
];

export const whatsNewItems = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800',
    title: 'CLAT 2024 Crash Course',
    date: 'New Batch Starting',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
    title: 'December Current Affairs',
    date: 'Magazine Released',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800',
    title: 'Legal Aptitude Masterclass',
    date: 'Live This Weekend',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800',
    title: 'MOC Test 45 Released',
    date: 'Take Test Now',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800',
    title: 'English Vocabulary Special',
    date: 'New PDF Added',
  },
];