import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Podcast from "@/pages/Podcast";
import PodcastSponsors from "@/pages/PodcastSponsors";
import PodcastContact from "@/pages/PodcastContact";
import PodcastAbout from "@/pages/PodcastAbout";
import type { ReactElement } from "react";

function mount(ui: ReactElement, path = "/podcast") {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>
    </HelmetProvider>,
  );
}
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Illustrated system: real elements, not pictures with hotspots", () => {
  it("builds every section as its own sheet with live elements and vector shapes", () => {
    const { container } = mount(<Podcast />);
    expect(container.querySelector("[class*='ak-reference']")).toBeNull();
    const sections = Array.from(container.querySelectorAll("main > section"));
    for (const section of sections) {
      // A beige sheet tone, its own vector shapes behind the content, and a real heading.
      expect(section.className).toMatch(/ak-tone-(cream|paper|sand|peach)/);
      expect(section.querySelector(":scope > .ak-decos svg")).not.toBeNull();
      expect(section.querySelector("h1, h2")).not.toBeNull();
    }
    // Neighbouring sections never share a tone, so each one reads as its own block.
    const tones = sections.map((s) => s.className.match(/ak-tone-\w+/)?.[0]);
    tones.slice(1).forEach((tone, i) => expect(tone).not.toBe(tones[i]));
    // Illustrations are separate pieces from the art kit.
    const art = Array.from(container.querySelectorAll("img.ak-art")).map((img) => img.getAttribute("src"));
    expect(art).toEqual(
      expect.arrayContaining([
        "/akedah/art/hosts-hero.webp",
        "/akedah/art/tv.svg",
        "/akedah/art/calendar.svg",
        "/akedah/art/hosts-words.webp",
        "/akedah/art/icon-stopwatch.svg",
        "/akedah/art/backstage.webp",
        "/akedah/art/hosts-sponsors.webp",
        "/akedah/art/hosts-contact.webp",
      ]),
    );
  });

  it("presents a single host in every illustration", () => {
    const pages: [ReactElement, string][] = [
      [<Podcast />, "/podcast"],
      [<PodcastAbout />, "/podcast/sobre"],
      [<PodcastSponsors />, "/podcast/patrocinadores"],
      [<PodcastContact />, "/podcast/contato"],
    ];
    for (const [ui, path] of pages) {
      const { container, unmount } = mount(ui, path);
      const alts = Array.from(container.querySelectorAll("img.ak-art")).map((img) => img.getAttribute("alt") ?? "");
      for (const alt of alts) expect(alt).not.toMatch(/apresentadora|apresentadores/i);
      unmount();
    }
  });

  it("puts the logo on the page corner and the sections in a pinned pill", () => {
    mount(<Podcast />);
    const banner = screen.getByRole("banner");
    const home = within(banner).getByRole("link", { name: "Akedah Podcast — início" });
    expect(home).toHaveAttribute("href", "/podcast");
    expect(home.closest(".ak-pill")).toBeNull();
    expect(within(home).getByRole("img", { name: "Akedah Podcast" })).toHaveAttribute("src", "/akedah/art/logo-brown.webp");
    const nav = within(banner).getByRole("navigation", { name: "Navegação do podcast" });
    expect(nav.closest(".ak-pill")).not.toBeNull();
    expect(within(nav).getAllByRole("link").map((a) => a.textContent)).toEqual([
      "Ao vivo",
      "Agenda",
      "Cortes",
      "Bastidores",
      "Nossa história",
      "Patrocinadores",
      "Contato",
    ]);
    expect(within(nav).getByRole("link", { name: "Agenda" })).toHaveAttribute("href", "#calendario");
  });

  it("points section links back to the home page from inner pages", () => {
    mount(<PodcastAbout />, "/podcast/sobre");
    const nav = screen.getByRole("navigation", { name: "Navegação do podcast" });
    expect(within(nav).getByRole("link", { name: "Ao vivo" })).toHaveAttribute("href", "/podcast#destaque");
    expect(within(nav).getByRole("link", { name: "Nossa história" })).toHaveAttribute("aria-current", "page");
  });
});

describe("Akedah Podcast home", () => {
  it("keeps the established section sequence and destinations", () => {
    const { container } = mount(<Podcast />);
    expect(Array.from(container.querySelectorAll("main > section")).map((s) => s.id)).toEqual([
      "hero",
      "destaque",
      "calendario",
      "cortes",
      "em-poucas-palavras",
      "bastidores",
      "patrocinadores",
      "contato",
    ]);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Boas conversas. Novas perspectivas.");
    expect(screen.getByRole("link", { name: /Ver bastidores no YouTube/ })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@EstudioAkedah",
    );
    expect(screen.getByRole("link", { name: /Conhecer patrocinadores/ })).toHaveAttribute("href", "/podcast/patrocinadores");
    expect(screen.getByRole("link", { name: /Ver agenda/ })).toHaveAttribute("href", "#calendario");
  });

  it("plays the episode inside the illustrated television and closes it", () => {
    const { container } = mount(<Podcast />);
    expect(container.querySelector("iframe")).toBeNull();
    // The screen shows a real photo from the recording, not an illustration.
    expect(container.querySelector(".ak-tv-poster img")).toHaveAttribute("src", expect.stringContaining("i.ytimg.com/vi/"));
    fireEvent.click(screen.getByRole("button", { name: "Reproduzir episódio com Letícia Silva" }));
    expect(screen.getByTitle("Podcast Akedah #161 · Ao vivo")).toHaveAttribute(
      "src",
      expect.stringContaining("/embed/nAcTWvqdc-E"),
    );
    expect(container.querySelector(".ak-tv-screen iframe")).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Fechar episódio" }));
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("starts the episode from the hero's watch button", () => {
    mount(<Podcast />);
    fireEvent.click(screen.getByRole("link", { name: /Assistir ao vivo/ }));
    expect(screen.getByTitle("Podcast Akedah #161 · Ao vivo")).toBeInTheDocument();
  });

  it("shows the guest's real photo and the channel numbers under the TV", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { container } = mount(<Podcast />);
    const guest = within(container.querySelector(".ak-guest") as HTMLElement);
    expect(guest.getByRole("img", { name: "Foto de Letícia Silva" })).toHaveAttribute("src", "/akedah/photos/leticia-silva.webp");
    const stats = within(screen.getByLabelText("Números do canal no YouTube"));
    expect(stats.getByLabelText("446")).toBeInTheDocument();
    expect(stats.getByText("inscritos no canal")).toBeInTheDocument();
    expect(stats.getByLabelText("20")).toBeInTheDocument();
    expect(stats.getByText("curtidas no episódio")).toBeInTheDocument();
    expect(stats.getByRole("link", { name: "Inscrever-se" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@PodcastAkedah?sub_confirmation=1",
    );
    // Without an API key nothing is requested: the snapshot is shown.
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("shows real cuts from the channel as thumbnail cards", () => {
    const { container } = mount(<Podcast />);
    const cuts = within(container.querySelector("#cortes") as HTMLElement);
    const card = cuts.getByRole("link", { name: "Assistir no YouTube: Em poucas palavras com Paulo Dias" });
    expect(card).toHaveAttribute("href", "https://www.youtube.com/watch?v=QOE1teMp1yk");
    expect(card.querySelector("img")).toHaveAttribute("src", "https://i.ytimg.com/vi/QOE1teMp1yk/maxresdefault.jpg");
    expect(cuts.getAllByRole("link", { name: /^Assistir no YouTube: Em poucas palavras/ })).toHaveLength(3);
  });

  it("lets visitors move forward and backward through the agenda", () => {
    const { container } = mount(<Podcast />);
    const agenda = within(container.querySelector("#calendario") as HTMLElement);
    expect(agenda.getByRole("heading", { name: "Daniel Silva" })).toBeInTheDocument();
    expect(agenda.getByRole("img", { name: "Foto de Camila Vasconcelos" })).toHaveAttribute(
      "src",
      expect.stringContaining("images.unsplash.com"),
    );
    expect(agenda.getByText("1 / 4")).toBeInTheDocument();
    fireEvent.click(agenda.getByRole("button", { name: "Próximos convidados" }));
    expect(agenda.getByRole("heading", { name: "Mariana Bittencourt" })).toBeInTheDocument();
    fireEvent.click(agenda.getByRole("button", { name: "Convidados anteriores" }));
    expect(agenda.getByRole("heading", { name: "Daniel Silva" })).toBeInTheDocument();
    fireEvent.click(agenda.getByRole("button", { name: "Convidados anteriores" }));
    expect(agenda.getByText("4 / 4")).toBeInTheDocument();
  });

  it("opens the menu and closes it with Escape", () => {
    mount(<Podcast />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menu" }));
    expect(screen.getByRole("button", { name: "Fechar menu" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Menu do podcast" })).toBeVisible();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Inner pages", () => {
  it("selects an existing sponsor and preserves its external destination", () => {
    mount(<PodcastSponsors />, "/podcast/patrocinadores");
    fireEvent.click(screen.getByRole("button", { name: "FE-CAR Multimarcas" }));
    expect(screen.getByRole("heading", { name: "FE-CAR Multimarcas" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "FE-CAR Multimarcas" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Conhecer a marca" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/fecarmultimarcas",
    );
  });

  it("provides labeled contact fields, field-level errors and an honest email handoff", () => {
    mount(<PodcastContact />, "/podcast/contato");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Vamos conversar?");
    expect(screen.getByLabelText("Nome")).toBeRequired();
    expect(screen.getByLabelText("E-mail")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Assunto")).toBeRequired();
    expect(screen.getByLabelText("Mensagem")).toBeRequired();
    expect(screen.getByText("Abre seu aplicativo de e-mail para concluir o envio.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Prefere conversar pelo WhatsApp?" })).toHaveAttribute(
      "href",
      "https://wa.me/5511991076096",
    );
    fireEvent.click(screen.getByRole("button", { name: /Enviar mensagem/ }));
    expect(screen.getByLabelText("Nome")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Escreva seu nome.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "sem-arroba" } });
    fireEvent.click(screen.getByRole("button", { name: /Enviar mensagem/ }));
    expect(screen.getByText(/Confira o e-mail/)).toBeInTheDocument();
  });

  it("retains the story, infrastructure, timeline and host content", () => {
    mount(<PodcastAbout />, "/podcast/sobre");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Nossa história.");
    expect(screen.getByRole("heading", { name: "Estrutura do podcast." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "O primeiro episódio" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Conhecer Daniel/ })).toHaveAttribute("href", "/daniel-silva");
  });
});
