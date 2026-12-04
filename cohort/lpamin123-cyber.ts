interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Your Name",
  location: "Nairobi, Kenya",
  goals: ["Build full-stack web apps", "Master TypeScript and Git workflows"],
  githubUrl: "https://github.com/lpamin123-cyber",
};

function introduce(member: CohortMember): string {
  const goalList = member.goals.join(" and ");
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${goalList}.`;
}

console.log(introduce(me));
