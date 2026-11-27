from django.db import models

# Create your models here.
class Student(models.Model):
    name=models.CharField(max_length=100)
    email=models.EmailField(unique=True)
    course=models.CharField(max_length=100)
    created_at=models.DateField(auto_now_add=True)


    def _str_(self):
        return self.name


#contact model
class ContactMessage(models.Model):
     name=models.CharField(max_length=100)
     email=models.EmailField(unique=True)
     subject=models.CharField(max_length=200,null=True)
     messages=models.TextField()
     created_at=models.DateField(auto_now_add=True)

     def __str__(self):
         return self.messages
     
     
