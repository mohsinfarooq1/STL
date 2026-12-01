import React from "react";
import { InfiniteSlider } from "./infinite-slider";
import { cn } from "../../lib/utils";

export type Logo = {
  src?: string;
  alt: string;
  label?: string;
  sublabel?: string;
  icon?: React.ReactNode;
  width?: number;
  height?: number;
};

export type LogoItem = Logo;

export type LogoCloudProps = React.ComponentProps<"div"> & {
  logos: Logo[];
};

export function LogoCloud({ className, logos, ...props }: LogoCloudProps) {
  return (
    <div
      {...props}
      className={cn(
        "overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      <InfiniteSlider gap={48} reverse duration={36} durationOnHover={80}>
        {logos.map((logo) =>
          logo.src ? (
            <img
              alt={logo.alt}
              className="pointer-events-none h-10 sm:h-12 md:h-14 w-auto max-w-[200px] object-contain select-none shrink-0"
              height={logo.height || "auto"}
              key={`logo-${logo.alt}`}
              loading="lazy"
              src={logo.src}
              width={logo.width || "auto"}
              referrerPolicy="no-referrer"
            />
          ) : (
            <div
              key={`logo-${logo.alt}`}
              className="pointer-events-none select-none inline-flex items-center gap-2.5 whitespace-nowrap px-2 text-stone-700"
              aria-label={logo.alt}
            >
              {logo.icon && (
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-stone-100 text-[#0A3679] border border-stone-200/80 shrink-0">
                  {logo.icon}
                </span>
              )}
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-extrabold tracking-tight text-stone-800">
                  {logo.label || logo.alt}
                </span>
                {logo.sublabel && (
                  <span className="text-[11px] font-medium text-stone-500">
                    {logo.sublabel}
                  </span>
                )}
              </div>
            </div>
          )
        )}
      </InfiniteSlider>
    </div>
  );
}
