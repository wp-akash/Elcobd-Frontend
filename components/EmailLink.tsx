type EmailLinkProps = { email: string; className?: string };

/** Lets a long address break before the @ on narrow screens. */
export default function EmailLink({ email, className }: EmailLinkProps) {
  const [name, domain] = email.split("@");
  return (
    <a href={`mailto:${email}`} className={className}>
      {name}
      <wbr />@{domain}
    </a>
  );
}
