import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
  filled?: boolean;
}

export const HeartIcon: React.FC<IconProps> = ({ className = '', size = 24, filled = false }) => (
  <svg
    className={className}
    fill={filled ? 'currentColor' : 'currentColor'}
    height={size}
    width={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    {filled ? (
      <path d="M12.11 20.81a1.61 1.61 0 0 1-.92-.28c-2.14-1.28-6-4-7.92-7.64a6.8 6.8 0 0 1 0-7.12 5.39 5.39 0 0 1 4.6-2.54A5.1 5.1 0 0 1 12 5.55a5.14 5.14 0 0 1 4.24-2.32 5.5 5.5 0 0 1 4.56 2.56 7.62 7.62 0 0 1 .15 7c-2.31 4.17-7 7.15-8 7.7a1.63 1.63 0 0 1-.84.32Z" />
    ) : (
      <path d="M12.11 20.81a1.61 1.61 0 0 1-.92-.28c-2.14-1.28-6-4-7.92-7.64a6.8 6.8 0 0 1 0-7.12 5.39 5.39 0 0 1 4.6-2.54A5.1 5.1 0 0 1 12 5.55a5.14 5.14 0 0 1 4.24-2.32 5.5 5.5 0 0 1 4.56 2.56 7.62 7.62 0 0 1 .15 7c-2.31 4.17-7 7.15-8 7.7a1.63 1.63 0 0 1-.84.32ZM7.87 4.73a3.89 3.89 0 0 0-3.4 1.87c-.18.27-1.6 2.45.13 5.59 1.7 3.32 5.4 5.86 7.4 7.08a.19.19 0 0 0 .2 0c.56-.34 5.29-3.25 7.43-7.1a6.11 6.11 0 0 0-.09-5.6 4 4 0 0 0-3.29-1.86 4.12 4.12 0 0 0-3.57 2.61L12 8.68l-.67-1.34c-.84-1.68-2.07-2.61-3.46-2.61Z" />
    )}
  </svg>
);

export const BellIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg className={className} fill="currentColor" height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 17.25h-1.25V11a7.76 7.76 0 0 0-6.06-7.56 2.12 2.12 0 0 0 .06-.44 1.75 1.75 0 0 0-3.5 0c.005.148.025.296.06.44A7.76 7.76 0 0 0 4.25 11v6.25H3a.75.75 0 1 0 0 1.5h5.25V19a3.75 3.75 0 0 0 7.5 0v-.25H21a.75.75 0 1 0 0-1.5ZM14.25 19a2.25 2.25 0 0 1-4.5 0v-.25h4.5V19Zm.75-1.75H5.75V11a6.25 6.25 0 0 1 12.5 0v6.25H15Z" />
  </svg>
);

export const CartIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg className={className} fill="currentColor" height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21.68 7.56a1.908 1.908 0 0 0-.35-.66 1.71 1.71 0 0 0-.58-.46 1.85 1.85 0 0 0-.75-.19H6.17a1.82 1.82 0 0 0-.57.13l-.06-.3a1.91 1.91 0 0 0-2-1.83h-1a.75.75 0 0 0 0 1.5h1c.42 0 .49.07.57.59l1.09 5.54.54 2.78A3.86 3.86 0 0 0 7 16.89a3.76 3.76 0 0 0 1.54.75A2 2 0 0 0 8 19a2 2 0 0 0 4 0 2 2 0 0 0-.46-1.25h2.88a2 2 0 1 0 3.06-.12 3.8 3.8 0 0 0 1.46-.7 3.71 3.71 0 0 0 1.32-2.1l1.47-6.46V8.3a1.68 1.68 0 0 0-.05-.74Zm-2.89 6.93a2.24 2.24 0 0 1-2.2 1.76H9.38a2.25 2.25 0 0 1-2.19-1.82L6 8.1A.62.62 0 0 1 6 8v-.14a.39.39 0 0 1 .1-.08H20a.28.28 0 0 1 .13 0 .389.389 0 0 1 .1.08c.03.03.05.069.06.11a.405.405 0 0 1 0 .11l-1.5 6.41Z" />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg className={className} fill="currentColor" height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      clipRule="evenodd"
      fillRule="evenodd"
      d="m13.17 2 9.33 8.44a.76.76 0 0 1-.748 1.289.748.748 0 0 1-.252-.149L19.75 10v10A1.76 1.76 0 0 1 18 21.75H6A1.76 1.76 0 0 1 4.25 20V10L2.5 11.56a.75.75 0 1 1-1-1.12L10.83 2a1.75 1.75 0 0 1 2.34 0Zm-2.92 14v4.25h3.5V16a.25.25 0 0 0-.25-.25h-3a.25.25 0 0 0-.25.25Zm7.927 4.177A.25.25 0 0 0 18.25 20V8.63l-6.08-5.47a.25.25 0 0 0-.34 0L5.75 8.63V20a.25.25 0 0 0 .25.25h2.75V16a1.76 1.76 0 0 1 1.75-1.75h3A1.76 1.76 0 0 1 15.25 16v4.25H18a.25.25 0 0 0 .177-.073ZM13.5 9.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
    />
  </svg>
);

export const SlidersIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} fill="currentColor" height={size} width={size} viewBox="0 0 16 16" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M11.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.05 3a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0V3zM4.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M2.05 8a2.5 2.5 0 0 1 4.9 0H16v1H6.95a2.5 2.5 0 0 1-4.9 0H0V8zm9.45 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-2.45 1a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0v-1z"
    />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg
    className={className}
    fill="none"
    height={size}
    width={size}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.9"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7.5" />
    <path d="m16.5 16.5 4.5 4.5" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = '', size = 12 }) => (
  <svg className={className} fill="none" height={size} width={size} viewBox="0 0 18 18" aria-hidden="true">
    <path d="M16.9833 1L1 16.9833" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    <path d="M16.9967 17L1 1" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
  </svg>
);

export const ChevronLeftIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg className={className} fill="none" height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M15 6l-6 6 6 6"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.2"
    />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className = '', size = 12 }) => (
  <svg className={className} fill="none" height={size} width={size} viewBox="0 0 16 12" aria-hidden="true">
    <path d="M1 5.917 5.724 10.5 15 1.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
  </svg>
);

export const CloudDownloadIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg className={className} fill="currentColor" height={size} width={size} viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4.406 1.342A5.53 5.53 0 0 1 8 0c2.69 0 4.923 2 5.166 4.579C14.758 4.804 16 6.137 16 7.773 16 9.569 14.502 11 12.687 11H10a.5.5 0 0 1 0-1h2.688C13.979 10 15 8.988 15 7.773c0-1.216-1.02-2.228-2.313-2.228h-.5v-.5C12.188 2.825 10.328 1 8 1a4.53 4.53 0 0 0-2.941 1.1c-.757.652-1.153 1.438-1.153 2.055v.448l-.445.049C2.064 4.805 1 5.952 1 7.318 1 8.785 2.23 10 3.781 10H6a.5.5 0 0 1 0 1H3.781C1.708 11 0 9.366 0 7.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383" />
    <path d="M7.646 15.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 14.293V5.5a.5.5 0 0 0-1 0v8.793l-2.146-2.147a.5.5 0 0 0-.708.708z" />
  </svg>
);

export const AppleLogoIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11.6734 7.22198C10.7974 7.22198 9.44138 6.22598 8.01338 6.26198C6.12938 6.28598 4.40138 7.35397 3.42938 9.04597C1.47338 12.442 2.92538 17.458 4.83338 20.218C5.76938 21.562 6.87338 23.074 8.33738 23.026C9.74138 22.966 10.2694 22.114 11.9734 22.114C13.6654 22.114 14.1454 23.026 15.6334 22.99C17.1454 22.966 18.1054 21.622 19.0294 20.266C20.0974 18.706 20.5414 17.194 20.5654 17.11C20.5294 17.098 17.6254 15.982 17.5894 12.622C17.5654 9.81397 19.8814 8.46998 19.9894 8.40998C18.6694 6.47798 16.6414 6.26198 15.9334 6.21398C14.0854 6.06998 12.5374 7.22198 11.6734 7.22198ZM14.7934 4.38998C15.5734 3.45398 16.0894 2.14598 15.9454 0.849976C14.8294 0.897976 13.4854 1.59398 12.6814 2.52998C11.9614 3.35798 11.3374 4.68998 11.5054 5.96198C12.7414 6.05798 14.0134 5.32598 14.7934 4.38998Z" />
  </svg>
);

export const WhatsAppCircleIcon: React.FC<IconProps> = ({ size = 34 }) => (
  <svg height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#00E676" />
    <path
      fill="#ffffff"
      d="M16.201 7.746a5.9 5.9 0 0 0-4.205-1.745c-3.276 0-5.945 2.669-5.948 5.945 0 1.049.274 2.07.793 2.973L6 18.001l3.153-.826a5.95 5.95 0 0 0 2.843.724h.003c3.275 0 5.944-2.669 5.947-5.948A5.92 5.92 0 0 0 16.2 7.746m-4.205 9.146c-.89 0-1.76-.24-2.518-.69l-.18-.108-1.87.49.5-1.824-.118-.188a4.9 4.9 0 0 1-.755-2.63 4.95 4.95 0 0 1 4.944-4.937c1.32 0 2.56.516 3.495 1.448a4.92 4.92 0 0 1 1.445 3.496 4.95 4.95 0 0 1-4.944 4.944m2.712-3.702c-.148-.075-.88-.434-1.016-.484-.136-.05-.236-.074-.335.075s-.384.484-.47.583c-.087.1-.174.112-.322.037s-.627-.23-1.195-.738a4.5 4.5 0 0 1-.826-1.028c-.087-.15-.01-.23.065-.305.067-.067.15-.174.224-.261s.1-.15.15-.249c.05-.1.025-.186-.013-.261s-.335-.807-.459-1.105c-.12-.29-.243-.25-.335-.255h-.286c-.1 0-.26.038-.397.187s-.521.509-.521 1.242.534 1.44.608 1.54 1.05 1.602 2.543 2.247c.355.153.633.245.849.313.356.113.68.097.937.059.286-.043.88-.36 1.004-.707s.124-.646.087-.708c-.037-.062-.136-.1-.285-.174"
    />
  </svg>
);

export const FacebookCircleIcon: React.FC<IconProps> = ({ size = 34 }) => (
  <svg height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#1877F2" />
    <path
      fill="#ffffff"
      d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V6.65c0-1.05.29-1.73 1.76-1.73Z"
      transform="translate(1 1) scale(0.88)"
    />
  </svg>
);

export const TwitterCircleIcon: React.FC<IconProps> = ({ size = 34 }) => (
  <svg height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#000000" />
    <path
      fill="#ffffff"
      d="M14.258 10.152L23.176 0h-2.113l-7.747 8.813L7.133 0H0l9.352 13.328L0 23.973h2.113l8.176-9.309 6.531 9.309h7.133zm-2.895 3.293l-.949-1.328L2.875 1.56h3.246l6.086 8.523.945 1.328 7.91 11.078h-3.246z"
      transform="translate(6 6) scale(0.5)"
    />
  </svg>
);

export const LinkedInCircleIcon: React.FC<IconProps> = ({ size = 34 }) => (
  <svg height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#0A66C2" />
    <path
      fill="#ffffff"
      d="M7.5 9.5H5v8h2.5v-8ZM6.25 6a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9ZM19 17.5h-2.5v-4.2c0-1.15-.42-1.93-1.45-1.93-.79 0-1.26.53-1.47 1.05-.08.18-.1.44-.1.7v4.38H11s.03-7.1 0-8h2.48v1.13c.33-.51.92-1.23 2.24-1.23 1.63 0 2.86 1.07 2.86 3.37v4.73h.42Z"
    />
  </svg>
);

export const TelegramCircleIcon: React.FC<IconProps> = ({ size = 34 }) => (
  <svg height={size} width={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#26A5E4" />
    <path
      fill="#ffffff"
      d="M17.3 7.3 5.9 11.7c-.8.3-.8.8-.1 1l2.9.9 1.1 3.4c.1.4.3.5.7.2l1.6-1.5 3.2 2.3c.6.3 1 .1 1.2-.5l2.1-9.8c.2-.8-.3-1.1-.8-.9Zm-1.5 2-4.6 4.2-.2 2.2-.8-2.6 5.6-3.8Z"
    />
  </svg>
);
