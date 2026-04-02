import kagglehub
import os
import json

def ingest_all_datasets():
    print("--- [RESTORED] STARTING RESEARCH DATA INGESTION ---")
    datasets = {
        "KNOWLEDGE_BASE": "dnkumars/industrial-equipment-monitoring-dataset",
        "SENSOR_STATE": "zara2099/agent-based-digital-twin-bearing-fault-dataset",
        "SPATIAL_CONTEXT": "biplabkumarsarkar/scannetdataset",
        "BENCHMARK": "algozee/rag-agentic-ai-dataset-2026"
    }

    manifest = {}
    for key, slug in datasets.items():
        print(f"[{key}] Downloading: {slug}...")
        path = kagglehub.dataset_download(slug)
        manifest[key] = path

    # Create data directory if not exists
    os.makedirs('backend/data', exist_ok=True)
    with open('backend/data/dataset_manifest.json', 'w') as f:
        json.dump(manifest, f, indent=4)
    print("--- INGESTION COMPLETE: MANIFEST GENERATED ---")

if __name__ == "__main__":
    ingest_all_datasets()
