import { TabId, ElementReference } from './common';
import { TypographyData, ColorData, SpacingData, CSSData, ComponentData, AssetsData, PageAnalysisData } from './inspector';

// Sidebar -> Content Script
export interface ActivateInspectorMsg {
  type: 'ACTIVATE_INSPECTOR';
}
export interface DeactivateInspectorMsg {
  type: 'DEACTIVATE_INSPECTOR';
}
export interface RequestElementDataMsg {
  type: 'REQUEST_ELEMENT_DATA';
  payload: { tab: TabId; xpath: string };
}
export interface RequestPageAnalysisMsg {
  type: 'REQUEST_PAGE_ANALYSIS';
}
export interface SetInspectorTabMsg {
  type: 'SET_INSPECTOR_TAB';
  payload: { tab: TabId };
}

// Content Script -> Sidebar
export interface ElementHoveredMsg {
  type: 'ELEMENT_HOVERED';
  payload: { elementRef: ElementReference };
}
export interface ElementDataResponseMsg {
  type: 'ELEMENT_DATA_RESPONSE';
  payload: {
    tab: TabId;
    data: TypographyData | ColorData | SpacingData | CSSData | ComponentData | AssetsData;
  };
}
export interface PageAnalysisResponseMsg {
  type: 'PAGE_ANALYSIS_RESPONSE';
  payload: PageAnalysisData;
}
export interface InspectorReadyMsg {
  type: 'INSPECTOR_READY';
}
export interface PingMsg {
  type: 'PING';
}
export interface TabActivatedMsg {
  type: 'TAB_ACTIVATED';
}

export type IncomingMessage =
  | ElementHoveredMsg
  | ElementDataResponseMsg
  | PageAnalysisResponseMsg
  | InspectorReadyMsg
  | PingMsg
  | TabActivatedMsg;

export type OutgoingMessage =
  | ActivateInspectorMsg
  | DeactivateInspectorMsg
  | RequestElementDataMsg
  | RequestPageAnalysisMsg
  | SetInspectorTabMsg;

export type ExtensionMessage = IncomingMessage | OutgoingMessage;
