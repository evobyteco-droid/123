export type RootStackParamList = {
  Home: undefined;
  CategoryDetail: { 
    categoryId: string; 
    categoryName: string;
    categoryIcon: string;
  };
  SubCategory: { 
    categoryId: string;
    subCategoryId: string;
    subCategoryName: string;
    categoryName: string;
  };
};