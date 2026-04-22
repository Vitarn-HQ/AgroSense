from fastapi import FastAPI
import random

app = FastAPI(title="AgroSense Precision Farming API")

@app.get("/sensor-data")
async def get_sensors():
    return {
        "soil_moisture": round(random.uniform(30.0, 70.0), 2),
        "temperature": round(random.uniform(20.0, 35.0), 2),
        "humidity": round(random.uniform(40.0, 60.0), 2),
        "ph_level": round(random.uniform(6.0, 7.5), 1),
        "predictive_harvest": "92% Yield Confidence",
        "alerts": ["None"] if random.random() > 0.2 else ["Low Moisture in Zone C"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8011)
