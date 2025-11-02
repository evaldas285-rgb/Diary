from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.db import transaction

from accounts.models import Classroom, StudentProfile, TeacherProfile
from academics.models import Subject, TeacherAssignment

User = get_user_model()


class Command(BaseCommand):
    help = 'Sukuria pradinius naudotojus ir pavyzdinius duomenis.'

    def handle(self, *args, **options):
        with transaction.atomic():
            admin, _ = User.objects.get_or_create(
                username='admin',
                defaults={
                    'first_name': 'Ateities',
                    'last_name': 'Administratorius',
                    'email': 'admin@alg.lt',
                    'role': User.Roles.ADMIN,
                },
            )
            if not admin.has_usable_password():
                admin.set_password('admin1234')
                admin.save()

            teacher, _ = User.objects.get_or_create(
                username='mokytojas',
                defaults={
                    'first_name': 'Milda',
                    'last_name': 'Mokytoja',
                    'email': 'mokytoja@alg.lt',
                    'role': User.Roles.TEACHER,
                },
            )
            if not teacher.has_usable_password():
                teacher.set_password('mokytojas123')
                teacher.save()
            TeacherProfile.objects.get_or_create(user=teacher)

            classroom, _ = Classroom.objects.get_or_create(title='A', grade_level=10)
            classroom.homeroom_teacher = teacher
            classroom.save()

            student, _ = User.objects.get_or_create(
                username='mokinys',
                defaults={
                    'first_name': 'Jonas',
                    'last_name': 'Mokinys',
                    'email': 'mokinys@alg.lt',
                    'role': User.Roles.STUDENT,
                },
            )
            if not student.has_usable_password():
                student.set_password('mokinys123')
                student.save()
            StudentProfile.objects.get_or_create(user=student, defaults={'classroom': classroom})

            math, _ = Subject.objects.get_or_create(name='Matematika')
            TeacherAssignment.objects.get_or_create(teacher=teacher, subject=math, classroom=classroom)

        self.stdout.write(self.style.SUCCESS('Pavyzdiniai duomenys sėkmingai sukurti.'))
