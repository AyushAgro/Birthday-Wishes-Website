/**
 * Application configuration
 */

// Birthday Guard Configuration
// Set to false for testing, true for final deployment
export let BIRTHDAY_GUARD_ENABLED = false; // Change to true when ready for final deployment

export function setBirthdayGuardEnabled(value: boolean): void {
  BIRTHDAY_GUARD_ENABLED = value;
}

// You can also use environment variables:
// export const BIRTHDAY_GUARD_ENABLED = import.meta.env.VITE_BIRTHDAY_GUARD_ENABLED === 'true';
