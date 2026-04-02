from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from .rag_engine import DigitalTwinRAG
from .multi_agent import MultiAgentOrchestrator
from .causal_reasoning import CausalSimEngine

app = FastAPI(title="Elite Spatial-RAG Digital Twin Research Prototype")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

rag_engine = DigitalTwinRAG()
agent_orchestrator = MultiAgentOrchestrator()
causal_engine = CausalSimEngine()

class QueryRequest(BaseModel):
    query: str
    spatial_focus: str

class DebateRequest(BaseModel):
    query: str
    spatial_focus: str
    proposed_response: str

@app.get("/")
async def root():
    return {"message": "Spatially-Grounded RAG Backend / Tier-1 Research Platform Active"}

@app.post("/query")
async def process_spatial_query(request: QueryRequest):
    context = rag_engine.get_spatial_context(request.spatial_focus)
    response = rag_engine.generate_grounded_response(request.query, context)
    return {
        "synthesized_response": response["text"],
        "retrieved_docs": response["sources"],
        "spatial_metadata": context
    }

@app.post("/debate")
async def debate_and_verify(request: DebateRequest):
    # Integrating new EUQ (Epistemic Uncertainty) logic here during restoration
    result = agent_orchestrator.debate_and_reach_consensus(
        request.query, 
        request.proposed_response
    )
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
