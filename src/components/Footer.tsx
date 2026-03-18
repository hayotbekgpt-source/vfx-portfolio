// src/components/Footer.tsx
import { PERSONAL_INFO } from '../constants';

export default function Footer() {
  return (
    <footer className="py-8 text-center bg-[#030303] text-[9px] tracking-[0.3em] text-gray-700 uppercase">
      &copy; {PERSONAL_INFO.year} {PERSONAL_INFO.name}. BUILT FOR IMPACT.
    </footer>
  );
}