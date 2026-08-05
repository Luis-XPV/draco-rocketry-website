import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-medium uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0";

const variants: Record<Variant, string> = {
  // Ring (box-shadow, not a layout-affecting border) adds a soft edge-light on
  // hover without nudging the button's rendered size.
  primary: "bg-brand-500 text-white ring-1 ring-inset ring-transparent hover:bg-brand-400 hover:ring-white/25",
  secondary:
    "bg-white/[0.04] text-white border border-white/20 backdrop-blur-sm hover:bg-white/[0.12] hover:border-white/40",
  outline:
    "border border-brand-400/50 text-lavender hover:border-brand-300 hover:bg-brand-500/10",
  ghost: "text-platinum hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[11px]",
  md: "h-11 px-6 text-xs",
  lg: "px-7 py-3.5 text-xs sm:text-[13px]",
};

/**
 * Thin top/bottom hairline glow, inspired by 21st.dev's neon-edge button —
 * adapted to DRACO's restrained white/violet accent instead of its blue.
 * Purely decorative (aria-hidden, pointer-events-none): it never affects the
 * button's hit target, layout, or a11y tree. Off for `ghost`, which has no
 * defined surface (border/fill) for a glowing edge to read against.
 *
 * Respects prefers-reduced-motion for free: the site-wide rule in
 * globals.css collapses all transition-durations under that media query, so
 * this still resolves to its hover end-state instantly with no animated
 * sweep. `group-disabled/btn:opacity-0` keeps a disabled button's hover from
 * lighting up the edges (it can still receive `:hover` in some browsers even
 * though it can't be activated).
 */
function NeonEdges() {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-opacity duration-500 ease-in-out group-hover/btn:opacity-90 group-disabled/btn:opacity-0"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-brand-400/70 to-transparent opacity-0 transition-opacity duration-500 ease-in-out group-hover/btn:opacity-40 group-disabled/btn:opacity-0"
      />
    </>
  );
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  /**
   * Thin glowing top/bottom edge on hover. On by default for primary,
   * secondary, and outline; has no effect on `ghost`. Set `false` to opt a
   * specific button out (e.g. a very compact inline CTA where the extra
   * detail would feel busy).
   */
  neon?: boolean;
}

type ButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type AnchorProps = CommonProps & {
  href: string;
  external?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button(props: ButtonProps | AnchorProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    neon = true,
  } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  const showNeon = neon && variant !== "ghost";

  if ("href" in props && props.href !== undefined) {
    const { href, external, variant: _v, size: _s, className: _c, children: _ch, neon: _n, ...rest } =
      props as AnchorProps;
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...rest}
        >
          {showNeon && <NeonEdges />}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {showNeon && <NeonEdges />}
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, neon: _n, ...rest } =
    props as ButtonProps;
  return (
    <button className={classes} {...rest}>
      {showNeon && <NeonEdges />}
      {children}
    </button>
  );
}
