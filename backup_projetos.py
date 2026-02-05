import shutil
import os
from pathlib import Path
from datetime import datetime


def backup_com_compressao(origem, destino):
    caminho_origem = Path(origem)
    caminho_destino = Path(destino)

    # Criar pasta de destino se não existir
    caminho_destino.mkdir(parents=True, exist_ok=True)

    # Lista de padrões para ignorar
    ignorar = {'.venv', 'venv', 'env', '__pycache__', '.pytest_cache', '.idea', '.git'}

    print(f"📦 Iniciando backup compactado em: {caminho_destino}\n")

    # Percorre cada pasta de projeto dentro da pasta do PyCharm
    for item in caminho_origem.iterdir():
        if item.is_dir():
            nome_projeto = item.name
            data_str = datetime.now().strftime("%Y%m%d")
            arquivo_zip = caminho_destino / f"{nome_projeto}_{data_str}"

            print(f"Compressing: {nome_projeto}...", end="\r")

            try:
                # Cria o arquivo ZIP ignorando as pastas pesadas
                # shutil.make_archive usa um filtro customizado internamente é complexo,
                # então movemos para uma pasta temporária ou usamos cópia seletiva

                temp_dir = caminho_destino / f"temp_{nome_projeto}"
                shutil.copytree(item, temp_dir, ignore=shutil.ignore_patterns(*ignorar), dirs_exist_ok=True)

                # Compacta a pasta temporária
                shutil.make_archive(str(arquivo_zip), 'zip', temp_dir)

                # Remove a pasta temporária
                shutil.rmtree(temp_dir)

                print(f"✅ {nome_projeto} compactado com sucesso!")

            except Exception as e:
                print(f"❌ Erro ao processar {nome_projeto}: {e}")


# --- CONFIGURAÇÃO ---
# Use caminhos absolutos para garantir que o script funcione de qualquer lugar
pasta_pycharm = "/home/usuario/PycharmProjects"
# Onde o HD externo está montado (confira via lsblk)
pasta_hd_externo = "/media/usuario/meu_hd/backups_compactados"

if __name__ == "__main__":
    backup_com_compressao(pasta_pycharm, pasta_hd_externo)