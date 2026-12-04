export const TOTAL_TICKETS = 1080;
export const TICKETS_PER_PERSON = 12;
/** Eligible SINATPSI members (closed roster); each participates at most once. */
export const TOTAL_MEMBERS = 90;
/** Failed DNI attempts allowed per member / per client IP within the window. */
export const DNI_MAX_ATTEMPTS_PER_MEMBER = 5;
export const DNI_MAX_ATTEMPTS_PER_IP = 30;
export const DNI_ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
/** Lifetime of the member session issued after a correct DNI. */
export const MEMBER_SESSION_SECONDS = 15 * 60;
export const TICKET_PRICE_PEN = 10;
export const RAFFLE_TITLE = "2da Rifa Pro Navidad 2026";
export const DRAW_DATE_ISO = "2026-12-11";
export const DRAW_DATE_LABEL = "11 de diciembre de 2026";
export const PRIZES = [
  { place: "1er premio", name: "Tablet Samsung Galaxy Tab A11+ (6 GB RAM, 128 GB de almacenamiento)" },
  { place: "2do premio", name: "Ventilador Nex 16\" color negro" },
  { place: "3er premio", name: "Ventilador Nex 16\" color blanco" },
  { place: "4to premio", name: "Caja de panetones Donofrio (6 unidades)" },
  { place: "5to premio", name: "Caja de panetones Donofrio (6 unidades)" },
] as const;
/** Prize rank: 1 is the top prize, PRIZES.length the last one drawn. */
export type PrizeRank = 1 | 2 | 3 | 4 | 5;
/** Prizes are drawn from the last place to the first. */
export const DRAW_ORDER: readonly PrizeRank[] = [5, 4, 3, 2, 1];
export const SPINS_PER_PRIZE = 3;
