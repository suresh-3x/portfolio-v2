import { primarySkillsets } from '../data/skills';

// The stack as a table: the area, the tools, and where each was proven.
export default function StackTable() {
  return (
    <table className="tbl stack-tbl">
      <thead>
        <tr>
          <th scope="col">Area</th>
          <th scope="col">Tools</th>
          <th scope="col">Proven on</th>
        </tr>
      </thead>
      <tbody>
        {primarySkillsets.map((g) => (
          <tr key={g.title}>
            <th scope="row">
              {g.title}
              <span className="tbl__sub">{g.summary}</span>
            </th>
            <td className="stack-tbl__tools" data-th="Tools">{g.skills.join(', ')}</td>
            <td className="stack-tbl__proof" data-th="Proven on">{g.highlights.join('. ')}.</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
