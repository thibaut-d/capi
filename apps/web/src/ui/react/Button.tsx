import type { ButtonHTMLAttributes, ReactNode } from 'react';
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode };
export function Button({ type = 'button', className, children, ...rest }: ButtonProps) {
  return (
    <button type={type} className={['button', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </button>
  );
}
