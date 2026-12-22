from django.db import models


class Mahasiswa(models.Model):
    nama = models.CharField(max_length=100)
    jurusan = models.CharField(max_length=100)
    ipk = models.FloatField()
