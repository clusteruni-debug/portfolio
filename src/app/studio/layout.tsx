/** /studio is a brand-facing screen: the blog header is hidden here (see Header.tsx). */
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto flex w-full max-w-[77.5rem] flex-col gap-10 px-4 pb-24 pt-8 sm:px-6 sm:pt-10">{children}</div>
}
