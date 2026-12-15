import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, describe, vi, beforeEach } from "vitest";
import ChristmasMeaning from "@/components/ChristmasMeaning";

describe("Componente ChristmasMeaning", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("nao deve renderizar nada quando desativado", () => {
    const { container } = render(<ChristmasMeaning enabled={false} />);
    expect(container.firstChild).toBeNull();
  });

  test("deve renderizar o titulo editorial, os 4 pilares e a reflexao inicial de Emanuel", () => {
    render(<ChristmasMeaning enabled={true} />);

    expect(screen.getByText(/Antes das luzes,/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Ele veio habitar entre nós\./i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Manjedoura rústica de madeira com palha/i)
    ).toBeInTheDocument();

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(4);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(tabs[1]).toHaveAttribute("aria-selected", "false");

    expect(
      screen.getByText(/chamado pelo nome de Emanuel, que traduzido é: Deus conosco/i)
    ).toBeInTheDocument();
    expect(screen.getByText("01 / 04")).toBeInTheDocument();
  });

  test("deve alternar o pilar ativo ao clicar em outra aba", () => {
    render(<ChristmasMeaning enabled={true} />);

    const pazTab = screen.getByRole("tab", { name: /Príncipe da Paz/i });
    fireEvent.click(pazTab);

    expect(pazTab).toHaveAttribute("aria-selected", "true");
    expect(
      screen.getByText(/Porque um menino nos nasceu, um filho se nos deu/i)
    ).toBeInTheDocument();
    expect(screen.getByText("03 / 04")).toBeInTheDocument();
  });

  test("deve navegar entre reflexoes pelos botoes anterior e proximo de forma ciclica", () => {
    render(<ChristmasMeaning enabled={true} />);

    const prevBtn = screen.getByRole("button", { name: "Reflexão anterior" });
    const nextBtn = screen.getByRole("button", { name: "Próxima reflexão" });

    // Do primeiro (01) volta para o ultimo (04)
    fireEvent.click(prevBtn);
    expect(screen.getByText("04 / 04")).toBeInTheDocument();
    expect(
      screen.getByText(/E o Verbo se fez carne e habitou entre nós/i)
    ).toBeInTheDocument();

    // Do ultimo (04) avanca para o primeiro (01)
    fireEvent.click(nextBtn);
    expect(screen.getByText("01 / 04")).toBeInTheDocument();
  });

  test("deve suportar navegacao por teclado entre as abas", () => {
    render(<ChristmasMeaning enabled={true} />);

    const tabs = screen.getAllByRole("tab");
    fireEvent.keyDown(tabs[0], { key: "ArrowDown" });
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("02 / 04")).toBeInTheDocument();

    fireEvent.keyDown(tabs[1], { key: "End" });
    expect(tabs[3]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("04 / 04")).toBeInTheDocument();

    fireEvent.keyDown(tabs[3], { key: "Home" });
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("01 / 04")).toBeInTheDocument();
  });

  test("deve rolar suavemente para a secao de cultos ao clicar no link", () => {
    const scheduleEl = document.createElement("div");
    scheduleEl.setAttribute("id", "cultos");
    scheduleEl.getBoundingClientRect = vi.fn().mockReturnValue({ top: 900 });
    document.body.appendChild(scheduleEl);

    render(<ChristmasMeaning enabled={true} />);

    const link = screen.getByRole("link", { name: /Ver horários dos cultos/i });
    fireEvent.click(link);
    expect(window.scrollTo).toHaveBeenCalled();

    document.body.removeChild(scheduleEl);
  });

  test("deve acender as 4 luzes do Natal progressivamente e revelar a mensagem final", () => {
    render(<ChristmasMeaning enabled={true} />);

    expect(screen.getByText("1 de 4 luzes acesas")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Acender luz 2: Luz do Mundo/i }));
    expect(screen.getByText("2 de 4 luzes acesas")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Acender luz 3: Príncipe da Paz/i }));
    expect(screen.getByText("3 de 4 luzes acesas")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Acender luz 4: Verbo feito carne/i }));
    expect(
      screen.getByText("Que a luz de Cristo ilumine a sua casa.")
    ).toBeInTheDocument();
  });

  test("deve renderizar o convite oficial da Cantata de Natal com data, dia e horario", () => {
    render(<ChristmasMeaning enabled={true} />);

    expect(screen.getByText("Cantata de Natal")).toBeInTheDocument();
    expect(screen.getByText("Uma apresentação de Natal")).toBeInTheDocument();
    expect(screen.getByText("25 DEZ")).toBeInTheDocument();
    expect(screen.getByText("SEX")).toBeInTheDocument();
    expect(screen.getByText("18H00")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Ver localização no mapa/i })
    ).toHaveAttribute("href", "#localizacao");
  });

  test("deve alternar os cartoes editoriais da campanha TEMP. DE NATAL", () => {
    render(<ChristmasMeaning enabled={true} />);

    expect(
      screen.getByText(/Deus prometeu que o Messias nasceria em Belém/i)
    ).toBeInTheDocument();
    expect(screen.getByText("01/04")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Próximo cartão da campanha" })
    );
    expect(
      screen.getByText(/O Rei entrou na história numa estrebaria/i)
    ).toBeInTheDocument();
    expect(screen.getByText("02/04")).toBeInTheDocument();
  });
});
