import asyncio
import json
import os
import edge_tts

SCENES = [
    {
        "id": "u1",
        "text": "Você mora no imóvel há anos, cuida dele como dono, mas ainda não tem escritura no seu nome?",
        "keywords": ["MORA HÁ ANOS?", "SEM ESCRITURA?"],
    },
    {
        "id": "u2",
        "text": "Conheça seus direitos. A lei brasileira prevê a usucapião justamente para transformar a posse contínua e pacífica em propriedade registrada.",
        "keywords": ["CONHEÇA SEUS DIREITOS", "USUCAPIÃO"],
    },
    {
        "id": "u3",
        "text": "Para ter direito, é preciso comprovar o tempo de posse exigido por lei, sem oposição do antigo proprietário e agindo como dono.",
        "keywords": ["POSSE CONTÍNUA", "SEM OPOSIÇÃO"],
    },
    {
        "id": "u4",
        "text": "Existem modalidades diferentes, como a usucapião urbana, extraordinária, ordinária e familiar. Cada caso tem um prazo específico na lei.",
        "keywords": ["URBANA", "ORDINÁRIA", "EXTRAORDINÁRIA"],
    },
    {
        "id": "u5",
        "text": "Você pode comprovar sua posse com contas de água e luz, carnês de IPTU, contratos, fotos antigas, planta e declarações de vizinhos.",
        "keywords": ["CONTAS E IPTU", "PLANTA E PROVAS"],
    },
    {
        "id": "u6",
        "text": "Com o dossiê técnico bem montado, é possível dar entrada no cartório ou na Justiça para colocar a matrícula no seu nome.",
        "keywords": ["DOSSIÊ DE POSSE", "MATRÍCULA NO SEU NOME"],
    },
    {
        "id": "u7",
        "text": "Quer saber se você já tem direito à usucapião? Chame a gente no WhatsApp e vamos avaliar o seu caso.",
        "keywords": ["CHAME NO WHATSAPP", "AVALIE SEU CASO"],
    },
]

VOICE = "pt-BR-AntonioNeural"
OUT_DIR = "public/audio-usucapiao"

async def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    metadata = []
    for scene in SCENES:
        mp3_path = os.path.join(OUT_DIR, f"{scene['id']}.mp3")
        communicate = edge_tts.Communicate(scene["text"], VOICE)
        last_end_ms = 0
        captions = []
        with open(mp3_path, "wb") as f:
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    f.write(chunk["data"])
                elif chunk["type"] in ("WordBoundary", "SentenceBoundary"):
                    offset_ms = chunk["offset"] / 10000
                    dur_ms = chunk["duration"] / 10000
                    end_ms = offset_ms + dur_ms
                    if end_ms > last_end_ms:
                        last_end_ms = end_ms
                    captions.append({
                        "text": chunk["text"],
                        "startMs": round(offset_ms),
                        "endMs": round(end_ms),
                    })
        duration_sec = max(3.5, (last_end_ms / 1000.0) + 0.6)
        metadata.append({
            "id": scene["id"],
            "text": scene["text"],
            "keywords": scene["keywords"],
            "audioFile": f"audio-usucapiao/{scene['id']}.mp3",
            "durationSec": round(duration_sec, 2),
            "captions": captions,
        })
        print(f"Generated {mp3_path} ({duration_sec:.2f}s)")

    with open("src/scenes-usucapiao.json", "w", encoding="utf-8") as f:
        json.dump(metadata, f, ensure_ascii=False, indent=2)

if __name__ == "__main__":
    os.makedirs("src", exist_ok=True)
    asyncio.run(main())
