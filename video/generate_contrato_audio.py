import asyncio
import json
import os
import subprocess
import edge_tts

SCENES = [
    (
        "cena1",
        "Você comprou um terreno ou casa em São Paulo só com contrato de gaveta? Cuidado: no papel, esse imóvel ainda pode não ser seu.",
    ),
    (
        "cena2",
        "Muita gente paga tudo certinho, recebe a chave, constrói a casa e acredita que já é dona. Mas o contrato particular vale apenas entre você e quem vendeu.",
    ),
    (
        "cena3",
        "Para a lei, dono mesmo é quem tem o nome registrado na matrícula do imóvel, lá no Cartório de Registro de Imóveis.",
    ),
    (
        "cena4",
        "Sem o registro, o antigo dono pode vender o terreno de novo, ou o imóvel pode ser bloqueado por dívidas que nem são suas.",
    ),
    (
        "cena5",
        "A boa notícia é que dá para regularizar essa situação, analisando o histórico do imóvel e buscando o caminho certo para o seu caso.",
    ),
    (
        "cena6",
        "Com o imóvel regularizado no seu nome, você ganha segurança jurídica, valoriza o patrimônio e protege o que construiu.",
    ),
    (
        "cena7",
        "Comprou só com contrato em São Paulo? Fale com a Merito Regulariza e entenda como dar o próximo passo.",
    ),
]

VOICE = "pt-BR-AntonioNeural"
OUT_DIR = os.path.join(os.path.dirname(__file__), "public", "audio")


from mutagen.mp3 import MP3

def get_duration_sec(path: str) -> float:
    return float(MP3(path).info.length)


async def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    durations = {}
    for name, text in SCENES:
        out_path = os.path.join(OUT_DIR, f"{name}.mp3")
        if not (os.path.exists(out_path) and os.path.getsize(out_path) > 1000):
            for attempt in range(5):
                try:
                    communicate = edge_tts.Communicate(text, VOICE, rate="+4%")
                    await communicate.save(out_path)
                    break
                except Exception as exc:
                    if attempt == 4:
                        raise
                    print(f"Retry {name} ({attempt + 1}/5): {exc}")
                    await asyncio.sleep(2 * (attempt + 1))
        dur = get_duration_sec(out_path)
        frames = int(round((dur + 0.35) * 30))
        durations[name] = {"durationSec": round(dur, 3), "frames": frames}
        print(f"{name}: {dur:.3f}s -> {frames} frames")

    meta_path = os.path.join(OUT_DIR, "durations.json")
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump(durations, f, indent=2)


if __name__ == "__main__":
    asyncio.run(main())
