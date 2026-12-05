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
  it("builds every section from live elements over the vector flow background", () => {
    const { container } = mount(<Podcast />);
    // No section is a flat screenshot: backgrounds are inline SVG shapes.
    expect(container.querySelector("[class*='ak-reference']")).toBeNull();
    const sections = Array.from(container.querySelectorAll("main > section"));
    for (const section of sections) {
      expect(section.querySelector(":scope > svg.ak-flow-bg path")).not.toBeNull();
      expect(section.querySelector("h1, h2")).not.toBeNull();
    }
    // Illustrations are separate pieces from the art kit.
    const art = Array.from(container.querySelectorAll("img.ak-art")).map((img) => img.getAttribute("src"));
    expect(art).toEqual(
      expect.arrayContaining([
        "/akedah/art/hosts-hero.webp",
        "/akedah/art/tv.svg",
        "/akedah/art/calendar.svg",
        "/akedah/art/clip-duo.svg",
        "/akedah/art/hosts-words.webp",
        "/akedah/art/icon-stopwatch.svg",
        "/akedah/art/backstage.webp",
        "/akedah/art/hosts-sponsors.webp",
        "/akedah/art/hosts-contact.webp",
      ]),
    );
  });

  it("shows a brown header pill with the logo and the site's sections", () => {
    mount(<Podcast />);
    const banner = screen.getByRole("banner");
    expect(within(banner).getByRole("img", { name: "Akedah Podcast" })).toHaveAttribute("src", "/akedah/art/logo-cream.webp");
    const nav = within(banner).getByRole("navigation", { name: "Navegação do podcast" });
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
    fireEvent.click(screen.getByRole("button", { name: "Reproduzir episódio com Daniel Silva" }));
    expect(screen.getByTitle("Akedah Podcast — episódio com Daniel Silva")).toHaveAttribute(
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
    expect(screen.getByTitle("Akedah Podcast — episódio com Daniel Silva")).toBeInTheDocument();
  });

  it("lets visitors move forward and backward through the agenda", () => {
    const { container } = mount(<Podcast />);
    const agenda = within(container.querySelector("#calendario") as HTMLElement);
    expect(agenda.getByRole("heading", { name: "Daniel Silva" })).toBeInTheDocument();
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
