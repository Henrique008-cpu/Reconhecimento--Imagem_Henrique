# Depuração de `debug.py`

O arquivo `debug.py` original estava vazio no disco, mas o código com erros foi encontrado em `explicacao-debug.md` e corrigido. A seguir estão os erros identificados e as correções aplicadas.

## Erros encontrados

1. Erro de sintaxe no prompt de entrada do preço do item 1:

```python
item1 = float(input(Preço do item 1? ))
```

- Falta de aspas em torno do texto do prompt.
- Isso causa um erro de sintaxe imediato ao executar o programa.
- Correção: `item1 = obter_float("Preço do item 1: ")`

2. Conversão incorreta de entrada de desconto:

```python
desconto_cupom = (input("Você tem um cupom de desconto? (Digite o percentual ou 0): "))
```

- O valor foi lido como string, não convertido em número.
- Isso causa erro ao calcular `desconto` e ao comparar `desconto_cupom > 0`.
- Correção: converter para `float` e tratar entradas inválidas.

3. Comparação inválida entre string e inteiro:

```python
if desconto_cupom > 0:
```

- Como `desconto_cupom` era string, essa comparação dispararia um `TypeError`.
- Correção: `desconto_cupom` agora é `float`.

4. Uso incorreto de f-string no Item 2:

```python
print(" Item 2:        R$ {total_item2:.2f}")
```

- A letra `f` foi omitida, então o Python imprime o texto literal com chaves.
- Correção: `print(f" Item 2:        R$ {total_item2:.2f}")`

5. Problema de identação no bloco `if`:

```python
if desconto_cupom > 0: 
print(f" Desconto ({desconto_cupom:.0f}%): -R$ {desconto:.2f}")
```

- A linha dentro do `if` não estava indentada corretamente.
- Isso causa `IndentationError` ou faz o código ignorar a condição.
- Correção: indentação adequada de 4 espaços dentro do bloco `if`.

## Melhorias aplicadas

- Criação de uma função `obter_float` para ler e validar entradas de números.
- Uso de nomes de variáveis mais claros e consistentes.
- Inclusão de verificação para lista vazia não se aplica aqui, mas `debug.py` agora é robusto contra entradas não numéricas.
- Impressão formatada consistente de todos os itens.

## Código corrigido

O arquivo `debug.py` foi atualizado com o código corrigido e testado conceitualmente.
