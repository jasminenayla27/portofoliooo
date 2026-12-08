import MenuBar from "@/components/MenuBar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ProjectCard, { Project } from "@/components/ProjectCard";

/**
 * GANTI GAMBAR PROYEK: letakkan file di /public/assets/ dengan nama di bawah ini
 * (fly-attack-mockups.png, gojek-watch-mockups.png). Jika belum ada, placeholder tampil otomatis.
 */
const projects: Project[] = [
  {
    id: "fly-attack",
    tabLeft: "Fly Attack !",
    tabRight: "Challenge 1",
    headline: "Creating a memorable experience through a mix of disgust and annoyance",
    description:
      "We've all seen it at almost every street food stall: flies buzzing everywhere. Almost everyone feels grossed out just looking at them, and even more annoyed when they're too fast to catch.",
    sections: [
      { title: "How it Works ?", body: "Tap as many flies as you can within 30 seconds. Every fly you tap adds to your score." },
      { title: "Tech Stack :", body: "SwiftUI & SpriteKit" },
    ],
    mockup: { src: "/assets/fly-attack-mockups.png", label: "Fly Attack! mockups (3 iPhone landscape)", ratio: "4 / 3" },
  },
  {
    id: "gojek-watch",
    tabLeft: "Gojek Watch",
    tabRight: "Tugas Kuliah",
    headline: "Booking a ride in just a few taps, right from your wrist",
    description:
      "When your hands are full or your phone is buried in your bag, opening an app just to book a ride feels like a hassle. This concept brings Gojek's core services to Apple Watch, designed for quick glances and short interactions on a small screen.",
    sections: [
      {
        title: "Key Features:",
        list: [
          "Check your GoPay Coins and open GoRide or GoCar from one home screen",
          "Pick saved places like Home and Office as your destination",
          "Preview the route, fare, and arrival time before ordering",
          "See your driver's details and plate number, then call or chat in one tap",
        ],
      },
      { title: "Tools:", body: "Figma" },
    ],
    link: "https://www.figma.com/proto/3mhUZLZmZG5UibFiVfZwLB?node-id=0-1&t=VJS34Pyd7zoanJFc-6",
    mockup: { src: "/assets/gojek-watch-mockups.png", label: "Gojek Watch mockups (4 Apple Watch)", ratio: "3 / 4" },
  },
];

export default function Home() {
  return (
    <main>
      <MenuBar />
      <Hero />
      <About />
      <section id="projects" className="space-y-16 overflow-x-clip px-4 pb-32 pt-10 sm:px-6 lg:space-y-24 lg:pr-[8%]">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} p={p} flip={i % 2 === 1} />
        ))}
      </section>
    </main>
  );
}
