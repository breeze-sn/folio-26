// projects data (canonical source for project lists)
import ByteMeImg from "./assets/images/ByteMe.svg";
// Temporarily hidden — uncomment this import and the project entry below to restore.
// import RiftImg from "./assets/images/Rift.svg";
import GDGImg from "./assets/images/GDG.svg";
import QuickAirImg from "./assets/images/Quick Air.svg";
// Temporarily hidden — uncomment this import and the project entry below to restore.
// import BallBackImg from "./assets/images/BallBack.svg";
// Temporarily hidden — uncomment this import and the project entry below to restore.
// import OXOImg from "./assets/images/OXO.svg";

const projects = [
  {
    name: 'Atria',
    link: 'https://atriastudio.vercel.app',
    visual: 'atria',
    alt: 'Atria design system studio product preview',
    type: 'Product Design • Design Systems',
    year: '2026',
    tools: 'Components • Design Tokens • UI Systems',
    status: 'In Progress',
  },
  {
    name: 'Seia UI',
    visual: 'seia',
    link: 'https://www.figma.com/community/file/1709622709210532372',
    alt: 'Seia UI component library',
    type: 'Design Systems • UI Design • Component Design',
    year: '2026',
    tools: 'Figma • Auto Layout • Components • Design Tokens',
    status: 'In Progress',
  },
  {
    name: 'ByteMe',
    link: 'https://breeze-sn.github.io/ByteMe/',
    img: ByteMeImg,
    alt: 'ByteMe project cover',
    type: 'Web Design • Frontend Development',
    year: '2026',
    tools: 'HTML • CSS • JavaScript • Figma',
  },
  /*
   * Temporarily hidden: RIFT Design
   * Restore by uncommenting this project entry and its image import above.
  {
    name: 'RIFT Design',
    link: 'https://www.revarift.tech',
    img: RiftImg,
    alt: 'RIFT design showcase',
    type: 'Branding • UI/UX • Product Design',
    year: '2026',
    tools: 'Figma • Illustrator • Photoshop',
  },
  */
  {
    name: 'GDG Community Design & Identity',
    link: 'https://www.behance.net/gallery/238530857/GDGoC-REVA-University-Community-Design-Identity',
    img: GDGImg,
    alt: 'GDG community design project',
    type: 'Brand & Visual Identity • Community Design',
    year: '2025',
    tools: 'Figma • Illustrator • Photoshop',
  },
  {
    name: 'Quick Air',
    link: 'https://www.behance.net/gallery/230187655/Quick-Air',
    img: QuickAirImg,
    alt: 'Quick Air project showcase',
    type: 'UX Research • Product Design',
    year: '2025',
    tools: 'Figma • Photoshop',
  },
  /*
   * Temporarily hidden: BallBack
   * Restore by uncommenting this project entry and its image import above.
  {
    name: 'Ballback',
    link: 'https://github.com/breeze-sn/Ballback',
    img: BallBackImg,
    alt: 'Ballback game project',
    type: 'Game Design • Development',
    year: '2025',
    tools: 'Unity • C# • Figma • Adobe Illustrator',
  },
  */
  /*
   * Temporarily hidden: OXO
   * Restore by uncommenting this project entry and its image import above.
  {
    name: 'OXO',
    link: 'https://oxo.figma.site',
    img: OXOImg,
    alt: 'OXO project showcase',
    type: 'Interactive Design • UI/UX',
    year: '2025',
    tools: 'Figma Make',
  },
  */
];

export default projects;
