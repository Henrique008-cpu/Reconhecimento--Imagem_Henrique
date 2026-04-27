"""Exemplo de cálculo de estatísticas básicas em uma lista de números."""


def calcular_estatisticas(numeros: list[float]) -> tuple[float, float, float, float]:
    """Retorna soma, média, maior e menor valor de uma lista de números."""
    if not numeros:
        raise ValueError("A lista de números não pode ser vazia.")

    total = sum(numeros)
    media = total / len(numeros)
    maior_valor = max(numeros)
    menor_valor = min(numeros)

    return total, media, maior_valor, menor_valor


def main() -> None:
    numeros = [23, 7, 45, 2, 67, 12, 89, 34, 56, 11]
    total, media, maior, menor = calcular_estatisticas(numeros)

    print("total:", total)
    print("media:", media)
    print("maior:", maior)
    print("menor:", menor)


if __name__ == "__main__":
    main()
