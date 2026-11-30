import { Users } from "@phosphor-icons/react";

export type BoardMember = {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  order?: number;
  published?: boolean;
};

type BoardMembersProps = {
  heading: string;
  description: string;
  members?: BoardMember[] | null;
};

export default function BoardMembers({
  heading,
  description,
  members = [],
}: BoardMembersProps) {
  const visibleMembers = (members ?? [])
    .map((member, index) => ({ member, index }))
    .filter(({ member }) => member.published !== false)
    .sort(
      (a, b) =>
        (a.member.order ?? Infinity) - (b.member.order ?? Infinity) ||
        a.index - b.index,
    );

  if (visibleMembers.length === 0) return null;

  return (
    <section
      aria-labelledby="board-members-heading"
      className="border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-20">
        <div className="text-center mb-14">
          <h2
            id="board-members-heading"
            className="font-heading text-3xl md:text-4xl text-foreground leading-tight break-words"
          >
            {heading}
          </h2>
          {description && (
            <p className="text-base text-muted-foreground font-sans mt-4 max-w-2xl mx-auto whitespace-pre-line break-words">
              {description}
            </p>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleMembers.map(({ member, index }) => (
            <article
              key={index}
              className="min-w-0 border border-border bg-white flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted flex items-center justify-center">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Users
                    size={48}
                    weight="duotone"
                    className="text-primary/40"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="p-6 md:p-8 min-w-0 break-words">
                <h3 className="font-heading text-lg text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-primary font-sans">{member.role}</p>
                {member.bio && (
                  <p className="text-sm text-muted-foreground leading-relaxed font-sans mt-4 whitespace-pre-line">
                    {member.bio}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
