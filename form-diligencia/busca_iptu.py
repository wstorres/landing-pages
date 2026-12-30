import csv, re, sys

# uso: python busca_iptu.py IPTU_2026.csv 07820000295
arquivo, sql = sys.argv[1], re.sub(r"\D", "", sys.argv[2])[:10]
try:
    open(arquivo, encoding="utf-8-sig").read(100000)
    cod = "utf-8-sig"
except UnicodeDecodeError:
    cod = "latin-1"

with open(arquivo, encoding=cod, errors="replace", newline="") as f:
    leitor = csv.reader(f, delimiter=";")
    colunas = next(leitor)
    col = next((i for i, c in enumerate(colunas) if "CONTRIBUINTE" in c.upper() and ("NUMERO" in c.upper() or "NÚMERO" in c.upper())), 0)
    achou = False
    for linha in leitor:
        if len(linha) > col and re.sub(r"\D", "", linha[col]).startswith(sql):
            achou = True
            print("-" * 50)
            for nome, valor in zip(colunas, linha):
                print(f"{nome}: {valor}")
    if not achou:
        print("SQL não encontrado. Colunas do arquivo:", colunas)
