import { PageAnalysisData } from './inspector';

export interface Snapshot {
  id: string;
  url: string;
  title: string;
  favicon: string;
  timestamp: number;
  pageAnalysis: PageAnalysisData;
  notes?: string;
  tags: string[];
  collectionId?: string;
}

export interface Collection {
  id: string;
  name: string;
  color: string;
  snapshotIds: string[];
}
