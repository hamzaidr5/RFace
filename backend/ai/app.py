from flask import Flask, request, jsonify
from flask_cors import CORS
import face_recognition
import numpy as np
import cv2
import json
import os
import base64

app = Flask(__name__)
CORS(app)

# Chemins absolus
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE_DIR = os.path.normpath(os.path.join(BASE_DIR, '../../database'))
IMAGES_DIR = os.path.join(DATABASE_DIR, 'images')
STUDENTS_FILE = os.path.join(DATABASE_DIR, 'students.json')

# Cache global pour les visages connus
KNOWN_ENCODINGS = []
KNOWN_IDS = []
STUDENTS_DATA = []

def load_known_faces():
    global KNOWN_ENCODINGS, KNOWN_IDS, STUDENTS_DATA
    KNOWN_ENCODINGS = []
    KNOWN_IDS = []
    
    print(f"DEBUG: Chargement depuis {STUDENTS_FILE}")
    if not os.path.exists(STUDENTS_FILE):
        print(f"ERREUR: {STUDENTS_FILE} inexistant")
        return

    with open(STUDENTS_FILE, 'r') as f:
        STUDENTS_DATA = json.load(f)
    
    for student in STUDENTS_DATA:
        img_path = os.path.join(IMAGES_DIR, student['image_file'])
        if os.path.exists(img_path):
            print(f"DEBUG: Encodage de {student['image_file']}...")
            image = face_recognition.load_image_file(img_path)
            encodings = face_recognition.face_encodings(image)
            if encodings:
                KNOWN_ENCODINGS.append(encodings[0])
                KNOWN_IDS.append(student['id'])
                print(f"DEBUG: {student['name']} chargé.")
            else:
                print(f"ATTENTION: Aucun visage trouvé dans {student['image_file']}")
        else:
            print(f"ERREUR: Image introuvable à {img_path}")
    
    print(f"LOG: {len(KNOWN_ENCODINGS)} visages chargés en mémoire.")

@app.route('/identify', methods=['POST'])
def identify():
    data = request.json
    if 'image' not in data:
        return jsonify({"error": "No image provided"}), 400

    try:
        # Décoder l'image
        image_data = data['image'].split(',')[1]
        image_bytes = base64.b64decode(image_data)
        nparr = np.frombuffer(image_bytes, np.uint8)
        frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)

        # Détecter visages webcam
        face_locations = face_recognition.face_locations(rgb_frame)
        unknown_encodings = face_recognition.face_encodings(rgb_frame, face_locations)

        results = []
        debug_msg = "Aucun visage détecté par la webcam."

        if len(unknown_encodings) > 0:
            debug_msg = f"{len(unknown_encodings)} visage(s) détecté(s), mais pas de match en base."
            for unknown_encoding in unknown_encodings:
                if len(KNOWN_ENCODINGS) > 0:
                    # Plus la distance est petite, plus les visages se ressemblent (0.6 est le standard)
                    tolerance = 0.6 
                    matches = face_recognition.compare_faces(KNOWN_ENCODINGS, unknown_encoding, tolerance=tolerance)
                    face_distances = face_recognition.face_distance(KNOWN_ENCODINGS, unknown_encoding)
                    
                    min_distance = np.min(face_distances)
                    print(f"DEBUG: Distance minimale trouvée : {min_distance:.4f} (Seuil : {tolerance})")

                    if True in matches:
                        best_match_index = np.argmin(face_distances)
                        student_id = KNOWN_IDS[best_match_index]
                        student_info = next((s for s in STUDENTS_DATA if s['id'] == student_id), None)
                        results.append(student_info)
                    else:
                        debug_msg = f"Visage détecté (Distance: {min_distance:.2f}), mais ne correspond pas assez."
        
        print(f"SCAN: {len(unknown_encodings)} visages vus, {len(results)} reconnus.")
        
        return jsonify({
            "matches": results,
            "debug": {
                "webcam_faces": len(unknown_encodings),
                "db_faces": len(KNOWN_ENCODINGS),
                "message": debug_msg if not results else "Succès"
            }
        })
    except Exception as e:
        print(f"CRASH: {str(e)}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    load_known_faces()
    app.run(host='0.0.0.0', port=5001, debug=True)
