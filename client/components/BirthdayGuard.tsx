import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getBirthdayState, isPathAllowedBeforeBirthday } from '@/lib/birthday-utils';
import BirthdayReveal from './BirthdayReveal';

interface BirthdayGuardProps {
  children: React.ReactNode;
}

export default function BirthdayGuard({ children }: BirthdayGuardProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [showReveal, setShowReveal] = useState(false);
  const [revealCompleted, setRevealCompleted] = useState(false);

  useEffect(() => {
    const birthdayState = getBirthdayState();
    // If it's before the birthday and user is not on birthday page, redirect
    if (birthdayState.isBeforeBirthday && !isPathAllowedBeforeBirthday(location.pathname)) {
      navigate('/birthday', { replace: true });
      return;
    }

    // If it's exactly birthday time and user hasn't seen the reveal yet, show it
    if (birthdayState.isBirthdayTime && !revealCompleted) {
      // Check if we've already shown the reveal in this session
      const hasSeenReveal = sessionStorage.getItem('birthday-reveal-seen');
      if (!hasSeenReveal) {
        setShowReveal(true);
      } else {
        setRevealCompleted(true);
      }
    }
  }, [location.pathname, navigate, revealCompleted]);

  const handleRevealComplete = () => {
    setShowReveal(false);
    setRevealCompleted(true);
    sessionStorage.setItem('birthday-reveal-seen', 'true');
  };

  if (showReveal) {
    return <BirthdayReveal onComplete={handleRevealComplete} />;
  }

  return <>{children}</>;
}
