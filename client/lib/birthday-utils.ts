/**
 * Birthday lock system utilities
 * Manages access control and timing for the birthday reveal
 */

export interface BirthdayState {
  isBeforeBirthday: boolean;
  isBirthdayTime: boolean;
  isAfterBirthday: boolean;
  timeUntilBirthday: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
}

/**
 * Check the current birthday state
 * Birthday is August 8th at 12:00 AM (midnight)
 */
export function getBirthdayState(): BirthdayState {
  const now = new Date();
  const currentYear = now.getFullYear();
  
  // Create birthday date: August 8th at 12:00 AM (midnight)
  let birthdayDate = new Date(currentYear, 7, 7, 0, 0, 0, 0); // Month is 0-indexed, so 7 = August
  
  // If birthday has passed this year, calculate for next year
  if (birthdayDate < now) {
    birthdayDate = new Date(currentYear + 1, 7, 7, 0, 0, 0, 0);
  }
  const difference = birthdayDate.getTime() - now.getTime();
  const isBeforeBirthday = difference > 0;
  const isBirthdayTime = !isBeforeBirthday && now.getDate() === 8 && now.getMonth() === 7;
  const isAfterBirthday = !isBeforeBirthday && !isBirthdayTime;

  let timeUntilBirthday = { days: 0, hours: 0, minutes: 0, seconds: 0 };
  
  if (isBeforeBirthday) {
    timeUntilBirthday = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  }

  return {
    isBeforeBirthday,
    isBirthdayTime,
    isAfterBirthday,
    timeUntilBirthday
  };
}

/**
 * Check if the current path should be accessible before the birthday
 */
export function isPathAllowedBeforeBirthday(pathname: string): boolean {
  // Only allow birthday page before the birthday
  return pathname === '/birthday';
}

/**
 * Check if the birthday animation has been shown
 */
export function hasBirthdayAnimationBeenShown(): boolean {
  return localStorage.getItem('birthday-animation-shown-2024') === 'true';
}

/**
 * Mark the birthday animation as shown
 */
export function markBirthdayAnimationAsShown(): void {
  localStorage.setItem('birthday-animation-shown-2024', 'true');
}

/**
 * Clear the birthday animation flag (for testing)
 */
export function clearBirthdayAnimationFlag(): void {
  localStorage.removeItem('birthday-animation-shown-2024');
  sessionStorage.removeItem('birthday-reveal-seen');
}

/**
 * Check if we should show the birthday animation
 * Shows once when birthday time arrives or user first visits after birthday
 */
export function shouldShowBirthdayAnimation(): boolean {
  const birthdayState = getBirthdayState();
  const hasBeenShown = hasBirthdayAnimationBeenShown();
  
  // Show if it's birthday time OR if it's after birthday and hasn't been shown yet
  return (birthdayState.isBirthdayTime || birthdayState.isAfterBirthday) && !hasBeenShown;
}
