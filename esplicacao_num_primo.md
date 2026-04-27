# Explicação do código `num_primos.py`

Este arquivo explica o código Python linha a linha para a função `eh_primo(n)` que verifica se um número é primo.

```python
"""Função para verificar se um número é primo."""
```
- Comentário de documentação do módulo (docstring).
- Explica, de forma geral, o objetivo do arquivo.

```python
def eh_primo(n):
```
- Define a função `eh_primo` que recebe um parâmetro `n`.
- `n` é o número que será verificado se é primo.

```python
    """Retorna True se n for primo, caso contrário False."""
```
- Docstring da função.
- Descreve o que a função deve retornar.

```python
    if not isinstance(n, int):
        return False
```
- Verifica se `n` é um inteiro.
- Se não for inteiro, retorna `False`, porque primos são definidos apenas para inteiros positivos.

```python
    if n <= 1:
        return False
```
- Números menores ou iguais a 1 não são primos.
- Retorna `False` para 0, 1 e valores negativos.

```python
    if n <= 3:
        return True
```
- Retorna `True` para 2 e 3.
- Eles são primos e não precisam de outras verificações.

```python
    if n % 2 == 0 or n % 3 == 0:
        return False
```
- Elimina rapidamente números pares maiores que 2.
- Também elimina números divisíveis por 3 maiores que 3.
- Essa verificação reduz o número de testes posteriores.

```python
    i = 5
```
- Inicia o divisor de teste em 5.
- A partir daqui o código testa apenas candidatos do tipo `6k - 1` e `6k + 1`.

```python
    while i * i <= n:
```
- Continua os testes enquanto `i` for menor ou igual à raiz quadrada de `n`.
- Se nenhum divisor for encontrado até a raiz quadrada, `n` é primo.

```python
        if n % i == 0 or n % (i + 2) == 0:
            return False
```
- Verifica se `n` é divisível por `i` ou por `i + 2`.
- Essa sequência cobre todos os possíveis divisores primos além de 2 e 3.

```python
        i += 6
```
- Avança o teste para o próximo par de candidatos.
- Mantém `i` em 5, 11, 17, 23, ... e `i + 2` em 7, 13, 19, 25, ...

```python
    return True
```
- Se nenhum divisor for encontrado, `n` é primo.
- Retorna `True`.

```python
if __name__ == "__main__":
```
- Bloco que só é executado quando o arquivo é executado diretamente.
- Não roda se o módulo for importado por outro script.

```python
    numeros_teste = [0, 1, 2, 3, 4, 5, 16, 17, 18, 19, 20, 97, 100]
```
- Define uma lista de números usados para testar a função.
- Inclui exemplos de números primos e não primos.

```python
    for numero in numeros_teste:
        print(f"{numero}: {'primo' if eh_primo(numero) else 'não primo'}")
```
- Itera sobre cada número da lista.
- Chama `eh_primo(numero)` e imprime o resultado formatado.
- Mostra se cada número é primo ou não.
