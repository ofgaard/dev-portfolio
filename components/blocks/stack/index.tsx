import {SiReact, SiTypescript, SiSupabase, SiPostgresql, SiNextdotjs, SiNodedotjs, SiTailwindcss, SiJavascript, SiGit, SiGithub, SiVercel, SiPrisma } from 'react-icons/si';
export default async function Stack() {

    return (
        <section id="stack" className="flex flex-col px-4 py-8 gap-10 items-center w-full">
            <h2 className="text-3xl font-bold text-foreground mb-8">Tech Stack</h2>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-12">
              <div className="flex flex-col items-center gap-2">
                <SiReact size={64} />
                <span className="text-sm">React</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiTypescript size={64} />
                <span className="text-sm">TypeScript</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiSupabase size={64} />
                <span className="text-sm">Supabase</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiPostgresql size={64} />
                <span className="text-sm">PostgreSQL</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiNextdotjs size={64} />
                <span className="text-sm">Next.js</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiNodedotjs size={64} />
                <span className="text-sm">Node.js</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiTailwindcss size={64} />
                <span className="text-sm">Tailwind CSS</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiJavascript size={64} />
                <span className="text-sm">JavaScript</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiGit size={64} />
                <span className="text-sm">Git</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiGithub size={64} />
                <span className="text-sm">GitHub</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiVercel size={64} />
                <span className="text-sm">Vercel</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <SiPrisma size={64} />
                <span className="text-sm">Prisma</span>
              </div>
            </div>

        </section>
    )
}

