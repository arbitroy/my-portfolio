interface ShowSkillsProps {
  skills: string | string[];
}

const ShowSkills = ({ skills }: ShowSkillsProps) => {
  const items = Array.isArray(skills) ? skills : [skills];
  return (
    <>
      {items.map((skill) => (
        <span
          key={skill}
          className="px-3 py-1.5 rounded-[16px] font-sans font-semibold text-[12px] text-chip-text"
          style={{ background: 'rgba(125,160,202,0.16)' }}
        >
          {skill}
        </span>
      ))}
    </>
  );
};

export default ShowSkills;
