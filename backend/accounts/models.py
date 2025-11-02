from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Roles(models.TextChoices):
        ADMIN = 'ADMIN', 'Administratorius'
        TEACHER = 'TEACHER', 'Mokytojas'
        STUDENT = 'STUDENT', 'Mokinys'

    role = models.CharField(max_length=20, choices=Roles.choices, default=Roles.STUDENT)
    phone = models.CharField(max_length=30, blank=True)

    def __str__(self):
        return f"{self.get_full_name()} ({self.username})"


class Classroom(models.Model):
    title = models.CharField(max_length=50, unique=True)
    grade_level = models.PositiveIntegerField()
    homeroom_teacher = models.ForeignKey(
        'accounts.User',
        on_delete=models.SET_NULL,
        related_name='homeroom_classes',
        null=True,
        blank=True,
        limit_choices_to={'role': User.Roles.TEACHER},
    )

    class Meta:
        ordering = ['grade_level', 'title']
        verbose_name = 'Klasė'
        verbose_name_plural = 'Klasės'

    def __str__(self):
        return f"{self.grade_level}{self.title}"


class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    classroom = models.ForeignKey(Classroom, on_delete=models.SET_NULL, null=True, related_name='students')
    guardian_name = models.CharField(max_length=255, blank=True)
    guardian_email = models.EmailField(blank=True)

    def __str__(self):
        return f"{self.user.get_full_name()} profilis"


class TeacherProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='teacher_profile')
    bio = models.TextField(blank=True)
    office_hours = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return f"{self.user.get_full_name()} mokytojas"
