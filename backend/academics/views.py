from datetime import date, timedelta

from django.contrib.auth import get_user_model
from django.db.models import Count
from rest_framework import generics
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response

from accounts.models import StudentProfile
from accounts.permissions import IsTeacher, IsStudent
from accounts.serializers import UserSerializer
from .models import (
    Assessment,
    AttendanceRecord,
    Grade,
    Homework,
    Lesson,
    TeacherAssignment,
    StudentNote,
)
from .serializers import (
    AssessmentSerializer,
    AssessmentCreateSerializer,
    AttendanceRecordCreateSerializer,
    AttendanceRecordSerializer,
    GradeCreateSerializer,
    GradeSerializer,
    HomeworkSerializer,
    HomeworkCreateSerializer,
    LessonCreateSerializer,
    LessonSerializer,
    StudentDashboardSerializer,
    TeacherDashboardSerializer,
    StudentNoteCreateSerializer,
    StudentNoteSerializer,
    TeacherAssignmentSerializer,
)

User = get_user_model()


class TeacherAssignmentView(generics.ListAPIView):
    permission_classes = [IsTeacher]
    serializer_class = TeacherAssignmentSerializer

    def get_queryset(self):
        return TeacherAssignment.objects.filter(teacher=self.request.user).select_related('subject', 'classroom')


class TeacherLessonView(generics.ListCreateAPIView):
    permission_classes = [IsTeacher]

    def get_queryset(self):
        return Lesson.objects.filter(assignment__teacher=self.request.user).select_related('assignment__subject', 'assignment__classroom')

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return LessonCreateSerializer
        return LessonSerializer

    def perform_create(self, serializer):
        serializer.save()


class GradeView(generics.ListCreateAPIView):
    permission_classes = [IsTeacher]

    def get_queryset(self):
        return Grade.objects.filter(lesson__assignment__teacher=self.request.user).select_related('lesson__assignment__subject', 'student')

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return GradeCreateSerializer
        return GradeSerializer

    def perform_create(self, serializer):
        serializer.save()


class AttendanceView(generics.ListCreateAPIView):
    permission_classes = [IsTeacher]

    def get_queryset(self):
        return AttendanceRecord.objects.filter(lesson__assignment__teacher=self.request.user).select_related('student', 'lesson__assignment__subject', 'lesson__assignment__classroom')

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return AttendanceRecordCreateSerializer
        return AttendanceRecordSerializer

    def perform_create(self, serializer):
        serializer.save()


class HomeworkView(generics.ListCreateAPIView):
    permission_classes = [IsTeacher]

    def get_queryset(self):
        return Homework.objects.filter(lesson__assignment__teacher=self.request.user).select_related('lesson__assignment__subject', 'lesson__assignment__classroom')

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return HomeworkCreateSerializer
        return HomeworkSerializer

    def perform_create(self, serializer):
        serializer.save()


class StudentNoteView(generics.ListCreateAPIView):
    permission_classes = [IsTeacher]

    def get_queryset(self):
        return StudentNote.objects.filter(teacher=self.request.user).select_related('teacher', 'student')

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return StudentNoteCreateSerializer
        return StudentNoteSerializer

    def perform_create(self, serializer):
        serializer.save()


class AssessmentView(generics.ListCreateAPIView):
    permission_classes = [IsTeacher]

    def get_queryset(self):
        return Assessment.objects.filter(assignment__teacher=self.request.user).select_related('assignment__subject', 'assignment__classroom')

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return AssessmentCreateSerializer
        return AssessmentSerializer

    def perform_create(self, serializer):
        serializer.save()


class TeacherDashboardView(generics.GenericAPIView):
    permission_classes = [IsTeacher]

    def get(self, request):
        today = date.today()
        upcoming = today + timedelta(days=7)
        lessons = Lesson.objects.filter(assignment__teacher=request.user, date__gte=today, date__lte=upcoming).order_by('date', 'start_time')[:10]
        homework = Homework.objects.filter(lesson__assignment__teacher=request.user, due_date__gte=today).order_by('due_date')[:10]
        assessments = Assessment.objects.filter(assignment__teacher=request.user, date__gte=today).order_by('date')[:10]
        notes = StudentNote.objects.filter(teacher=request.user).order_by('-created_at')[:10]

        data = {
            'user': UserSerializer(request.user).data,
            'next_lessons': LessonSerializer(lessons, many=True).data,
            'pending_homework': HomeworkSerializer(homework, many=True).data,
            'upcoming_assessments': AssessmentSerializer(assessments, many=True).data,
            'notes': StudentNoteSerializer(notes, many=True).data,
        }
        serializer = TeacherDashboardSerializer(data)
        return Response(serializer.data)


class StudentDashboardView(generics.GenericAPIView):
    permission_classes = [IsStudent]

    def get(self, request):
        today = date.today()
        student = request.user
        classroom = getattr(student.student_profile, 'classroom', None)

        lessons_today = Lesson.objects.filter(
            assignment__classroom=classroom,
            date=today,
        ).select_related('assignment__subject').order_by('start_time')

        grades = Grade.objects.filter(student=student).select_related('lesson__assignment__subject')[:10]
        homework = Homework.objects.filter(lesson__assignment__classroom=classroom, due_date__gte=today).order_by('due_date')[:10]
        assessments = Assessment.objects.filter(assignment__classroom=classroom, date__gte=today).order_by('date')[:10]

        attendance_counts = AttendanceRecord.objects.filter(student=student).values('status').annotate(total=Count('id'))
        attendance_summary = {item['status']: item['total'] for item in attendance_counts}

        data = {
            'user': UserSerializer(student).data,
            'today_lessons': LessonSerializer(lessons_today, many=True).data,
            'recent_grades': GradeSerializer(grades, many=True).data,
            'upcoming_homework': HomeworkSerializer(homework, many=True).data,
            'upcoming_assessments': AssessmentSerializer(assessments, many=True).data,
            'attendance_summary': attendance_summary,
        }
        serializer = StudentDashboardSerializer(data)
        return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsStudent])
def student_grades(request):
    grades = Grade.objects.filter(student=request.user).select_related('lesson__assignment__subject', 'lesson__assignment__classroom')
    serializer = GradeSerializer(grades, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsStudent])
def student_schedule(request):
    classroom = getattr(request.user.student_profile, 'classroom', None)
    lessons = Lesson.objects.filter(assignment__classroom=classroom).order_by('date', 'start_time')
    serializer = LessonSerializer(lessons, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsTeacher])
def teacher_schedule(request):
    lessons = Lesson.objects.filter(assignment__teacher=request.user).order_by('date', 'start_time')
    serializer = LessonSerializer(lessons, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsTeacher])
def teacher_students(request):
    assignments = TeacherAssignment.objects.filter(teacher=request.user).values_list('classroom_id', flat=True)
    students = User.objects.filter(student_profile__classroom_id__in=assignments).select_related('student_profile__classroom').distinct()
    serializer = UserSerializer(students, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsStudent])
def student_notes(request):
    notes = StudentNote.objects.filter(student=request.user).select_related('teacher')
    serializer = StudentNoteSerializer(notes, many=True)
    return Response(serializer.data)
