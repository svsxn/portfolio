export function FooterBottom() {
  return (
    <div className="flex flex-col justify-between gap-y-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
      <p>
        © {new Date().getFullYear()} Sebastian Magnucki. All rights reserved.
      </p>
      <div className="flex items-center gap-2">
        <span>Privacy Policy</span>
        <div className="size-1 rounded-full bg-muted-foreground" />
        <span>Terms</span>
      </div>
    </div>
  );
}
