import {
  siCplusplus,
  siExpress,
  siFigma,
  siGit,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPython,
  siR,
  siReact,
} from "simple-icons";
import { skills, skillsIntro } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SkillWheel } from "./SkillWheel";

/** Black logos would disappear on the dark cards. */
const isDark = (hex: string) => hex.match(/../g)!.every((part) => parseInt(part, 16) < 0x40);

// Twelve cards make a full circle, one every 30 degrees.
const cards = [
  { label: "Python", icon: siPython },
  { label: "Java", icon: siOpenjdk },
  { label: "C/C++", icon: siCplusplus },
  { label: "JavaScript", icon: siJavascript },
  { label: "PostgreSQL", icon: siPostgresql },
  { label: "R", icon: siR },
  { label: "React", icon: siReact },
  { label: "Next.js", icon: siNextdotjs },
  { label: "Node.js", icon: siNodedotjs },
  { label: "Express.js", icon: siExpress },
  { label: "Git", icon: siGit },
  { label: "Figma", icon: siFigma },
].map(({ label, icon }) => ({
  label,
  path: icon.path,
  color: isDark(icon.hex) ? "#ffffff" : `#${icon.hex}`,
}));

export function Skills() {
  return (
    <SkillWheel cards={cards}>
      <Reveal>
        <p className="text-base uppercase lg:font-extralight">What I work with -</p>
        <h2
          id="skills-title"
          className="mt-4 text-[clamp(2.5rem,11vw,4rem)] leading-[1.22] font-bold stage:text-[min(4rem,8svh)]"
        >
          Skills & <span className="block">Technologies</span>
        </h2>
        <p className="mt-4 max-w-[520px] text-lg lg:text-xl lg:font-extralight">{skillsIntro}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <dl className="mt-8 grid max-w-[520px] gap-x-8 gap-y-5 sm:grid-cols-2 stage:mt-[3.5svh] stage:gap-y-[2svh]">
          {skills.map((group) => (
            <div key={group.name}>
              <dt className="text-sm text-muted-dark uppercase">{group.name}</dt>
              <dd className="mt-1 text-base leading-snug">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </SkillWheel>
  );
}
