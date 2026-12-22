from django.urls import path
from .views import DaftarMahasiswaView

urlpatterns = [
    path('mahasiswa/', DaftarMahasiswaView.as_view()),
]
