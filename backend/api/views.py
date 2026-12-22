from rest_framework import generics
from .models import Mahasiswa
from .serializers import MahasiswaSerializer


class DaftarMahasiswaView(generics.ListAPIView):
    queryset = Mahasiswa.objects.all()
    serializer_class = MahasiswaSerializer
