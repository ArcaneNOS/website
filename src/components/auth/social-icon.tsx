interface SocialIconProps {
  href: string;
  label: string;
  children: React.ReactNode;
}

export function SocialIcon({ href, label, children }: SocialIconProps) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-[40px] h-[40px] rounded-full border-2 border-[#c8d3e8] flex items-center justify-center hover:border-[#37467f] transition-colors"
    >
      {children}
    </a>
  );
}
