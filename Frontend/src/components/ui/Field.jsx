import { cn } from "@/lib/cn";

const control =
  "w-full rounded-2xl border border-line-strong bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15 disabled:opacity-60";

export function Label({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink-soft">
      {children}
      {required && <span className="text-eco-600"> *</span>}
    </label>
  );
}

function FieldShell({ label, htmlFor, required, error, children }) {
  return (
    <div className="w-full">
      {label && <Label htmlFor={htmlFor} required={required}>{label}</Label>}
      {children}
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

export function Input({ label, id, required, error, className, ...props }) {
  return (
    <FieldShell label={label} htmlFor={id} required={required} error={error}>
      <input
        id={id}
        className={cn(control, error && "border-red-400 focus:border-red-500 focus:ring-red-500/15", className)}
        {...props}
      />
    </FieldShell>
  );
}

export function Textarea({ label, id, required, error, className, rows = 4, ...props }) {
  return (
    <FieldShell label={label} htmlFor={id} required={required} error={error}>
      <textarea
        id={id}
        rows={rows}
        className={cn(control, "resize-y", error && "border-red-400 focus:border-red-500 focus:ring-red-500/15", className)}
        {...props}
      />
    </FieldShell>
  );
}

export function Select({ label, id, required, error, className, children, ...props }) {
  return (
    <FieldShell label={label} htmlFor={id} required={required} error={error}>
      <select
        id={id}
        className={cn(control, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%236B6B7B%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10", error && "border-red-400 focus:border-red-500 focus:ring-red-500/15", className)}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}
