"""Programa de cálculo de total de compra com imposto e desconto."""


def obter_float(mensagem: str) -> float:
    """Lê um valor numérico do usuário e converte para float."""
    while True:
        texto = input(mensagem).strip().replace(",", ".")
        try:
            return float(texto)
        except ValueError:
            print("Por favor, digite um número válido.")


def main() -> None:
    cliente = input("Qual é seu nome? ").strip()

    qtd1 = int(input("Quantidade do item 1: "))
    item1 = obter_float("Preço do item 1: ")

    qtd2 = int(input("Quantidade do item 2: "))
    item2 = obter_float("Preço do item 2: ")

    qtd3 = int(input("Quantidade do item 3: "))
    item3 = obter_float("Preço do item 3: ")

    total_item1 = qtd1 * item1
    total_item2 = qtd2 * item2
    total_item3 = qtd3 * item3

    subtotal = total_item1 + total_item2 + total_item3
    imposto = subtotal * 0.10

    desconto_cupom = obter_float("Você tem um cupom de desconto? (Digite o percentual ou 0): ")
    desconto = subtotal * (desconto_cupom / 100)

    total = subtotal + imposto - desconto

    linha = "=" * 31
    separador = "-" * 31

    print(linha)
    print(f" Cliente: {cliente}")
    print(linha)
    print(f" Item 1:        R$ {total_item1:.2f}")
    print(f" Item 2:        R$ {total_item2:.2f}")
    print(f" Item 3:        R$ {total_item3:.2f}")
    print(separador)
    print(f" Subtotal:      R$ {subtotal:.2f}")
    print(f" Imposto (10%): R$ {imposto:.2f}")

    if desconto_cupom > 0:
        print(f" Desconto ({desconto_cupom:.0f}%): -R$ {desconto:.2f}")

    print(linha)
    print(f" TOTAL:         R$ {total:.2f}")
    print(linha)


if __name__ == "__main__":
    main()
