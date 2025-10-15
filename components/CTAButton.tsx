'use client';

interface CTAButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
  href?: string;
}

export default function CTAButton({ text, onClick, className = '', href }: CTAButtonProps) {
  const baseClasses = "btn-gold";

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`}>
        {text}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${className}`}>
      {text}
    </button>
  );
}