import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...classes) {
  return twMerge(clsx(classes));
}

/*  clsx(classes) takes that array and joins everything into one string, 
throwing away anything falsy (undefined, false, null, ""):

it's basically .filter(Boolean).join(' ')
*/

