from datetime import datetime, timezone

async def simulate_inference(scan_id: str) -> Dict[str, Any]:
    """
    Simulates clinical AI inference for medical imaging.
    """
    # Simulate processing latency (0.8s to 2.5s)
    latency = random.uniform(0.8, 2.5)
    await asyncio.sleep(latency)
    
    # Simulate diagnostic results
    conditions = ["Normal", "Pneumonia", "Tuberculosis", "Effusion", "Cardiomegaly"]
    confidence = random.uniform(0.85, 0.99)
    result = random.choice(conditions)
    
    return {
        "scan_id": scan_id,
        "latency_sec": round(latency, 2),
        "diagnosis": result,
        "confidence": round(confidence, 4),
        "status": "COMPLETED",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "node_location": "ISLAMABAD_PK_01",
        "model_version": "v2.4-alpha"
    }

def get_system_telemetry() -> Dict[str, Any]:
    """
    Returns simulated system health metrics.
    """
    return {
        "node_id": "ISB_PK_01",
        "cpu_load": f"{random.randint(10, 45)}%",
        "gpu_utilization": f"{random.randint(40, 85)}%",
        "memory_usage": f"{random.randint(2, 8)}GB",
        "active_models": ["CHEST_XRAY_V2", "NEURO_MRI_ALPHA", "KIDNEY_CT_BETA"],
        "net_status": "STABLE",
        "inference_nodes": 4,
        "last_sync": datetime.now(timezone.utc).isoformat()
    }
