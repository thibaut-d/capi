import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; ref?: Ref<HTMLButtonElement> };
export function Button({ type = 'button', className, children, ref, ...rest }: ButtonProps) {
  return (
    <button type={type} className={['button', className].filter(Boolean).join(' ')} ref={ref} {...rest}>
      {children}
    </button>
  );
}
