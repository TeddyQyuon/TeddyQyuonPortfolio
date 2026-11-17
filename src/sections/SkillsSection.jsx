import { SectionHeader } from '../components/common/Dashboard';
import TechTagList from '../components/common/TechTags';
import { skillCategories } from '../data/skills';

export default function SkillsSection() {
  return (
    <section className="section" aria-labelledby="skill-title" id="skill">
      <SectionHeader index="03" eyebrow="Skills" title="Tools I work with" id="skill-title" />
      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div key={category.title} className="panel skill-group">
            <h3>{category.title}</h3>
            <TechTagList items={category.skills} label={`${category.title} skills`} />
          </div>
        ))}
      </div>
    </section>
  );
}
