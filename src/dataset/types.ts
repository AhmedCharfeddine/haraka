export type DatasetEntry = {
  input: string;
  expected: string[];
  frequency: number;
};

export type Dataset = {
  dialect: string;
  entries: DatasetEntry[];
};

export type LoaderOptions = {
  dialect: string;
  includeTest?: boolean;
};
