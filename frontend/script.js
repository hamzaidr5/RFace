const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const captureBtn = document.getElementById('capture-btn');
const resultContainer = document.getElementById('result-container');
const errorContainer = document.getElementById('error-container');

// Elements d'info
const elName = document.getElementById('student-name');
const elId = document.getElementById('student-id');
const elMajor = document.getElementById('student-major');
const elYear = document.getElementById('student-year');
const elGpa = document.getElementById('student-gpa');

// Backend URL
const API_URL = 'http://localhost:5001/identify';

// Démarrer la webcam
async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
    } catch (err) {
        console.error("Erreur d'accès à la caméra:", err);
        alert("Impossible d'accéder à la webcam. Veuillez vérifier les permissions.");
    }
}

// Convertir le canvas en image base64
function captureImage() {
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.8);
}

// Envoyer l'image au serveur
async function identifyStudent(imageBase64) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ image: imageBase64 })
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Erreur API:", error);
        return null;
    }
}

// Gestionnaire d'événement
captureBtn.addEventListener('click', async () => {
    // UI Feedback
    captureBtn.disabled = true;
    captureBtn.textContent = "Analyse en cours...";
    resultContainer.classList.add('hidden');
    errorContainer.classList.add('hidden');

    const image = captureImage();
    const result = await identifyStudent(image);

    captureBtn.disabled = false;
    captureBtn.textContent = "📸 Scanner le visage";

    if (result) {
        if (result.matches && result.matches.length > 0) {
            const student = result.matches[0];
            // Afficher les infos
            elName.textContent = student.name;
            elId.textContent = student.id;
            elMajor.textContent = student.info.major;
            elYear.textContent = student.info.year;
            elGpa.textContent = student.info.gpa;

            resultContainer.classList.remove('hidden');
        } else {
            // Pas de match ou pas de visage détecté
            const debugMsg = result.debug ? result.debug.message : "Aucun visage détecté ou étudiant inconnu.";
            document.getElementById('error-message').textContent = debugMsg;
            errorContainer.classList.remove('hidden');
        }
    } else {
        // Erreur de connexion (result est null)
        document.getElementById('error-message').textContent = "Erreur de connexion au serveur d'IA. Vérifiez que le terminal 'app.py' est bien lancé.";
        errorContainer.classList.remove('hidden');
    }
});

// Init
startCamera();
