import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/src/lib/utils";

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "bg-card border border-border rounded-2xl px-6 transition-colors data-[state=open]:border-primary/45",
        className
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "flex flex-1 items-center justify-between gap-4 py-5 text-left font-display text-base sm:text-lg font-semibold text-foreground transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg cursor-pointer [&[data-state=open]>span.accordion-chevron]:bg-accent [&[data-state=open]>span.accordion-chevron]:text-amber-900 [&[data-state=open]>span.accordion-chevron>svg]:rotate-180",
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <span className="accordion-chevron w-8 h-8 rounded-lg bg-secondary text-muted-foreground flex items-center justify-center shrink-0 transition-colors">
          <ChevronDown className="size-4 transition-transform duration-200" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-xs sm:text-sm text-muted-foreground leading-relaxed"
      {...props}
    >
      <div className={cn("pb-5 pt-3 border-t border-border", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
