#!/usr/bin/env python3

"""
Servicio FastAPI que expone todos los modelos IA open source
- Ollama (neural-chat)
- llama.cpp
- Whisper
- Stable Diffusion

Todo integrado con Manus Tríade Ω
"""

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
import requests
import json
import subprocess
import os
from typing import Optional
import logging

# Configuración
OLLAMA_URL = "http://localhost:11434"
LLAMA_SERVER_URL = "http://localhost:8000"
WHISPER_MODEL = "base"

# Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Manus IA Services API",
    description="API unificada para todos los servicios IA open source",
    version="1.0.0"
)

# ============================================================================
# OLLAMA - LLM Local
# ============================================================================

@app.get("/api/ai/ollama/chat")
async def ollama_chat(messages: list = None, model: str = "neural-chat"):
    """
    Chat con Ollama (neural-chat)
    """
    try:
        response = requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={
                "model": model,
                "messages": messages,
                "stream": False
            },
            timeout=300
        )
        
        if response.status_code == 200:
            return response.json()
        else:
            raise HTTPException(status_code=response.status_code, detail="Error en Ollama")
    except Exception as e:
        logger.error(f"Error en ollama_chat: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/ai/ollama/models")
async def ollama_models():
    """
    Listar modelos disponibles en Ollama
    """
    try:
        response = requests.get(f"{OLLAMA_URL}/api/tags")
        if response.status_code == 200:
            return response.json()
        else:
            raise HTTPException(status_code=response.status_code, detail="Error obteniendo modelos")
    except Exception as e:
        logger.error(f"Error en ollama_models: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/ai/ollama/generate")
async def ollama_generate(prompt: str = None, model: str = "neural-chat"):
    """
    Generar texto con Ollama
    """
    try:
        response = requests.post(
            f"{OLLAMA_URL}/api/generate",
            json={
                "model": model,
                "prompt": prompt,
                "stream": False
            },
            timeout=300
        )
        
        if response.status_code == 200:
            return response.json()
        else:
            raise HTTPException(status_code=response.status_code, detail="Error generando texto")
    except Exception as e:
        logger.error(f"Error en ollama_generate: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================================
# WHISPER - Transcripción de Audio
# ============================================================================

@app.post("/api/ai/whisper/transcribe")
async def whisper_transcribe(file: UploadFile = File(...), language: Optional[str] = None):
    """
    Transcribir audio con Whisper
    """
    try:
        # Guardar archivo temporal
        temp_path = f"/tmp/{file.filename}"
        with open(temp_path, "wb") as f:
            content = await file.read()
            f.write(content)
        
        # Ejecutar Whisper
        cmd = ["whisper", temp_path, "--model", WHISPER_MODEL, "--output_format", "json"]
        if language:
            cmd.extend(["--language", language])
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
        
        if result.returncode == 0:
            # Leer resultado JSON
            json_path = temp_path.replace(os.path.splitext(temp_path)[1], ".json")
            with open(json_path, "r") as f:
                transcription = json.load(f)
            
            # Limpiar archivos temporales
            os.remove(temp_path)
            os.remove(json_path)
            
            return {
                "success": True,
                "text": transcription.get("text", ""),
                "language": transcription.get("language", ""),
                "segments": transcription.get("segments", [])
            }
        else:
            raise HTTPException(status_code=500, detail=f"Whisper error: {result.stderr}")
    
    except Exception as e:
        logger.error(f"Error en whisper_transcribe: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================================
# Stable Diffusion - Generación de Imágenes
# ============================================================================

@app.post("/api/ai/diffusion/generate")
async def diffusion_generate(prompt: str, num_inference_steps: int = 50, guidance_scale: float = 7.5):
    """
    Generar imagen con Stable Diffusion
    """
    try:
        from diffusers import StableDiffusionPipeline
        import torch
        
        # Usar CPU si no hay GPU disponible
        device = "cuda" if torch.cuda.is_available() else "cpu"
        
        # Cargar modelo
        pipe = StableDiffusionPipeline.from_pretrained(
            "runwayml/stable-diffusion-v1-5",
            torch_dtype=torch.float32 if device == "cpu" else torch.float16
        )
        pipe = pipe.to(device)
        
        # Generar imagen
        with torch.no_grad():
            image = pipe(
                prompt,
                num_inference_steps=num_inference_steps,
                guidance_scale=guidance_scale
            ).images[0]
        
        # Guardar imagen
        image_path = f"/tmp/generated_{hash(prompt)}.png"
        image.save(image_path)
        
        return {
            "success": True,
            "prompt": prompt,
            "image_path": image_path,
            "device": device
        }
    
    except Exception as e:
        logger.error(f"Error en diffusion_generate: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


# ============================================================================
# Health Check
# ============================================================================

@app.get("/api/ai/health")
async def health_check():
    """
    Verificar estado de todos los servicios
    """
    status = {
        "ollama": "unknown",
        "whisper": "unknown",
        "diffusion": "unknown",
        "timestamp": str(__import__('datetime').datetime.now())
    }
    
    # Verificar Ollama
    try:
        response = requests.get(f"{OLLAMA_URL}/api/tags", timeout=5)
        status["ollama"] = "online" if response.status_code == 200 else "offline"
    except:
        status["ollama"] = "offline"
    
    # Verificar Whisper
    try:
        result = subprocess.run(["which", "whisper"], capture_output=True)
        status["whisper"] = "installed" if result.returncode == 0 else "not installed"
    except:
        status["whisper"] = "error"
    
    # Verificar Diffusion
    try:
        import diffusers
        status["diffusion"] = "installed"
    except:
        status["diffusion"] = "not installed"
    
    return status


# ============================================================================
# Info
# ============================================================================

@app.get("/api/ai/info")
async def info():
    """
    Información sobre los servicios disponibles
    """
    return {
        "name": "Manus IA Services API",
        "version": "1.0.0",
        "services": {
            "ollama": {
                "description": "LLM local con neural-chat",
                "endpoints": [
                    "/api/ai/ollama/chat",
                    "/api/ai/ollama/generate",
                    "/api/ai/ollama/models"
                ]
            },
            "whisper": {
                "description": "Transcripción de audio",
                "endpoints": ["/api/ai/whisper/transcribe"]
            },
            "diffusion": {
                "description": "Generación de imágenes",
                "endpoints": ["/api/ai/diffusion/generate"]
            }
        },
        "health": "/api/ai/health"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001, log_level="info")
