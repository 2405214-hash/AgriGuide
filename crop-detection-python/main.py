
from fastapi import FastAPI, UploadFile, File, HTTPException
from io import BytesIO
from PIL import Image
import numpy as np
import keras

app = FastAPI(title="AgriGuide Crop Detection Agent")

MODEL_PATH = "models/selected_improved_densenet201.keras"

model = keras.models.load_model(MODEL_PATH, compile=False)

CLASS_NAMES = [
    "Corn Grey Spot",
    "Corn Northern Blight",
    "Corn Rust",
    "Healthy Corn",
    "Rice Brown Spot",
    "Rice Hispa",
    "Rice Leaf Blast",
    "Healthy Rice",
    "Wheat Leaf Rust",
    "Wheat Stem Rust",
    "Wheat Stripe Rust",
    "Healthy Wheat"
]


@app.get("/")
def home():
    return {
        "agent": "Crop Detection Agent",
        "status": "success",
        "message": "Python ML service is running."
    }


@app.post("/predict")
async def predict_crop(image: UploadFile = File(...)):

    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload a valid image."
        )

    try:
        contents = await image.read()

        img = Image.open(BytesIO(contents)).convert("RGB")
        img = img.resize((224, 224))

        image_array = np.array(img, dtype=np.float32)
        image_array = np.expand_dims(image_array, axis=0)

        predictions = model.predict(image_array, verbose=0)[0]

        predicted_index = int(np.argmax(predictions))
        confidence = float(predictions[predicted_index])

        return {
            "agent": "Crop Detection Agent",
            "status": "success",
            "experimental": True,
            "predicted_class": CLASS_NAMES[predicted_index],
            "class_index": predicted_index,
            "confidence": round(confidence * 100, 2),
            "note": "Experimental result. Class mapping and image preprocessing require verification. Not a definitive agricultural diagnosis."
        }

    except Exception as error:
        raise HTTPException(
            status_code=400,
            detail=f"Image prediction failed: {str(error)}"
        )
