import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const Svg = ({ children, ...props }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

export const SearchIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Svg>
);

export const CartIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M3 4h2l2 11h10l2-8H7" />
    <circle cx="10" cy="19" r="1.5" />
    <circle cx="17" cy="19" r="1.5" />
  </Svg>
);

export const HeartIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 20s-6.5-4.3-8.5-8A4.9 4.9 0 0 1 8 5.2c1.5 0 2.9.8 4 2 1.1-1.2 2.5-2 4-2a4.9 4.9 0 0 1 4.5 6.8C18.5 15.7 12 20 12 20Z" />
  </Svg>
);

export const CompareIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M7 5v14" />
    <path d="M17 5v14" />
    <path d="m7 8 3-3 3 3" />
    <path d="m17 16-3 3-3-3" />
  </Svg>
);

export const UserIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
  </Svg>
);

export const StarIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="m12 3 2.9 5.8 6.4.9-4.6 4.4 1.1 6.4L12 17.7 6.2 20.5l1.1-6.4-4.6-4.4 6.4-.9L12 3Z" />
  </Svg>
);

export const TruckIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M3 6h11v9H3z" />
    <path d="M14 9h4l3 3v3h-7Z" />
    <circle cx="7.5" cy="18" r="1.5" />
    <circle cx="18" cy="18" r="1.5" />
  </Svg>
);

export const ShieldIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 3 5 6v5c0 4.5 2.7 7.5 7 10 4.3-2.5 7-5.5 7-10V6l-7-3Z" />
    <path d="m9.5 12 1.8 1.8 3.7-3.7" />
  </Svg>
);

export const CreditCardIcon = (props: IconProps) => (
  <Svg {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 10h18" />
    <path d="M7 15h4" />
  </Svg>
);

export const BoltIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M13 2 6 13h5l-1 9 7-11h-5l1-9Z" />
  </Svg>
);

export const LogoMarkIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 2.5 4.8 6.2v5.2c0 4.4 2.7 7.3 7.2 10.1 4.5-2.8 7.2-5.7 7.2-10.1V6.2L12 2.5Z" />
    <path d="M13 6.2 8.8 12h3l-.8 5.8 4.2-6.2h-3l.8-5.4Z" />
  </Svg>
);

export const KitchenIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M5 10.5h14v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7Z" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <path d="M9 14h6" />
  </Svg>
);

export const CleaningIcon = (props: IconProps) => (
  <Svg {...props}>
    <rect x="5" y="4.5" width="14" height="15" rx="3" />
    <circle cx="12" cy="12" r="3.2" />
    <path d="M8.5 7.5h7" />
  </Svg>
);

export const CoolingIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 3v18" />
    <path d="m12 12 4.5-2.6" />
    <path d="m12 12-4.5-2.6" />
    <path d="m12 12 4.5 2.6" />
    <path d="m12 12-4.5 2.6" />
    <path d="m12 3 2.2 3.5" />
    <path d="M12 3 9.8 6.5" />
    <path d="m12 21 2.2-3.5" />
    <path d="M12 21 9.8 17.5" />
  </Svg>
);

export const ComfortIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M6 12.5a2.5 2.5 0 0 1 2.5-2.5h7A2.5 2.5 0 0 1 18 12.5V16H6v-3.5Z" />
    <path d="M8 10V8.3A2.3 2.3 0 0 1 10.3 6h3.4A2.3 2.3 0 0 1 16 8.3V10" />
    <path d="M7 16v2" />
    <path d="M17 16v2" />
  </Svg>
);

export const EntertainmentIcon = (props: IconProps) => (
  <Svg {...props}>
    <rect x="4" y="6" width="16" height="10" rx="2" />
    <path d="M10 19h4" />
    <path d="M12 16v3" />
  </Svg>
);

export const PersonalCareIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx="10" cy="9" r="3" />
    <path d="M4.5 19a6 6 0 0 1 11 0" />
    <path d="m17.5 6 .7 1.4 1.5.3-1.1 1.1.2 1.5-1.3-.7-1.3.7.2-1.5-1.1-1.1 1.5-.3.7-1.4Z" />
  </Svg>
);

export const SmallApplianceIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M10 4v6" />
    <path d="M14 4v6" />
    <path d="M12 10v5" />
    <path d="M8 15h8" />
    <path d="M9 19h6" />
  </Svg>
);

export const BuiltInIcon = (props: IconProps) => (
  <Svg {...props}>
    <rect x="5" y="4.5" width="14" height="15" rx="2.5" />
    <path d="M8 8h8" />
    <path d="M8 12h8" />
    <path d="M8 16h5" />
  </Svg>
);

export const CheckIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="m5 12 4 4 10-10" />
  </Svg>
);

export const PhoneIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M6.5 4h3l1 4-2 1.5a16 16 0 0 0 6 6l1.5-2 4 1v3c0 1.1-.9 2-2 2A16 16 0 0 1 4 6c0-1.1.9-2 2-2Z" />
  </Svg>
);

export const LocationIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 21s6-5.7 6-11a6 6 0 1 0-12 0c0 5.3 6 11 6 11Z" />
    <circle cx="12" cy="10" r="2" />
  </Svg>
);

export const ClockIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Svg>
);

export const MenuIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </Svg>
);

export const CloseIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="m6 6 12 12" />
    <path d="m18 6-12 12" />
  </Svg>
);

export const PlusIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </Svg>
);

export const MinusIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M5 12h14" />
  </Svg>
);

export const TrashIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M4 7h16" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M7 7 8 4h8l1 3" />
    <path d="M6 7l1 12h10l1-12" />
  </Svg>
);

export const CheckCircleIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12 2.2 2.2 4.8-4.8" />
  </Svg>
);

export const WalletIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H18a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 15.5v-7Z" />
    <path d="M16 13h4" />
    <circle cx="16" cy="13" r="0.8" fill="currentColor" stroke="none" />
    <path d="M6 6V5a1 1 0 0 1 1-1h10" />
  </Svg>
);

export const ApplePayIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M14.2 6.1c.6-.7 1-1.8.8-2.9-.9.1-2 .6-2.7 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2-.5 2.8-1.4Z" />
    <path d="M16.6 12.5c0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.7-1.7-3.3-1.8-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 6.9 1.1 9.1.7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.9-.7 1.3 0 1.7.7 2.9.6 1.2 0 2-1.1 2.7-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.1-.8-2.1-3.6Z" />
  </Svg>
);

export const VisaIcon = (props: IconProps) => (
  <svg viewBox="0 0 56 24" aria-hidden="true" {...props}>
    <rect width="56" height="24" rx="12" fill="currentColor" opacity="0.1" />
    <path
      d="M14.5 7.5h2.2l-2.8 9h-2.2l2.8-9Zm9.1 5.8.8-4.5c-.7-.3-1.7-.6-3-.6-3.3 0-5.7 1.7-5.7 4.2 0 1.8 1.7 2.9 3 3.5 1.4.6 1.8 1 1.8 1.5 0 .8-1 1.2-1.9 1.2-1.3 0-2-.2-3-.7l-.4-.2-.4 2.4c.8.4 2.2.7 3.6.7 3.5 0 5.8-1.7 5.8-4.3 0-1.5-.9-2.6-2.9-3.5-1.2-.6-1.9-1-1.9-1.5 0-.5.6-1.1 2-1.1 1.1 0 1.9.2 2.5.5l.3.1Zm5.5-.1 1.8-4.7h1.4l1 4.7h-4.2Zm3.9-5.7h-1.7c-.5 0-.9.1-1.1.7l-3.3 8.3h2.3l.5-1.5h2.8l.3 1.5h2.1l-1.9-9Zm-23.8 0 3.6 9h2.4l3.6-9h-2.3l-2.2 6.4-.9-4.8c-.1-.5-.5-1.1-1.2-1.1H9.2Z"
      fill="currentColor"
    />
  </svg>
);

export const MastercardIcon = (props: IconProps) => (
  <svg viewBox="0 0 56 24" aria-hidden="true" {...props}>
    <rect width="56" height="24" rx="12" fill="currentColor" opacity="0.08" />
    <circle cx="24" cy="12" r="7" fill="currentColor" opacity="0.45" />
    <circle cx="32" cy="12" r="7" fill="currentColor" />
    <path
      d="M28 6.2a8 8 0 0 0 0 11.6 8 8 0 0 0 0-11.6Z"
      fill="#fff"
      opacity="0.9"
    />
  </svg>
);

export const MeezaIcon = (props: IconProps) => (
  <svg viewBox="0 0 56 24" aria-hidden="true" {...props}>
    <rect width="56" height="24" rx="12" fill="currentColor" opacity="0.08" />
    <path
      d="M12 15.8V8.4h2.5l2.3 4.2 2.3-4.2h2.5v7.4h-1.9v-4.9l-2.2 4.1h-1.4l-2.2-4.1v4.9H12Zm12.2 0V8.4h6.1V10h-4.1v1.3H30v1.5h-3.8v1.4h4.2v1.6h-6.2Zm7.9 0V8.4h2.2l3.8 4.9V8.4H40v7.4h-2l-4-5.1v5.1h-1.9Zm9.4 0V10h-2.6V8.4h7.2V10h-2.6v5.8h-2Z"
      fill="currentColor"
    />
  </svg>
);
