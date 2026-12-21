export function FooterBottom() {
  return (
    <div className="flex flex-col justify-between gap-y-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
      <p>
        © {new Date().getFullYear()} Sebastian Magnucki. All rights reserved.
      </p>
    </div>
  );
}
