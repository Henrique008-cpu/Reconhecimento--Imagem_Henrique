# Explica��o do c�digo `num_primos.py`

Este arquivo explica o c�digo Python linha a linha para a fun��o `eh_primo(n)` que verifica se um n�mero � primo.

```python
"""Fun��o para verificar se um n�mero � primo."""
```
- Coment�rio de documenta��o do m�dulo (docstring).
- Explica, de forma geral, o objetivo do arquivo.

```python
def eh_primo(n):
```
- Define a fun��o `eh_primo` que recebe um par�metro `n`.
- `n` � o n�mero que ser� verificado se � primo.

```python
    """Retorna True se n for primo, caso contr�rio False."""
```
- Docstring da fun��o.
- Descreve o que a fun��o deve retornar.

```python
    if not isinstance(n, int):
        return False
```
- Verifica se `n` � um inteiro.
- Se n�o for inteiro, retorna `False`, porque primos s�o definidos apenas para inteiros positivos.

```python
    if n <= 1:
        return False
```
- N�meros menores ou iguais a 1 n�o s�o primos.
- Retorna `False` para 0, 1 e valores negativos.

```python
    if n <= 3:
        return True
```
- Retorna `True` para 2 e 3.
- Eles s�o primos e n�o precisam de outras verifica��es.

```python
    if n % 2 == 0 or n % 3 == 0:
        return False
```
- Elimina rapidamente n�meros pares maiores que 2.
- Tamb�m elimina n�meros divis�veis por 3 maiores que 3.
- Essa verifica��o reduz o n�mero de testes posteriores.

```python
    i = 5
```
- Inicia o divisor de teste em 5.
- A partir daqui o c�digo testa apenas candidatos do tipo `6k - 1` e `6k + 1`.

```python
    while i * i <= n:
```
- Continua os testes enquanto `i` for menor ou igual � raiz quadrada de `n`.
- Se nenhum divisor for encontrado at� a raiz quadrada, `n` � primo.

```python
        if n % i == 0 or n % (i + 2) == 0:
            return False
```
- Verifica se `n` � divis�vel por `i` ou por `i + 2`.
- Essa sequ�ncia cobre todos os poss�veis divisores primos al�m de 2 e 3.

```python
        i += 6
```
- Avan�a o teste para o pr�ximo par de candidatos.
- Mant�m `i` em 5, 11, 17, 23, ... e `i + 2` em 7, 13, 19, 25, ...

```python
    return True
```
- Se nenhum divisor for encontrado, `n` � primo.
- Retorna `True`.

```python
if __name__ == "__main__":
```
- Bloco que s� � executado quando o arquivo � executado diretamente.
- N�o roda se o m�dulo for importado por outro script.

```python
    numeros_teste = [0, 1, 2, 3, 4, 5, 16, 17, 18, 19, 20, 97, 100]
```
- Define uma lista de n�meros usados para testar a fun��o.
- Inclui exemplos de n�meros primos e n�o primos.

```python
    for numero in numeros_teste:
        print(f"{numero}: {'primo' if eh_primo(numero) else 'n�o primo'}")
```
- Itera sobre cada n�mero da lista.
- Chama `eh_primo(numero)` e imprime o resultado formatado.
- Mostra se cada n�mero � primo ou n�o.
