import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Etudiant, Enseignant
import base64
from django.core.files.base import ContentFile

@csrf_exempt
def ajouter_etudiant(request):
    if request.method != "POST":
        return JsonResponse({"message": "Méthode non autorisée"}, status=405)

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"message": "JSON invalide"}, status=400)

    # Liste des champs obligatoires
    champs = [
        "nom", "prenom", "email", "date_naissance",
        "lieu_naissance", "niveau_etude", "classe",
        "telephone", "photo"
    ]

    # Vérification des champs manquants
    for champ in champs:
        if champ not in data or data[champ] in ["", None]:
            return JsonResponse({"message": f"Le champ '{champ}' est manquant."}, status=400)

    # Vérification email unique
    if Etudiant.objects.filter(email=data["email"]).exists():
        return JsonResponse({"message": "Email déjà enregistré."}, status=400)

    try:
        # Création sécurisée (on passe chaque champ un par un)
        etu = Etudiant.objects.create(
            nom=data["nom"],
            prenom=data["prenom"],
            email=data["email"],
            date_naissance=data["date_naissance"],
            lieu_naissance=data["lieu_naissance"],
            niveau_etude=data["niveau_etude"],
            classe=data["classe"],
            telephone=data["telephone"],
            photo=data["photo"]  # Base64 OK car TextField
        )

    except Exception as e:
        return JsonResponse({"message": f"Erreur interne : {str(e)}"}, status=500)

    return JsonResponse({
        "message": "Étudiant ajouté avec succès",
        "id": etu.id,
        "etudiant": {
            "id": etu.id,
            "nom": etu.nom,
            "prenom": etu.prenom,
            "email": etu.email,
            "photo": etu.photo
        }
    }, status=201)

@csrf_exempt
def modifier_etudiant(request, etudiant_id):
    if request.method == "PUT":
        data = json.loads(request.body)

        try:
            etudiant = Etudiant.objects.get(id=etudiant_id)
        except Etudiant.DoesNotExist:
            return JsonResponse({"message": "Étudiant introuvable"}, status=404)

        # Mise à jour des champs seulement s'ils existent dans la requête
        etudiant.nom = data.get("nom", etudiant.nom)
        etudiant.prenom = data.get("prenom", etudiant.prenom)
        etudiant.date_naissance = data.get("date_naissance", etudiant.date_naissance)
        etudiant.niveau_etude = data.get("niveau_etude", etudiant.niveau_etude)
        etudiant.classe = data.get("classe", etudiant.classe)
        etudiant.lieu_naissance = data.get("lieu_naissance", etudiant.lieu_naissance)
        etudiant.telephone = data.get("telephone", etudiant.telephone)
        etudiant.email = data.get("email", etudiant.email)
        etudiant.save()

        return JsonResponse({"message": "Étudiant modifié avec succès"}, status=200)

    return JsonResponse({"message": "Méthode non autorisée"}, status=405)

@csrf_exempt
def supprimer_etudiant(request, etudiant_id):
    if request.method == "DELETE":

        try:
            etudiant = Etudiant.objects.get(id=etudiant_id)
        except Etudiant.DoesNotExist:
            return JsonResponse({"message": "Étudiant introuvable"}, status=404)

        etudiant.delete()
        return JsonResponse({"message": "Étudiant supprimé avec succès"}, status=200)

    return JsonResponse({"message": "Méthode non autorisée"}, status=405)

@csrf_exempt
def lister_etudiants(request):
    if request.method == "GET":
        etudiants = Etudiant.objects.all()

        data = []

        for etudiant in etudiants:
            data.append({
                "id": etudiant.id,
                "nom": etudiant.nom,
                "prenom": etudiant.prenom,
                "date_naissance": str(etudiant.date_naissance),
                "niveau_etude": etudiant.niveau_etude,
                "classe": etudiant.classe,
                "lieu_naissance": etudiant.lieu_naissance,
                "telephone": etudiant.telephone,
                "email": etudiant.email,
                "photo": etudiant.photo,
            })

        return JsonResponse(data, safe=False, status=200)

    return JsonResponse({"message": "Méthode non autorisée"}, status=405)

@csrf_exempt
def chercher_etudiant(request, etudiant_id):
    if request.method == "GET":
        try:
            etudiant = Etudiant.objects.get(id=etudiant_id)
        except Etudiant.DoesNotExist:
            return JsonResponse({"message": "Étudiant introuvable"}, status=404)

        data = {
            "id": etudiant.id,
            "nom": etudiant.nom,
            "prenom": etudiant.prenom,
            "date_naissance": str(etudiant.date_naissance),
            "niveau_etude": etudiant.niveau_etude,
            "classe": etudiant.classe,
            "lieu_naissance": etudiant.lieu_naissance,
            "telephone": etudiant.telephone,
            "email": etudiant.email,
            "photo": etudiant.photo,
        }

        return JsonResponse(data, status=200)

    return JsonResponse({"message": "Méthode non autorisée"}, status=405)

@csrf_exempt
def ajouter_enseignant(request):
    if request.method != "POST":
        return JsonResponse({"message": "Méthode non autorisée"}, status=405)

    try:
        data = json.loads(request.body)

        champs = ["nom", "prenom", "date_naissance", "lieu_naissance",
                  "matiere", "telephone", "email", "photo"]

        # Vérification des champs
        for champ in champs[:-1]:  # photo peut être vide
            if champ not in data or data[champ] == "":
                return JsonResponse({"message": f"Le champ {champ} est manquant."}, status=400)

        # Vérification email unique
        if Enseignant.objects.filter(email=data["email"]).exists():
            return JsonResponse({"message": "Email déjà enregistré."}, status=400)

        # Création de l'objet
        enseignant = Enseignant.objects.create(
            nom=data['nom'],
            prenom=data['prenom'],
            date_naissance=data['date_naissance'],
            lieu_naissance=data['lieu_naissance'],
            matiere=data['matiere'],
            telephone=data['telephone'],
            email=data['email'],
            photo=data['photo'],  # Base64 OK car TextField
        )

        return JsonResponse({
            "message": "Enseignant ajouté",
            "id": enseignant.id,
            "enseignant": {
                "id": enseignant.id,
                "nom": enseignant.nom,
                "prenom": enseignant.prenom,
                "email": enseignant.email
            }
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse({"message": "JSON invalide"}, status=400)
    except Exception as e:
        return JsonResponse({"message": f"Erreur serveur: {str(e)}"}, status=500)

@csrf_exempt
def supprimer_enseignant(request, enseignant_id):
    if request.method == "DELETE":

        try:
            enseignant = Enseignant.objects.get(id=enseignant_id)
        except Enseignant.DoesNotExist:
            return JsonResponse({"message": "Enseignant introuvable"}, status=404)

        enseignant.delete()
        return JsonResponse({"message": "Enseignant supprimé avec succès"}, status=200)

    return JsonResponse({"message": "Méthode non autorisée"}, status=405)

@csrf_exempt
def modifier_enseignant(request, enseignant_id):
    if request.method != "PUT":
        return JsonResponse({"error": "Méthode non autorisée"}, status=405)

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError:
        return JsonResponse({"error": "JSON invalide"}, status=400)

    try:
        enseignant = Enseignant.objects.get(id=enseignant_id)
    except Enseignant.DoesNotExist:
        return JsonResponse({"error": "Enseignant introuvable"}, status=404)

    for field in [
        "nom", "prenom", "email",
        "date_naissance", "lieu_naissance",
        "matiere", "telephone"
    ]:
        if field in data:
            setattr(enseignant, field, data[field])

    # ✅ PHOTO EN TEXTE (base64)
    if "photo" in data:
        enseignant.photo = data["photo"]

    enseignant.save()

    return JsonResponse({
        "message": "Enseignant modifié avec succès",
        "id": enseignant.id
    }, status=200)

@csrf_exempt
def chercher_enseignant(request, enseignant_id):
    if request.method == "GET":
        try:
            enseignant = Enseignant.objects.get(id=enseignant_id)
        except Enseignant.DoesNotExist:
            return JsonResponse({"message": "Enseignant introuvable"}, status=404)

        data = {
            "id": enseignant.id,
            "nom": enseignant.nom,
            "prenom": enseignant.prenom,
            "date_naissance": str(enseignant.date_naissance),
            "matiere": enseignant.matiere,
            "lieu_naissance": enseignant.lieu_naissance,
            "telephone": enseignant.telephone,
            "email": enseignant.email,
            "photo": enseignant.photo,
        }

        return JsonResponse(data, status=200)

    return JsonResponse({"message": "Méthode non autorisée"}, status=405)

@csrf_exempt
def lister_enseignants(request):
    if request.method == "GET":
        enseignants = Enseignant.objects.all()

        data = []
        for e in enseignants:
            data.append({
                "id": e.id,
                "nom": e.nom,
                "prenom": e.prenom,
                "date_naissance": str(e.date_naissance) if e.date_naissance else None,
                "matiere": e.matiere,
                "lieu_naissance": e.lieu_naissance,
                "telephone": e.telephone,
                "email": e.email,
                "photo": e.photo if e.photo else None,  # ✅ FIX MAJEUR
            })

        return JsonResponse(data, safe=False, status=200)

    return JsonResponse({"message": "Méthode non autorisée"}, status=405)