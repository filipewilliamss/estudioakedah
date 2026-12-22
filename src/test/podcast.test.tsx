import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, within, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Podcast from "@/pages/Podcast";
import PodcastSponsors from "@/pages/PodcastSponsors";
import PodcastContact from "@/pages/PodcastContact";
import PodcastAbout from "@/pages/PodcastAbout";
import { interviews } from "@/data/podcast-agenda";
import { pendingSponsors, sponsorsData, sponsorStrip } from "@/data/podcast-sponsors";
import { liveNow, nextInterview, weekLabel } from "@/components/podcast/schedule";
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
  vi.useRealTimers();
});

// Monday 14/12/2026, 10h in Brasília: before the week's first interview.
const MONDAY = new Date("2026-12-14T10:00:00-03:00");

describe("Podcast system", () => {
  it("builds every home section as its own sheet with live elements and a heading", () => {
    const { container } = mount(<Podcast />);
    const sections = Array.from(container.querySelectorAll("main > section"));
    for (const section of sections) {
      expect(section.className).toMatch(/ak-tone-(cream|paper|sand|peach|studio|brown)/);
      expect(section.querySelector(":scope > .ak-decos svg")).not.toBeNull();
      expect(section.querySelector("h1, h2")).not.toBeNull();
    }
    const tones = sections.map((s) => s.className.match(/ak-tone-\w+/)?.[0]);
    tones.slice(1).forEach((tone, i) => expect(tone).not.toBe(tones[i]));
  });

  it("has no decorative ribbon left anywhere", () => {
    const pages: [ReactElement, string][] = [
      [<Podcast />, "/podcast"],
      [<PodcastAbout />, "/podcast/sobre"],
      [<PodcastSponsors />, "/podcast/patrocinadores"],
      [<PodcastContact />, "/podcast/contato"],
    ];
    for (const [ui, path] of pages) {
      const { container, unmount } = mount(ui, path);
      expect(container.querySelector(".ak-rib-back, .ak-rib-rim, [data-draw]")).toBeNull();
      const alts = Array.from(container.querySelectorAll("img.ak-art")).map((img) => img.getAttribute("alt") ?? "");
      for (const alt of alts) expect(alt).not.toMatch(/apresentadora|apresentadores|fita/i);
      unmount();
    }
  });

  it("puts the logo on the page corner and the sections in a pinned pill", () => {
    mount(<Podcast />);
    const banner = screen.getByRole("banner");
    const home = within(banner).getByRole("link", { name: "Akedah Podcast — início" });
    expect(home).toHaveAttribute("href", "/podcast");
    expect(home.closest(".ak-pill")).toBeNull();
    const nav = within(banner).getByRole("navigation", { name: "Navegação do podcast" });
    expect(nav.closest(".ak-pill")).not.toBeNull();
    expect(within(nav).getAllByRole("link").map((a) => a.textContent)).toEqual([
      "Ao vivo",
      "Agenda",
      "Cortes",
      "Nossa história",
      "Patrocinadores",
      "Contato",
    ]);
    expect(within(nav).getByRole("link", { name: "Agenda" })).toHaveAttribute("href", "#agenda");
  });

  it("points section links back to the home page from inner pages", () => {
    mount(<PodcastAbout />, "/podcast/sobre");
    const nav = screen.getByRole("navigation", { name: "Navegação do podcast" });
    expect(within(nav).getByRole("link", { name: "Ao vivo" })).toHaveAttribute("href", "/podcast#ao-vivo");
    expect(within(nav).getByRole("link", { name: "Nossa história" })).toHaveAttribute("aria-current", "page");
  });
});

describe("Schedule", () => {
  it("keeps exactly four interviews: two this week and two next week", () => {
    expect(interviews).toHaveLength(4);
    const now = MONDAY.getTime();
    expect(interviews.map((item) => weekLabel(item, now))).toEqual([
      "Esta semana",
      "Esta semana",
      "Próxima semana",
      "Próxima semana",
    ]);
  });

  it("is live only during an interview's slot", () => {
    expect(liveNow(MONDAY.getTime())).toBeUndefined();
    expect(nextInterview(MONDAY.getTime())).toBe(interviews[0]);
    const during = new Date(interviews[0].start).getTime() + 30 * 60_000;
    expect(liveNow(during)).toBe(interviews[0]);
  });
});

describe("Akedah Podcast home", () => {
  it("opens with the welcome, the four doors and the sections in order", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(MONDAY);
    const { container } = mount(<Podcast />);
    expect(Array.from(container.querySelectorAll("main > section")).map((s) => s.id)).toEqual([
      "inicio",
      "ao-vivo",
      "agenda",
      "cortes",
      "bastidores",
      "patrocinadores",
      "comece",
      "contato",
    ]);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Seja bem.vindo ao Akedah Podcast/);
    const hero = within(container.querySelector("#inicio") as HTMLElement);
    expect(hero.getByText("O lugar onde vozes vencedoras se conectam.")).toBeInTheDocument();
    // The badge says the podcast streams here and leads to the player.
    const badge = screen.getByRole("link", { name: /Ao vivo aqui no site/ });
    expect(badge).toHaveAttribute("href", "#ao-vivo");
    expect(badge).toHaveTextContent("Próxima: terça, 15/12, às 19h");
    // The four doors.
    const doors = within(container.querySelector("#comece") as HTMLElement);
    expect(doors.getByRole("heading", { name: interviews[0].guest })).toBeInTheDocument();
    expect(doors.getByText("Terça, 15/12")).toBeInTheDocument();
    expect(doors.getByRole("link", { name: /Conhecer nossa história/ })).toHaveAttribute("href", "/podcast/sobre");
    expect(doors.getByRole("link", { name: /Quero ser convidado/ })).toHaveAttribute("href", "/podcast/contato#seja-convidado");
    expect(doors.getByRole("link", { name: /Seja um patrocinador/ })).toHaveAttribute(
      "href",
      "/podcast/patrocinadores#seja-patrocinador",
    );
  });

  it("turns the hero through four boards every 4 seconds, and by the dots", () => {
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
    vi.setSystemTime(MONDAY);
    const { container } = mount(<Podcast />);
    const hero = container.querySelector("#inicio") as HTMLElement;
    const boards = Array.from(hero.querySelectorAll(".ak-slide"));
    expect(boards).toHaveLength(4);
    const current = () => boards.find((b) => !b.hasAttribute("aria-hidden"))?.getAttribute("aria-label");
    expect(current()).toBe("1 de 4: Boas-vindas");
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(current()).toBe("2 de 4: Assista ao vivo");
    expect(within(hero).getByText(`Próxima entrevista: ${interviews[0].guest}.`)).toBeInTheDocument();
    fireEvent.click(within(hero).getByRole("button", { name: "Mostrar destaque 4: Seja um patrocinador" }));
    expect(current()).toBe("4 de 4: Seja um patrocinador");
    expect(within(hero).getByRole("heading", { name: /Divulgue sua marca no Akedah Podcast/ })).toBeInTheDocument();
    expect(within(hero).getByRole("link", { name: /Seja um patrocinador/ })).toHaveAttribute(
      "href",
      "/podcast/patrocinadores#seja-patrocinador",
    );
    // Paused, it stays put.
    fireEvent.click(within(hero).getByRole("button", { name: "Pausar a troca automática dos destaques" }));
    act(() => {
      vi.advanceTimersByTime(12000);
    });
    expect(current()).toBe("4 de 4: Seja um patrocinador");
  });

  it("keeps turning under the mouse, and the side arrows go both ways", () => {
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
    vi.setSystemTime(MONDAY);
    const { container } = mount(<Podcast />);
    const hero = container.querySelector("#inicio") as HTMLElement;
    const current = () => hero.querySelector(".ak-slide:not([aria-hidden])")?.getAttribute("aria-label")?.charAt(0);
    const arrows = hero.querySelector(".ak-slider-arrows") as HTMLElement;
    const moveMouse = () => {
      const event = new Event("pointermove", { bubbles: true });
      Object.assign(event, { pointerType: "mouse" });
      fireEvent(hero, event);
    };
    expect(arrows).not.toHaveAttribute("data-shown");
    moveMouse();
    expect(arrows).toHaveAttribute("data-shown");
    act(() => {
      vi.advanceTimersByTime(3900);
    });
    // The mouse rested: the arrows are gone, and the turn kept its own time.
    expect(arrows).not.toHaveAttribute("data-shown");
    expect(current()).toBe("1");
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(current()).toBe("2");
    fireEvent.click(within(hero).getByRole("button", { name: "Próximo destaque" }));
    expect(current()).toBe("3");
    fireEvent.click(within(hero).getByRole("button", { name: "Destaque anterior" }));
    fireEvent.click(within(hero).getByRole("button", { name: "Destaque anterior" }));
    fireEvent.click(within(hero).getByRole("button", { name: "Destaque anterior" }));
    expect(current()).toBe("4");
  });

  it("plays the latest episode inside the print and closes it", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(MONDAY);
    const { container } = mount(<Podcast />);
    expect(container.querySelector("iframe")).toBeNull();
    // The screen shows a frame of the recording, not the old designed thumbnail.
    expect(container.querySelector(".ak-print-poster img")).toHaveAttribute("src", "https://i.ytimg.com/vi/nAcTWvqdc-E/maxres3.jpg");
    fireEvent.click(screen.getByRole("button", { name: "Assistir ao último episódio, com Letícia Silva" }));
    expect(screen.getByTitle("Podcast Akedah #161 · Ao vivo")).toHaveAttribute("src", expect.stringContaining("/embed/nAcTWvqdc-E"));
    expect(container.querySelector(".ak-print--player iframe")).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Fechar vídeo" }));
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("switches the player to the channel's live stream during an interview", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(new Date(interviews[0].start).getTime() + 10 * 60_000));
    mount(<Podcast />);
    expect(screen.getByRole("link", { name: /Ao vivo agora/ })).toHaveAttribute("href", "#ao-vivo");
    fireEvent.click(screen.getByRole("button", { name: `Assistir ao vivo com ${interviews[0].guest}` }));
    expect(screen.getByTitle(`Akedah Podcast ao vivo com ${interviews[0].guest}`)).toHaveAttribute(
      "src",
      expect.stringContaining("/embed/live_stream?channel=UCUwYejOm94ZB3CT29yGY67g"),
    );
  });

  it("shows the channel numbers and the sponsor strip next to the player", () => {
    // A fixed clock: during a real live the player swaps the guest card for the stream.
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(MONDAY);
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { container } = mount(<Podcast />);
    const stats = within(screen.getByRole("group", { name: "Números do canal no YouTube" }));
    expect(stats.getByLabelText("446")).toBeInTheDocument();
    expect(stats.getByText("inscritos no canal")).toBeInTheDocument();
    expect(stats.getByRole("link", { name: "Inscrever-se" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@PodcastAkedah?sub_confirmation=1",
    );
    expect(fetchSpy).not.toHaveBeenCalled();
    const tv = within(container.querySelector("#ao-vivo") as HTMLElement);
    // Beside the player: the episode's guest with her description.
    expect(tv.getByText("Neste episódio")).toBeInTheDocument();
    expect(tv.getByRole("img", { name: "Foto de Letícia Silva" })).toHaveAttribute("src", "/akedah/photos/leticia-silva.webp");
    expect(tv.getByRole("link", { name: /Conhecer a convidada/ })).toHaveAttribute("href", "https://www.youtube.com/@umageeknaweb");
    expect(tv.getByText("Patrocinadores:")).toBeInTheDocument();
    const strip = tv.getByRole("list", { name: "Patrocinadores da transmissão" });
    expect(within(strip).getAllByRole("img").map((img) => img.getAttribute("alt"))).toEqual(sponsorStrip.map((s) => s.name));
    expect(tv.getByRole("button", { name: "Pausar a faixa de patrocinadores" })).toBeInTheDocument();
  });

  it("shows the four interviews two at a time, this week's pair first", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(MONDAY);
    const { container } = mount(<Podcast />);
    const agenda = within(container.querySelector("#agenda") as HTMLElement);
    expect(agenda.getAllByRole("listitem")).toHaveLength(2);
    expect(agenda.getByRole("button", { name: "Esta semana" })).toHaveAttribute("aria-pressed", "true");
    expect(agenda.getByRole("heading", { name: interviews[0].guest })).toBeInTheDocument();
    expect(agenda.getByText("Terça, 15/12, às 19h")).toBeInTheDocument();
    expect(agenda.getByText(interviews[0].topic)).toBeInTheDocument();
    expect(agenda.queryByText(/2027/)).toBeNull();
    // Next week's pair comes in (by hand here; on its own after a few seconds).
    fireEvent.click(agenda.getByRole("button", { name: "Próxima semana" }));
    expect(await agenda.findByRole("heading", { name: interviews[2].guest })).toBeInTheDocument();
    expect(agenda.getByRole("img", { name: `Foto de ${interviews[3].guest}` })).toBeInTheDocument();
    expect(agenda.getAllByRole("listitem")).toHaveLength(2);
    expect(agenda.getByRole("button", { name: "Pausar a troca automática da agenda" })).toBeInTheDocument();
  });

  it("puts the two special segments on one board, each with its own way in", () => {
    const { container } = mount(<Podcast />);
    const duo = within(container.querySelector("#cortes") as HTMLElement);
    expect(duo.getByRole("heading", { level: 3, name: "Em poucas palavras" })).toBeInTheDocument();
    expect(duo.getByText("Perguntas rápidas, respostas sem filtro e bom humor.")).toBeInTheDocument();
    expect(duo.getByRole("link", { name: /Assistir ao quadro/ })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@PodcastAkedah/search?query=em%20poucas%20palavras",
    );
    expect(duo.getByRole("heading", { level: 3, name: "Cortes do canal" })).toBeInTheDocument();
    expect(duo.getByRole("link", { name: /Ver os cortes/ })).toHaveAttribute("href", "https://www.youtube.com/@PodcastAkedah");
    expect(duo.getByRole("img", { name: /cronômetro.*tesoura/ })).toBeInTheDocument();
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
  it("gives every sponsor its own brown board, with a way to its site or profile", () => {
    const { container } = mount(<PodcastSponsors />, "/podcast/patrocinadores");
    const sections = Array.from(container.querySelectorAll("main > section"));
    for (const section of sections) expect(section).toHaveClass("ak-tone-brown");
    expect(sections.map((s) => s.id)).toEqual([
      "vitrine",
      "apoio",
      ...sponsorsData.map((s) => `marca-${s.id}`),
      "cupons",
      "seja-patrocinador",
    ]);
    for (const sponsor of sponsorsData) {
      const board = within(screen.getByRole("article", { name: sponsor.name }));
      expect(board.getByText(sponsor.about)).toBeInTheDocument();
      const ways = [sponsor.site, sponsor.social].filter((link) => link !== undefined);
      expect(ways.length).toBeGreaterThan(0);
      for (const way of ways) expect(board.getByRole("link", { name: new RegExp(way.label) })).toHaveAttribute("href", way.url);
    }
    // The founder's photo appears where the sponsor sent one.
    const akedah = within(screen.getByRole("article", { name: "Estúdio Akedah" }));
    expect(akedah.getByRole("img", { name: "Foto de Daniel Silva" })).toBeInTheDocument();
    // A sponsor without texts yet shows its logo in the strip, without a link to a missing board.
    const apoio = within(container.querySelector("#apoio") as HTMLElement);
    for (const sponsor of pendingSponsors) {
      const logo = apoio.getByRole("img", { name: sponsor.name });
      expect(logo.closest("a")).toBeNull();
    }
  });

  it("lists the coupons one per line and copies the code when pressed", async () => {
    mount(<PodcastSponsors />, "/podcast/patrocinadores");
    const list = within(screen.getByRole("list", { name: "Cupons dos patrocinadores" }));
    expect(list.getAllByRole("listitem")).toHaveLength(sponsorsData.filter((s) => s.coupon).length);
    // The links to each brand live on its own board, not here.
    expect(list.queryByRole("link")).toBeNull();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    fireEvent.click(list.getByRole("button", { name: "Copiar o cupom AKEDAHCAR, FE-CAR Motors" }));
    expect(writeText).toHaveBeenCalledWith("AKEDAHCAR");
    expect(await list.findByText("Cupom AKEDAHCAR copiado")).toBeInTheDocument();
  });

  it("provides labeled contact fields, field-level errors and an honest e-mail handoff", () => {
    mount(<Podcast />);
    expect(screen.getByRole("heading", { name: "Vamos conversar?" })).toBeInTheDocument();
    const form = within(screen.getByRole("form", { name: "Contato por e-mail" }));
    expect(form.getByLabelText("Nome")).toBeRequired();
    expect(form.getByLabelText("E-mail")).toHaveAttribute("type", "email");
    expect(form.getByLabelText("Assunto")).toBeRequired();
    expect(form.getByLabelText("Mensagem")).toBeRequired();
    expect(form.getByText("Abre seu aplicativo de e-mail para concluir o envio.")).toBeInTheDocument();
    expect(form.getByRole("link", { name: "Prefere conversar pelo WhatsApp?" })).toHaveAttribute("href", "https://wa.me/551124360787");
    fireEvent.click(form.getByRole("button", { name: /Enviar mensagem/ }));
    expect(form.getByLabelText("Nome")).toHaveAttribute("aria-invalid", "true");
    expect(form.getByText("Escreva seu nome.")).toBeInTheDocument();
    fireEvent.change(form.getByLabelText("E-mail"), { target: { value: "sem-arroba" } });
    fireEvent.click(form.getByRole("button", { name: /Enviar mensagem/ }));
    expect(form.getByText(/Confira o e-mail/)).toBeInTheDocument();
  });

  it("opens the contact page on the channels, then the guest form and the studio", () => {
    const { container } = mount(<PodcastContact />, "/podcast/contato");
    expect(Array.from(container.querySelectorAll("main > section")).map((s) => s.id)).toEqual(["redes", "seja-convidado", "estudio"]);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Siga o Akedah Podcast");
    const gear = within(screen.getByRole("list", { name: "Equipamentos do estúdio" }));
    expect(gear.getAllByRole("listitem")).toHaveLength(3);
    const channels = within(screen.getByRole("list", { name: "Redes do Akedah Podcast" }));
    expect(channels.getAllByRole("link").map((a) => a.textContent)).toEqual([
      expect.stringContaining("YouTube"),
      expect.stringContaining("Instagram"),
      expect.stringContaining("Spotify"),
      expect.stringContaining("WhatsApp"),
    ]);
  });

  it("qualifies future guests and hands the application to WhatsApp", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    mount(<PodcastContact />, "/podcast/contato");
    const form = within(screen.getByRole("form", { name: "Inscrição para ser convidado" }));
    fireEvent.click(form.getByRole("button", { name: /Enviar inscrição/ }));
    expect(form.getByText("Escreva seu WhatsApp com DDD.")).toBeInTheDocument();
    expect(open).not.toHaveBeenCalled();
    fireEvent.change(form.getByLabelText("Nome"), { target: { value: "Ana Souza" } });
    fireEvent.change(form.getByLabelText("WhatsApp com DDD"), { target: { value: "(11) 98888-7777" } });
    fireEvent.change(form.getByLabelText("O que você faz"), { target: { value: "Confeitaria" } });
    fireEvent.change(form.getByLabelText("Que história você quer contar?"), { target: { value: "Como abri minha loja." } });
    fireEvent.click(form.getByRole("button", { name: /Enviar inscrição/ }));
    expect(open).toHaveBeenCalledWith(expect.stringContaining("https://wa.me/551124360787?text="), "_blank", "noopener");
    expect(decodeURIComponent(String(open.mock.calls[0][0]))).toContain("Nome: Ana Souza");
  });

  it("retains the story, infrastructure, timeline and a real photo of the host", () => {
    mount(<PodcastAbout />, "/podcast/sobre");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Nossa história.");
    expect(screen.getByRole("heading", { name: "Estrutura do podcast." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "O primeiro episódio" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Daniel Silva, apresentador do Akedah Podcast" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Conhecer Daniel/ })).toHaveAttribute("href", "/daniel-silva");
  });
});
