export const examples = [
  { title: "Airport transfer", context: "Example based on Unravel’s transport enquiry.", details: [["Pickup", "Nadi Airport"], ["Destination", "Suva"], ["Preferred date", "20 December (sample)"], ["Passengers", "4 adults"], ["Bags", "3"], ["Journey type", "One-way"]] },
  { title: "Cultural experience", context: "Example based on Unravel’s tour enquiry.", details: [["Experience", "Village and reef tour"], ["Group", "8 adults"], ["Accommodation", "Suva"], ["Notes", "Vegetarian meals"]] },
  { title: "Trade services", context: "Illustrative adaptation for a different business, not an existing Unravel service.", details: [["Project", "Office painting"], ["Location", "Suva"], ["Scope", "Three rooms"], ["Preferred timing", "Next month"], ["Budget", "To be discussed"]] },
  { title: "Events and venues", context: "Illustrative adaptation for a different business, not an existing Unravel service.", details: [["Event", "Corporate workshop"], ["Guests", "30"], ["Venue", "Suva"], ["Requirements", "Catering and projector"]] },
] as const;
export const sampleContact = [["Name","Sample Customer"],["Email","customer@example.com"]] as const;
export const stages = ["Discover","Plan","Connect","Review","Result"] as const;
export type DemoState = { selection: number; stage: number };
export type DemoAction = { type: "select"; index: number } | { type: "next" | "back" | "reset" };
export const initialDemo: DemoState = { selection: 0, stage: 0 };
export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch(action.type) {
    case "select": return state.stage === 0 && Number.isInteger(action.index) && action.index >= 0 && action.index < examples.length ? {...state, selection: action.index} : state;
    case "next": return {...state, stage: Math.min(stages.length-1,state.stage+1)};
    case "back": return {...state, stage: Math.max(0,state.stage-1)};
    case "reset": return initialDemo;
  }
}
