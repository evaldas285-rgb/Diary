from django.conf import settings
from django.db import models
from django.utils import timezone

from accounts.models import Classroom


class Subject(models.Model):
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Dalykas'
        verbose_name_plural = 'Dalykai'

    def __str__(self):
        return self.name


class TeacherAssignment(models.Model):
    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='assignments')
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE, related_name='assignments')
    classroom = models.ForeignKey(Classroom, on_delete=models.CASCADE, related_name='assignments')

    class Meta:
        unique_together = ('teacher', 'subject', 'classroom')
        verbose_name = 'Mokytojo paskyrimas'
        verbose_name_plural = 'Mokytojo paskyrimai'

    def __str__(self):
        return f"{self.teacher.get_full_name()} - {self.subject} ({self.classroom})"


class Lesson(models.Model):
    assignment = models.ForeignKey(TeacherAssignment, on_delete=models.CASCADE, related_name='lessons')
    date = models.DateField(default=timezone.now)
    start_time = models.TimeField()
    end_time = models.TimeField()
    topic = models.CharField(max_length=255)
    homework = models.TextField(blank=True)
    notes = models.TextField(blank=True)

    class Meta:
        ordering = ['date', 'start_time']
        verbose_name = 'Pamoka'
        verbose_name_plural = 'Pamokos'

    def __str__(self):
        return f"{self.assignment.subject} {self.date}"


class Grade(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='grades')
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='grades')
    value = models.DecimalField(max_digits=4, decimal_places=2)
    comment = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Pažymys'
        verbose_name_plural = 'Pažymiai'

    def __str__(self):
        return f"{self.student.get_full_name()} - {self.value}"


class AttendanceRecord(models.Model):
    STATUS_CHOICES = (
        ('present', 'Buvo'),
        ('late', 'Pavėlavo'),
        ('absent', 'Neatvyko'),
        ('excused', 'Pateisinta'),
    )

    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='attendance_records')
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='attendance_records')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    comment = models.CharField(max_length=255, blank=True)

    class Meta:
        unique_together = ('lesson', 'student')
        verbose_name = 'Lankomumo įrašas'
        verbose_name_plural = 'Lankomumo įrašai'

    def __str__(self):
        return f"{self.student.get_full_name()} {self.get_status_display()}"


class Homework(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='homeworks')
    description = models.TextField()
    due_date = models.DateField()

    class Meta:
        verbose_name = 'Namų darbas'
        verbose_name_plural = 'Namų darbai'

    def __str__(self):
        return f"Namų darbas {self.lesson.assignment.subject} ({self.due_date})"


class StudentNote(models.Model):
    NOTE_TYPES = (
        ('praise', 'Pagyrimas'),
        ('warning', 'Pastaba'),
    )

    teacher = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='notes_given')
    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='notes_received')
    note_type = models.CharField(max_length=20, choices=NOTE_TYPES)
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Pastaba'
        verbose_name_plural = 'Pagyrimai ir pastabos'

    def __str__(self):
        return f"{self.get_note_type_display()} {self.student.get_full_name()}"


class Assessment(models.Model):
    assignment = models.ForeignKey(TeacherAssignment, on_delete=models.CASCADE, related_name='assessments')
    title = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    date = models.DateField()

    class Meta:
        ordering = ['date']
        verbose_name = 'Atsiskaitymas'
        verbose_name_plural = 'Atsiskaitymai'

    def __str__(self):
        return f"{self.title} ({self.assignment.subject})"
