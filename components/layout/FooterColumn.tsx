import type { FooterGroup } from "@/lib/footer";

export default function FooterColumn({ group }: { group: FooterGroup }) {
  return (
    <div>
      <h3 className="text-[18px] font-semibold leading-[26px] text-white">
        {group.title}
      </h3>
      <span className="mt-2 block h-[3px] w-9 rounded-full bg-[#8B5CF6]" />
      <ul className="mt-[15px] space-y-[11px]">
        {group.links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="block text-sm leading-[17px] text-[#C9C6E0] transition-colors hover:text-white xl:whitespace-pre-line"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
