#!/usr/bin/env python
import sys
import json
import os
from PIL import Image
import numpy as np

def main():
    if len(sys.argv) < 3:
        print(json.dumps({'error': 'Usage: predict.py <model_path> <image_path>'}))
        sys.exit(2)

    model_path = sys.argv[1]
    image_path = sys.argv[2]

    # Suppress verbose TensorFlow/Keras logging so stdout stays clean JSON
    os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'
    try:
        import logging
        logging.getLogger('absl').setLevel(logging.ERROR)
    except Exception:
        pass

    # Lazy import tensorflow to keep startup fast when not used
    try:
        import tensorflow as tf
        try:
            tf.get_logger().setLevel('ERROR')
        except Exception:
            pass
    except Exception as e:
        print(json.dumps({'error': f'Failed to import tensorflow: {e}'}))
        sys.exit(3)

    if not os.path.exists(model_path):
        print(json.dumps({'error': f'Model not found at {model_path}'}))
        sys.exit(4)

    try:
        model = tf.keras.models.load_model(model_path)
    except Exception as e:
        print(json.dumps({'error': f'Failed to load model: {e}'}))
        sys.exit(5)

    try:
        img = Image.open(image_path).convert('RGB')
    except Exception as e:
        print(json.dumps({'error': f'Failed to open image: {e}'}))
        sys.exit(6)

    # Default target size -- model may expect different size; update if needed
    target_size = (224, 224)
    try:
        # Try to infer input shape from model
        input_shape = model.input_shape
        if isinstance(input_shape, tuple) and len(input_shape) >= 3 and all(isinstance(x, int) for x in input_shape[-3:]):
            h = input_shape[-3] if input_shape[-3] is not None else target_size[0]
            w = input_shape[-2] if input_shape[-2] is not None else target_size[1]
            target_size = (int(w), int(h))
    except Exception:
        pass

    img = img.resize(target_size)
    arr = np.array(img).astype('float32') / 255.0
    arr = np.expand_dims(arr, 0)

    try:
        preds = model.predict(arr, verbose=0)
    except Exception as e:
        print(json.dumps({'error': f'Model prediction failed: {e}'}))
        sys.exit(7)

    # Interpret output
    out = None
    try:
        if preds.ndim == 2 and preds.shape[1] > 1:
            # softmax multi-class
            idx = int(np.argmax(preds[0]))
            conf = float(np.max(preds[0]))
            out = {
                'disease': f'disease_class_{idx}',
                'confidence': f'{int(conf * 100)}%',
                'severity': 'Medium',
                'description': f'Predicted class index {idx} with confidence {conf:.2f}'
            }
        else:
            # Binary or single value
            val = float(preds.ravel()[0])
            if val >= 0.5:
                disease = 'Diseased (Unknown)'
                severity = 'Medium' if val < 0.8 else 'High'
            else:
                disease = 'Healthy (No Disease)'
                severity = 'None'
            out = {
                'disease': disease,
                'confidence': f'{int(val * 100)}%',
                'severity': severity,
                'description': 'Model returned single-output score.'
            }
    except Exception as e:
        out = {'error': f'Failed to interpret model output: {e}'}

    print(json.dumps(out))

if __name__ == '__main__':
    main()
