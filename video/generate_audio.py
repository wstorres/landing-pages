import asyncio
import json
import os
import edge_tts

SCENES = [
    {
        "id": "cena1",
        "text": "Você comprou seu terreno, mas só tem o contrato de compra e venda sem escritura?",
        "keywords": ["SÓ TEM O CONTRATO?", "SEM ESCRITURA?"],
    },
    {
        "id": "cena2",
        "text": "Muita gente acha que esse papel já garante a propriedade. Mas sem o registro na matrícula, o imóvel ainda continua no nome do antigo dono.",
        "keywords": ["CONTRATO DE GAVETA", "NÃO É ESCRITURA"],
    },
    {
        "id": "cena3",
        "text": "Isso traz riscos sérios. Você não consegue financiar o imóvel pelo banco e encontra dificuldade na hora de vender com segurança.",
        "keywords": ["SEM FINANCIAMENTO", "VENDA TRAVADA"],
    },
    {
        "id": "cena4",
        "text": "Além disso, se o antigo proprietário tiver dívidas, o terreno pode até sofrer bloqueios. E na família, o imóvel fica travado no inventário.",
        "keywords": ["RISCO DE BLOQUEIO", "INVENTÁRIO TRAVADO"],
    },
    {
        "id": "cena5",
        "text": "A boa notícia é que existe solução legal. Dependendo do seu caso, é possível regularizar pela escritura definitiva, adjudicação compulsória ou usucapião.",
        "keywords": ["ESCRITURA", "ADJUDICAÇÃO", "USUCAPIÃO"],
    },
    {
        "id": "cena6",
        "text": "O primeiro passo é analisar os documentos que você já tem e montar a estratégia certa para colocar o terreno no seu nome.",
        "keywords": ["ANÁLISE DOCUMENTAL", "SEGURANÇA JURÍDICA"],
    },
    {
        "id": "cena7",
        "text": "Quer saber qual é o melhor caminho para o seu terreno? Chame a gente no WhatsApp e vamos avaliar o seu caso.",
        "keywords": ["CHAME NO WHATSAPP", "AVALIE SEU CASO"],
    },
]

VOICE = "pt-BR-AntonioNeural"
OUT_DIR = "public/audio"

async def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    metadata = []
    for scene in SCENES:
        mp3_path = os.path.join(OUT_DIR, f"{scene['id']}.mp3")
        communicate = edge_tts.Communicate(scene["text"], VOICE)
        submaker = edge_tts.SubMaker()
        last_end_ms = 0
        captions = []
        with open(mp3_path, "wb") as f:
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    f.write(chunk["data"])
                elif chunk["type"] in ("WordBoundary", "SentenceBoundary"):
                    submaker.feed(chunk)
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
            "audioFile": f"audio/{scene['id']}.mp3",
            "durationSec": round(duration_sec, 2),
            "captions": captions,
        })
        print(f"Generated {mp3_path} ({duration_sec:.2f}s)")

    with open("src/scenes-data.json", "w", encoding="utf-8") as f:
        json.dump(metadata, f, ensure_ascii=False, indent=2)

if __name__ == "__main__":
    os.makedirs("src", exist_ok=True)
    asyncio.run(main())
