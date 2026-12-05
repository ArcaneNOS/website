interface SocialIconProps {
  href: string;
  label: string;
  children: React.ReactNode;
}

export function SocialIcon({ href, label, children }: SocialIconProps) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      aria-label={label}
      className="w-[40px] h-[40px] rounded-full border-2 border-[#c8d3e8] flex items-center justify-center hover:border-[#37467f] transition-colors"
    >
      {children}
    </a>
  );
}
