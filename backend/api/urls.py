from django.urls import path
from django.conf.urls.static import static
from backend import settings
from . import views

urlpatterns = [
    path("ajouter_etudiant/", views.ajouter_etudiant, name="ajouter_etudiant"),
    path('ajouter_enseignant/', views.ajouter_enseignant, name='ajouter_enseignant'),
    path('modifier_etudiant/<int:etudiant_id>/', views.modifier_etudiant, name='modifier_etudiant'),
    path('modifier_enseignant/<int:enseignant_id>/', views.modifier_enseignant, name='modifier_enseignant'),
    path('supprimer_etudiant/<int:etudiant_id>/', views.supprimer_etudiant, name='supprimer_etudiant'),
    path('supprimer_enseignant/<int:enseignant_id>/', views.supprimer_enseignant, name='supprimer_enseignant'),
    path('chercher_etudiant/<int:etudiant_id>/', views.chercher_etudiant, name='chercher_etudiant'),
    path('chercher_enseignant/<int:enseignant_id>/', views.chercher_enseignant, name='chercher_enseignant'),
    path('lister_etudiants/', views.lister_etudiants, name='lister_etudiants'),
    path('lister_enseignants/', views.lister_enseignants, name='lister_enseignants'),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)