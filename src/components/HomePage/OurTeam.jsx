const XIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M17.53 3H21L14.81 10.39L22.24 21H16.16L11.66 14.92L6.56 21H3L9.57 13.08L2.47 3H8.68L12.77 8.56L17.53 3ZM16.44 19.13H18.13L8.7 4.77H6.87L16.44 19.13Z" />
  </svg>
);
const LinkedinIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);
const FacebookIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z" />
  </svg>
);

const TeamMemberCard = ({ member }) => {
  return (
    <div className="bg-secondary p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center text-center">
      <div className="w-full rounded-lg overflow-hidden mb-4">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
      <h3 className="text-2xl font-bold text-primary mb-1">{member.name}</h3>
      <p className="text-heading-light text-base mb-4">{member.title}</p>
      <div className="flex space-x-4">
        <a
          href={member.social.twitter}
          className="text-gray-300 hover:text-primary transition-all duration-500"
        >
          <XIcon className="w-5 h-5" />
        </a>
        <a
          href={member.social.linkedin}
          target="_blank"
          className="text-gray-300 hover:text-primary transition-all duration-500"
        >
          <LinkedinIcon className="w-5 h-5" />
        </a>
        <a
          href={member.social.facebook}
          className="text-gray-300 hover:text-primary transition-all duration-500"
        >
          <FacebookIcon className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
};

const OurTeam = () => {
  const teamMembers = [
    {
      image: "/team3.png",
      name: "Juho Kamex",
      title: "CFO",
      social: { twitter: "#", linkedin: "#", facebook: "#" },
    },
    {
      image: "/team4.png",
      name: "Tatu Piekkari",
      title: "General Manager",
      social: {
        twitter: "#",
        linkedin: "https://www.linkedin.com/in/tatu-piekkari-b9579812a/",
        facebook: "#",
      },
    },
    {
      image: "/team1.png",
      name: "Ehtisham Hameed",
      title: "Head Of Corporate Relation",
      social: {
        twitter: "#",
        linkedin: "https://www.linkedin.com/in/ehtisham-hameed-865315141/",
        facebook: "#",
      },
    },
    {
      image: "/team2.png",
      name: "Waseem Aziz",
      title: "Associate Office CEO",
      social: {
        twitter: "#",
        linkedin: "https://www.linkedin.com/in/waseem-aziz-3a2167b3/",
        facebook: "#",
      },
    },
  ];

  return (
    <>
      <section className="bg-secondary py-16 text-center font-primary">
        <div className="container mx-auto px-4">
          <span className="inline-block bg-primary-light font-secondary text-primary rounded-full px-4 py-2 text-sm">
            Our Team Members
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold text-heading mt-4 font-primary leading-tight">
            Save your time and money by
            <br />
            <span className="text-primary">
              choosing our professional team.
            </span>
          </h2>
          <p className="mt-6 text-heading-light text-sm sm:text-base max-w-3xl mx-auto font-primary">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book
          </p>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <TeamMemberCard key={index} member={member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default OurTeam;
