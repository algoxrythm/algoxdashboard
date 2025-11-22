import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'ghost' | 'outline';
    size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'default', size = 'default', ...props }, ref) => {
        return (
            <button
                className={cn(
                    'inline-flex items-center justify-center rounded-lg font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
                    {
                        'bg-teal-600 text-white hover:bg-teal-700': variant === 'default',
                        'hover:bg-white/10': variant === 'ghost',
                        'border border-white/20 hover:bg-white/10': variant === 'outline',
                    },
                    {
                        'h-10 px-4 py-2 text-sm': size === 'default',
                        'h-8 px-3 text-xs': size === 'sm',
                        'h-12 px-6 text-base': size === 'lg',
                        'h-9 w-9': size === 'icon',
                    },
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button };
