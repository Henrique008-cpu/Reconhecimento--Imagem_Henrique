"""Função para verificar se um número é primo."""

def eh_primo(n):
    """Retorna True se n for primo, caso contrário False."""
    if not isinstance(n, int):
        return False
    if n <= 1:
        return False
    if n <= 3:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False

    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

if __name__ == "__main__":
    numeros_teste = [0, 1, 2, 3, 4, 5, 16, 17, 18, 19, 20, 97, 100]
    for numero in numeros_teste:
        print(f"{numero}: {'primo' if eh_primo(numero) else 'não primo'}")
