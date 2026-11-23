
import { Compass } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import Nishant from "../assets/nishant.png";

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=DM+Sans:wght@400;500;600;700&display=swap');
    .mtk-serif { font-family: 'Fraunces', Georgia, serif; }
    .mtk-sans  { font-family: 'DM Sans', system-ui, sans-serif; }

    @keyframes mtk-fade-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
    .mtk-fade-up { animation: mtk-fade-up 0.5s ease both; }

    @keyframes mtk-spin-slow { to { transform: rotate(360deg); } }
    .group:hover .mtk-ring { animation: mtk-spin-slow 6s linear infinite; }
  `}</style>
);

const team = [
  {
    id: 1,
    name: 'Bablu Chauhan',
    role: 'Founder',
    initials: 'BC',
    // photo: '/team/bablu.jpg',   // add later: put image in frontend/public/team/
    badge: 'Leadership',
  },
  {
    id: 2,
    name: 'Nishant Rawat',
    role: 'Operations Manager',
    initials: 'NR',
    // photo: '/team/nishant.jpg',
    badge: 'Operations',
  },
];

const OurTeam = () => {
  useSEO({
    title: 'Meet the Team | Trek Skies',
    description: 'Meet the people behind Trek Skies — the team crafting your Himalayan adventures.',
    path: '/our-team',
  });

  return (
    <div className="mtk-sans">
      <GlobalStyle />

      {/* Page Header */}
      <section className="bg-[#0A2B4A] py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 text-[#F59A1B] text-sm mb-3">
            <Compass size={15} /> The people behind the magic
          </div>
          <h1 className="mtk-serif text-3xl sm:text-4xl text-[#F3ECDC] mb-2">
            Meet the team
          </h1>
          <p className="text-[#F3ECDC]/55 text-sm"></p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 bg-[#FBF7EC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-5">
            {team.map((member, i) => (
              <div
                key={member.id}
                className="mtk-fade-up w-[calc(50%-10px)] sm:w-[calc(33.333%-14px)] bg-white border border-[#0A2B4A]/10 hover:border-[#F59A1B] p-6 text-center transition-all duration-300 hover:-translate-y-1 group"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="relative mx-auto mb-4" style={{ width: '72px', height: '72px' }}>
                  <div
                    className="mtk-ring absolute rounded-full border-2 border-dashed border-[#0A2B4A]/15 group-hover:border-[#F59A1B] transition-colors duration-300"
                    style={{
                      inset: '-6px',
                      width: 'calc(100% + 12px)',
                      height: 'calc(100% + 12px)',
                    }}
                  />
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full rounded-full object-cover object-center relative"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full flex items-center justify-center text-sm font-bold bg-[#0A2B4A] text-[#F59A1B] relative">
                      {member.initials}
                    </div>
                  )}
                </div>

                <p className="mtk-serif text-[#0A2B4A] text-base leading-tight mb-1">{member.name}</p>
                <p className="text-[#0A2B4A]/45 text-xs uppercase tracking-wider mb-3">{member.role}</p>
                <span className="text-xs font-semibold px-3 py-1 border border-[#F59A1B]/40 text-[#B86F0A] bg-[#F59A1B]/10">
                  {member.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurTeam;
