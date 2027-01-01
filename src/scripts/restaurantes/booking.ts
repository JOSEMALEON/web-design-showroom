/** Disponibilidad simulada: depende solo del día, la hora y la mesa, así que siempre da lo mismo. */
import { hash } from '@/scripts/slots';
export { dayISO } from '@/scripts/slots';
export const free = (day: string, hour: string, guests: number) => hash(`${day} ${hour}`) > .18 + guests * .03;
export const tableFree = (day: string, hour: string, table: string) => hash(`${table}|${day}|${hour}`) > .34;
