from django.db import models

class Etudiant(models.Model):
    id = models.AutoField(primary_key=True)
    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    date_naissance = models.DateField()
    lieu_naissance = models.CharField(max_length=150)
    niveau_etude = models.CharField(max_length=100)
    classe = models.CharField(max_length=100)
    telephone = models.CharField(max_length=15)
    photo = models.TextField(null=True, blank=True)  # <- base64

    def __str__(self):
        return f"L'étudiant({self.id}) {self.photo} : {self.prenom} {self.nom}({self.date_naissance},{self.lieu_naissance}) Numero: {self.telephone} Email : {self.email} Niveau : {self.niveau_etude} Classe : {self.classe} "

class Enseignant(models.Model):
    id = models.AutoField(primary_key=True)
    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    date_naissance = models.DateField()
    lieu_naissance = models.CharField(max_length=150)
    matiere = models.CharField(max_length=100)
    telephone = models.CharField(max_length=15)
    photo = models.TextField(null=True, blank=True)

    def __str__(self):
        return f"L'enseignant({self.id}) {self.photo} : {self.prenom} {self.nom}({self.date_naissance},{self.lieu_naissance}) Numero: {self.telephone} Email : {self.email} Matière : {self.matiere} "

class ScanHistory(models.Model):
    ROLE_CHOICES = (
        ("etudiant", "Étudiant"),
        ("enseignant", "Enseignant"),
    )

    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    personne_id = models.IntegerField()  # ID étudiant ou enseignant
    nom = models.CharField(max_length=100)
    prenom = models.CharField(max_length=100)
    date_scan = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.role} - {self.nom} {self.prenom} - {self.date_scan}"