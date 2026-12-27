import { EventDay, EventType, EventVibe, type DayId, type EventTypeId, type EventVibeId } from '../types/event';

export enum FilterKind {
  Day = 'day',
  Type = 'type',
  Audience = 'audience',
  Vibe = 'vibe',
  Free = 'free',
  Discount = 'discount',
}

export type FilterPillValue = DayId | EventTypeId | EventVibeId | 'true' | string;

export interface FilterPillDef<TKind extends string = string> {
  kind: TKind;
  value: FilterPillValue;
  label: string;
  /** When true, use .free-pill.active styling */
  freePill?: boolean;
}

export interface FilterSectionDef<TKind extends string = string> {
  label: string;
  pills: FilterPillDef<TKind>[];
}

export const FILTER_SECTIONS: FilterSectionDef<FilterKind>[] = [
  {
    label: 'Day',
    pills: [
      { kind: FilterKind.Day, value: EventDay.Monday, label: 'Mon' },
      { kind: FilterKind.Day, value: EventDay.Tuesday, label: 'Tue' },
      { kind: FilterKind.Day, value: EventDay.Wednesday, label: 'Wed' },
      { kind: FilterKind.Day, value: EventDay.Thursday, label: 'Thu' },
      { kind: FilterKind.Day, value: EventDay.Friday, label: 'Fri' },
      { kind: FilterKind.Day, value: EventDay.Saturday, label: 'Sat' },
      { kind: FilterKind.Day, value: EventDay.Sunday, label: 'Sun' },
    ],
  },
  {
    label: 'Event Type',
    pills: [
      { kind: FilterKind.Type, value: EventType.Party, label: 'Party' },
      { kind: FilterKind.Type, value: EventType.HappyHour, label: 'Happy Hour' },
      { kind: FilterKind.Type, value: EventType.Brunch, label: 'Brunch' },
      { kind: FilterKind.Type, value: EventType.Meetup, label: 'Meetup' },
      { kind: FilterKind.Type, value: EventType.Show, label: 'Show' },
      { kind: FilterKind.Type, value: EventType.Karaoke, label: 'Karaoke' },
      { kind: FilterKind.Type, value: EventType.Games, label: 'Games' },
      { kind: FilterKind.Type, value: EventType.Workshop, label: 'Workshop' },
      { kind: FilterKind.Type, value: EventType.Creative, label: 'Creative' },
      { kind: FilterKind.Type, value: EventType.Conference, label: 'Conference' },
      { kind: FilterKind.Type, value: EventType.Festival, label: 'Festival' },
      { kind: FilterKind.Type, value: EventType.BallGala, label: 'Ball/Gala' },
      { kind: FilterKind.Type, value: EventType.Outdoors, label: 'Outdoors' },
      { kind: FilterKind.Type, value: EventType.Active, label: 'Active' },
      { kind: FilterKind.Type, value: EventType.Market, label: 'Market' },
      { kind: FilterKind.Type, value: EventType.Wellness, label: 'Wellness' },
    ],
  },
  {
    label: 'Audience',
    pills: [
      { kind: FilterKind.Audience, value: 'sapphic', label: 'Sapphic' },
      { kind: FilterKind.Audience, value: 'trans', label: 'Trans' },
      { kind: FilterKind.Audience, value: 'gnc/nonbinary', label: 'GNC/Nonbinary' },
      { kind: FilterKind.Audience, value: 'poc', label: 'POC' },
      { kind: FilterKind.Audience, value: 'latina', label: 'Latina' },
      { kind: FilterKind.Audience, value: 'mlm', label: 'MLM' },
      { kind: FilterKind.Audience, value: 'queer-friendly', label: 'Queer-friendly' },
      { kind: FilterKind.Audience, value: 'masc', label: 'Masc' },
      { kind: FilterKind.Audience, value: 'femme', label: 'Femme' },
      { kind: FilterKind.Audience, value: 'enm', label: 'ENM' },
      { kind: FilterKind.Audience, value: 'kink', label: 'Kink' },
      { kind: FilterKind.Audience, value: 'punks', label: 'Punks' },
      { kind: FilterKind.Audience, value: '25+', label: '25+' },
      { kind: FilterKind.Audience, value: '30+', label: '30+' },
      { kind: FilterKind.Audience, value: 'family/youth', label: 'Family/Youth' },
      { kind: FilterKind.Audience, value: 'sober', label: 'Sober' },
    ],
  },
  {
    label: 'Vibes',
    pills: [
      { kind: FilterKind.Vibe, value: EventVibe.Flirt, label: 'Flirt' },
      { kind: FilterKind.Vibe, value: EventVibe.AssShaking, label: 'Ass Shaking' },
      { kind: FilterKind.Vibe, value: EventVibe.Groove, label: 'Groove' },
      { kind: FilterKind.Vibe, value: EventVibe.Chill, label: 'Chill' },
      { kind: FilterKind.Vibe, value: EventVibe.Community, label: 'Community' },
      { kind: FilterKind.Vibe, value: EventVibe.GrownAndSexy, label: 'Grown & Sexy' },
      { kind: FilterKind.Vibe, value: EventVibe.OpenBar, label: 'Open Bar' },
      { kind: FilterKind.Vibe, value: EventVibe.Food, label: 'Food' },
      { kind: FilterKind.Vibe, value: EventVibe.Games, label: 'Games' },
      { kind: FilterKind.Vibe, value: EventVibe.Dating, label: 'Dating' },
      { kind: FilterKind.Vibe, value: EventVibe.Wellness, label: 'Wellness' },
      { kind: FilterKind.Vibe, value: EventVibe.Networking, label: 'Networking' },
      { kind: FilterKind.Vibe, value: EventVibe.Creative, label: 'Creative' },
      { kind: FilterKind.Vibe, value: EventVibe.Cultural, label: 'Cultural' },
      { kind: FilterKind.Vibe, value: EventVibe.ThirtyPlus, label: '30+' },
    ],
  },
  {
    label: 'Price',
    pills: [
      { kind: FilterKind.Free, value: 'true', label: '🎟️ Free Events Only', freePill: true },
      { kind: FilterKind.Discount, value: 'true', label: 'Discount' },
    ],
  },
];
