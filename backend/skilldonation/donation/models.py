from django.db import models
from django.conf import settings
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    email = models.EmailField(unique=True)
    bio= models.CharField(blank=True)
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']
    def __str__(self):
        return self.email
    

class Doner(models.Model):
    donerName= models.CharField(max_length=100,null=False, blank=False)
    email = models.EmailField(unique=True)
    skill = models.CharField(max_length=100, null=False,blank=False)
    availability = models.CharField(max_length=100, null=False, blank=False)
    message = models.TextField(null= False, blank= False)
